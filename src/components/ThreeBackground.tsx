import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  UserSettings,
  getEffectiveAccent,
  getPaletteById,
} from '../data/themes';

interface ThreeBackgroundProps {
  settings: UserSettings;
}

// Module-scope scratch math objects (zero GC inside animation loop)
const _vec3 = new THREE.Vector3();
const _targetBg = new THREE.Color();
const _targetGrid = new THREE.Color();
const _targetAccent = new THREE.Color();
const _targetSecondary = new THREE.Color();
const _targetMetal = new THREE.Color();
const _dummy = new THREE.Object3D();

function buildTransmissionTower(
  metalMat: THREE.Material,
  insulatorMat: THREE.Material,
  disposables: Array<{ dispose: () => void }>
): THREE.Group {
  const tower = new THREE.Group();

  // 4 tapered steel legs
  const legGeo = new THREE.CylinderGeometry(0.032, 0.055, 4.6, 6);
  const legOffsets = [
    [-0.55, 0, -0.55],
    [0.55, 0, -0.55],
    [-0.55, 0, 0.55],
    [0.55, 0, 0.55],
  ];
  legOffsets.forEach(([x, , z]) => {
    const leg = new THREE.Mesh(legGeo, metalMat);
    leg.position.set(x * 0.7, 2.25, z * 0.7);
    leg.rotation.z = x > 0 ? 0.11 : -0.11;
    leg.rotation.x = z > 0 ? -0.11 : 0.11;
    tower.add(leg);
  });
  disposables.push(legGeo);

  // Horizontal cross-bracing rings
  const ringHeights = [1.1, 2.1, 3.1, 4.1];
  ringHeights.forEach((h, idx) => {
    const span = 1.0 - idx * 0.18;
    const beamGeo = new THREE.BoxGeometry(span, 0.045, span);
    const beamEdges = new THREE.EdgesGeometry(beamGeo);
    beamGeo.dispose();
    const edgesMat = new THREE.LineBasicMaterial({
      color: (metalMat as THREE.MeshStandardMaterial).color,
      transparent: true,
      opacity: 0.45,
    });
    const frame = new THREE.LineSegments(beamEdges, edgesMat);
    frame.position.y = h;
    tower.add(frame);
    disposables.push(beamEdges, edgesMat);
  });

  // Two cross-arms for high-voltage conductors
  const armTopGeo = new THREE.BoxGeometry(2.6, 0.06, 0.14);
  const armBotGeo = new THREE.BoxGeometry(3.3, 0.065, 0.16);
  const armTop = new THREE.Mesh(armTopGeo, metalMat);
  armTop.position.y = 4.2;
  const armBot = new THREE.Mesh(armBotGeo, metalMat);
  armBot.position.y = 3.35;
  tower.add(armTop, armBot);
  disposables.push(armTopGeo, armBotGeo);

  // Glowing ceramic insulators hanging from arms
  const insGeo = new THREE.CylinderGeometry(0.05, 0.035, 0.28, 8);
  const insPositions: Array<[number, number]> = [
    [-1.2, 4.04],
    [1.2, 4.04],
    [-1.55, 3.19],
    [1.55, 3.19],
  ];
  insPositions.forEach(([x, y]) => {
    const ins = new THREE.Mesh(insGeo, insulatorMat);
    ins.position.set(x, y, 0);
    tower.add(ins);
  });
  disposables.push(insGeo);

  // Top spire
  const spireGeo = new THREE.ConeGeometry(0.09, 0.85, 6);
  const spire = new THREE.Mesh(spireGeo, metalMat);
  spire.position.y = 4.88;
  tower.add(spire);
  disposables.push(spireGeo);

  return tower;
}

function detectSoftwareGl(): boolean {
  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

export const ThreeBackground: React.FC<ThreeBackgroundProps> = ({ settings }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const settingsRef = useRef<UserSettings>(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const initialPalette = getPaletteById(settingsRef.current.paletteId);
    const initialAccent = getEffectiveAccent(settingsRef.current);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialPalette.sceneBg);
    scene.fog = new THREE.FogExp2(initialPalette.sceneBg, 0.03);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );
    camera.position.set(0, 2.5, 13);

    // Studio environment reflection for metallic transmission towers
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight('#e0f2fe', '#0f172a', 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff2cc', 2.2);
    keyLight.position.set(10, 14, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(initialAccent, 1.8);
    rimLight.position.set(-12, 5, -9);
    scene.add(rimLight);

    const disposables: Array<{ dispose: () => void }> = [];

    // Shared reactive materials
    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialPalette.sceneMetal),
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0.94,
    });
    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialAccent),
      emissive: new THREE.Color(initialAccent),
      emissiveIntensity: 1.05,
      metalness: 0.35,
      roughness: 0.22,
      transparent: true,
      opacity: 0.96,
    });
    const secondaryGlowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialPalette.secondary),
      emissive: new THREE.Color(initialPalette.secondary),
      emissiveIntensity: 0.7,
      metalness: 0.45,
      roughness: 0.28,
      transparent: true,
      opacity: 0.85,
    });
    disposables.push(metalMat, accentGlowMat, secondaryGlowMat);

    // --- 1. Expansive Undulating Power-Grid Terrain + Node Pins ---
    const gridGroup = new THREE.Group();
    gridGroup.position.y = -4.6;
    scene.add(gridGroup);

    const planeGeo = new THREE.PlaneGeometry(76, 76, 38, 38);
    planeGeo.rotateX(-Math.PI / 2);
    const basePositions = new Float32Array(
      (planeGeo.attributes.position.array as Float32Array).length
    );
    basePositions.set(planeGeo.attributes.position.array as Float32Array);

    const gridWireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPalette.sceneGrid),
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const gridMesh = new THREE.Mesh(planeGeo, gridWireMat);
    gridGroup.add(gridMesh);
    disposables.push(planeGeo, gridWireMat);

    const nodeCols = 14;
    const nodeRows = 14;
    const nodeCount = nodeCols * nodeRows;
    const nodeGeo = new THREE.OctahedronGeometry(0.09, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialAccent),
      transparent: true,
      opacity: 0.78,
    });
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    nodeInstanced.frustumCulled = false;
    gridGroup.add(nodeInstanced);
    disposables.push(nodeGeo, nodeMat);

    // --- 2. High-Voltage Transmission Towers Corridor + Catenary Lines ---
    const corridorGroup = new THREE.Group();
    corridorGroup.position.y = -4.6;
    scene.add(corridorGroup);

    const towerZPositions = [-4, -15, -26, -37];
    towerZPositions.forEach((z, idx) => {
      const xOffset = 10.5 + idx * 0.4;
      const tL = buildTransmissionTower(metalMat, accentGlowMat, disposables);
      tL.position.set(-xOffset, 0, z);
      corridorGroup.add(tL);

      const tR = buildTransmissionTower(metalMat, secondaryGlowMat, disposables);
      tR.position.set(xOffset, 0, z);
      corridorGroup.add(tR);
    });

    // Sweeping catenary energy lines between towers
    const conduitCurves: THREE.CatmullRomCurve3[] = [];
    const conduitMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPalette.sceneGrid),
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(conduitMat);

    const buildLineSpan = (from: THREE.Vector3, to: THREE.Vector3, sag: number) => {
      const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
      mid.y -= sag;
      const q1 = new THREE.Vector3().lerpVectors(from, to, 0.25);
      q1.y -= sag * 0.72;
      const q3 = new THREE.Vector3().lerpVectors(from, to, 0.75);
      q3.y -= sag * 0.72;
      const curve = new THREE.CatmullRomCurve3([from, q1, mid, q3, to]);
      const geo = new THREE.TubeGeometry(curve, 32, 0.025, 6, false);
      const mesh = new THREE.Mesh(geo, conduitMat);
      corridorGroup.add(mesh);
      disposables.push(geo);
      conduitCurves.push(curve);
    };

    for (let i = 0; i < towerZPositions.length - 1; i++) {
      const z1 = towerZPositions[i];
      const z2 = towerZPositions[i + 1];
      const x1 = 10.5 + i * 0.4;
      const x2 = 10.5 + (i + 1) * 0.4;
      buildLineSpan(new THREE.Vector3(-x1 + 1.2, 4.0, z1), new THREE.Vector3(-x2 + 1.2, 4.0, z2), 1.05);
      buildLineSpan(new THREE.Vector3(-x1 - 1.55, 3.15, z1), new THREE.Vector3(-x2 - 1.55, 3.15, z2), 0.95);
      buildLineSpan(new THREE.Vector3(x1 - 1.2, 4.0, z1), new THREE.Vector3(x2 - 1.2, 4.0, z2), 1.05);
      buildLineSpan(new THREE.Vector3(x1 + 1.55, 3.15, z1), new THREE.Vector3(x2 + 1.55, 3.15, z2), 0.95);
    }

    // Sweeping ambient energy ribbons crossing deep behind the scene
    const ribbonCurveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-19, -2.5, -12),
      new THREE.Vector3(-8, 0.5, -6),
      new THREE.Vector3(0, -1.2, -2),
      new THREE.Vector3(9, 1.4, -5),
      new THREE.Vector3(19, -2.0, -11),
    ]);
    const ribbonCurveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(18, 4.6, -15),
      new THREE.Vector3(8, 2.0, -8),
      new THREE.Vector3(-1, -0.4, -3),
      new THREE.Vector3(-9, 1.9, -4),
      new THREE.Vector3(-20, 4.1, -13),
    ]);
    [ribbonCurveA, ribbonCurveB].forEach((curve) => {
      const geo = new THREE.TubeGeometry(curve, 64, 0.036, 8, false);
      const mesh = new THREE.Mesh(geo, conduitMat);
      scene.add(mesh);
      disposables.push(geo);
      conduitCurves.push(curve);
    });

    const pulsesPerCurve = 4;
    const totalPulses = conduitCurves.length * pulsesPerCurve;
    const pulseGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialAccent),
      transparent: true,
      opacity: 0.95,
    });
    const pulseInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, totalPulses);
    pulseInstanced.frustumCulled = false;
    scene.add(pulseInstanced);
    disposables.push(pulseGeo, pulseMat);

    // --- 3. Floating Photon / Solar Particle Field ---
    const particleCount = 480;
    const pPositions = new Float32Array(particleCount * 3);
    const pSpeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 42;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pPositions[i * 3 + 2] = -Math.random() * 34 + 6;
      pSpeeds[i] = 0.25 + Math.random() * 0.65;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color(initialAccent),
      size: 0.085,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Scroll & pointer state
    let rawScroll = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      rawScroll = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsedTime = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick(now: number) {
      if (disposed) return;

      const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const cur = settingsRef.current;
      const pal = getPaletteById(cur.paletteId);
      const effAccent = getEffectiveAccent(cur);
      const isDark = pal.mode === 'dark';
      const motionActive = cur.motionEnabled && !prefersReducedMotion;
      const intensity = cur.bgIntensity;

      if (motionActive) elapsedTime += delta;

      smoothScroll = THREE.MathUtils.damp(smoothScroll, rawScroll, 4.2, delta);
      smoothPointerX = THREE.MathUtils.damp(
        smoothPointerX,
        motionActive ? pointerX : 0,
        3.0,
        delta
      );
      smoothPointerY = THREE.MathUtils.damp(
        smoothPointerY,
        motionActive ? pointerY : 0,
        3.0,
        delta
      );

      // Smooth palette color sync
      _targetBg.set(pal.sceneBg);
      _targetGrid.set(pal.sceneGrid);
      _targetAccent.set(effAccent);
      _targetSecondary.set(pal.secondary);
      _targetMetal.set(pal.sceneMetal);

      const cLerp = Math.min(1, delta * 5.0);
      (scene.background as THREE.Color).lerp(_targetBg, cLerp);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_targetBg, cLerp);
        scene.fog.density = isDark ? 0.029 : 0.024;
      }

      gridWireMat.color.lerp(_targetGrid, cLerp);
      conduitMat.color.lerp(_targetGrid, cLerp);
      nodeMat.color.lerp(_targetAccent, cLerp);
      pulseMat.color.lerp(_targetAccent, cLerp);
      accentGlowMat.color.lerp(_targetAccent, cLerp);
      accentGlowMat.emissive.lerp(_targetAccent, cLerp);
      secondaryGlowMat.color.lerp(_targetSecondary, cLerp);
      secondaryGlowMat.emissive.lerp(_targetSecondary, cLerp);
      metalMat.color.lerp(_targetMetal, cLerp);
      rimLight.color.lerp(_targetAccent, cLerp);
      particleMat.color.lerp(_targetAccent, cLerp);

      const showCorridor = cur.bgMode !== 'minimal';
      corridorGroup.visible = showCorridor;
      pulseInstanced.visible = showCorridor;
      particles.visible = showCorridor;

      gridWireMat.opacity = (isDark ? 0.42 : 0.55) * intensity * (cur.bgMode === 'minimal' ? 0.5 : 1);
      nodeMat.opacity = (isDark ? 0.78 : 0.65) * intensity;
      conduitMat.opacity = (isDark ? 0.5 : 0.45) * intensity;
      pulseMat.opacity = (isDark ? 0.95 : 0.85) * intensity;
      particleMat.opacity = (isDark ? 0.68 : 0.48) * intensity;
      accentGlowMat.emissiveIntensity = (isDark ? 1.15 : 0.4) * intensity;
      secondaryGlowMat.emissiveIntensity = (isDark ? 0.7 : 0.25) * intensity;
      metalMat.opacity = Math.min(1, 0.35 + 0.65 * intensity);
      hemiLight.intensity = isDark ? 0.95 : 1.65;
      keyLight.intensity = isDark ? 2.1 : 2.3;

      // Multi-chapter scroll camera choreography
      const dirSign = cur.lang === 'ar' ? -1 : 1;
      const camX =
        Math.sin(smoothScroll * Math.PI * 1.8) * 3.8 * dirSign + smoothPointerX * 0.7;
      const camY =
        2.35 - Math.sin(smoothScroll * Math.PI) * 1.5 - smoothScroll * 1.2 + smoothPointerY * -0.4;
      const camZ = 13.0 - Math.sin(smoothScroll * Math.PI * 1.25) * 4.4;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(dirSign * (0.9 - smoothScroll * 2.0), -0.35 - smoothScroll * 0.7, -3.5 * smoothScroll);

      // Update wave grid terrain
      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const wavePhase = elapsedTime * 0.85 + smoothScroll * 7.2;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const bz = basePositions[i + 2];
        arr[i + 1] =
          Math.sin(bx * 0.19 + wavePhase) * 0.5 +
          Math.cos(bz * 0.17 - wavePhase * 0.8) * 0.46;
      }
      posAttr.needsUpdate = true;

      // Update instanced intersection nodes
      let nIdx = 0;
      const span = 52;
      for (let r = 0; r < nodeRows; r++) {
        for (let c = 0; c < nodeCols; c++) {
          const x = (c / (nodeCols - 1) - 0.5) * span;
          const z = (r / (nodeRows - 1) - 0.5) * span;
          const y =
            Math.sin(x * 0.19 + wavePhase) * 0.5 +
            Math.cos(z * 0.17 - wavePhase * 0.8) * 0.46 +
            0.09;
          _dummy.position.set(x, y, z);
          const pScale = 0.8 + 0.4 * Math.sin(wavePhase * 1.5 + nIdx * 0.33);
          _dummy.scale.setScalar(pScale);
          _dummy.rotation.set(0, wavePhase * 0.45, 0);
          _dummy.updateMatrix();
          nodeInstanced.setMatrixAt(nIdx, _dummy.matrix);
          nIdx++;
        }
      }
      nodeInstanced.instanceMatrix.needsUpdate = true;

      // Transmission corridor parallax pull on scroll
      corridorGroup.position.z = smoothScroll * 10.5;

      // Animate traveling electrical pulses across all catenary lines & ribbons
      if (showCorridor) {
        let pIdx = 0;
        const speedBase = elapsedTime * 0.16 + smoothScroll * 0.9;
        for (let ci = 0; ci < conduitCurves.length; ci++) {
          const curve = conduitCurves[ci];
          for (let j = 0; j < pulsesPerCurve; j++) {
            const rawT = (speedBase * (1 + (ci % 3) * 0.22) + j / pulsesPerCurve) % 1;
            const t = rawT < 0 ? rawT + 1 : rawT;
            curve.getPointAt(t, _vec3);
            if (ci < conduitCurves.length - 2) {
              _vec3.y += corridorGroup.position.y;
              _vec3.z += corridorGroup.position.z;
            }
            _dummy.position.copy(_vec3);
            _dummy.rotation.set(0, 0, 0);
            _dummy.scale.setScalar(0.75 + 0.55 * Math.sin(t * Math.PI));
            _dummy.updateMatrix();
            pulseInstanced.setMatrixAt(pIdx, _dummy.matrix);
            pIdx++;
          }
        }
        pulseInstanced.instanceMatrix.needsUpdate = true;
      }

      // Gently drift floating photons upward
      if (motionActive && particles.visible) {
        const ptAttr = particleGeo.attributes.position as THREE.BufferAttribute;
        const ptArr = ptAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          ptArr[i * 3 + 1] += delta * pSpeeds[i] * 0.45;
          if (ptArr[i * 3 + 1] > 10.5) ptArr[i * 3 + 1] = -9.5;
        }
        ptAttr.needsUpdate = true;
      }
      particles.rotation.y = smoothScroll * 0.55 + elapsedTime * 0.018;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => tick(performance.now()));
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
