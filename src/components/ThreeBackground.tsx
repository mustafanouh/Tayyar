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

// Pre-allocated scratch math helpers (zero GC inside animation loop)
const _vec3 = new THREE.Vector3();
const _targetBg = new THREE.Color();
const _targetGrid = new THREE.Color();
const _targetAccent = new THREE.Color();
const _targetSecondary = new THREE.Color();
const _targetMetal = new THREE.Color();
const _dummy = new THREE.Object3D();

function createSolarCellTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    // Subtle monocrystalline cell grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    const cols = 4;
    const rows = 8;
    for (let i = 0; i <= cols; i++) {
      const x = (i / cols) * size;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      const y = (j / rows) * size;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }

    // Fine silver busbar lines
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.18)';
    ctx.lineWidth = 1;
    for (let i = 1; i < cols * 2; i += 2) {
      const x = (i / (cols * 2)) * size;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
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
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialPalette.sceneBg);
    scene.fog = new THREE.FogExp2(initialPalette.sceneBg, 0.036);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 2.2, 12.5);

    // Studio procedural environment map for crisp metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight('#dbeafe', '#1e293b', 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff3d6', 2.0);
    keyLight.position.set(9, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(initialAccent, 1.35);
    rimLight.position.set(-10, 4, -8);
    scene.add(rimLight);

    // Track disposable resources
    const disposables: Array<{ dispose: () => void }> = [];
    const maxAniso = renderer.capabilities.getMaxAnisotropy?.() || 1;
    const solarTex = createSolarCellTexture(maxAniso);
    disposables.push(solarTex);

    // --- 1. Undulating Electromagnetic Wave Grid Floor ---
    const gridGroup = new THREE.Group();
    gridGroup.position.y = -4.2;
    scene.add(gridGroup);

    const planeGeo = new THREE.PlaneGeometry(54, 54, 34, 34);
    planeGeo.rotateX(-Math.PI / 2);
    const basePositions = new Float32Array(
      (planeGeo.attributes.position.array as Float32Array).length
    );
    basePositions.set(planeGeo.attributes.position.array as Float32Array);

    const gridWireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPalette.sceneGrid),
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const gridMesh = new THREE.Mesh(planeGeo, gridWireMat);
    gridGroup.add(gridMesh);
    disposables.push(planeGeo, gridWireMat);

    // Instanced glowing energy intersection nodes floating on the wave field
    const nodeCols = 13;
    const nodeRows = 13;
    const nodeCount = nodeCols * nodeRows;
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialAccent),
      transparent: true,
      opacity: 0.72,
    });
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    nodeInstanced.frustumCulled = false;
    gridGroup.add(nodeInstanced);
    disposables.push(nodeGeo, nodeMat);

    // --- 2. Composite 3D Solar-Turbine & Power Core Sculpture ---
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialPalette.sceneMetal),
      metalness: 0.88,
      roughness: 0.24,
      transparent: true,
      opacity: 0.92,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#27313f'),
      metalness: 0.72,
      roughness: 0.48,
      transparent: true,
      opacity: 0.9,
    });
    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialAccent),
      emissive: new THREE.Color(initialAccent),
      emissiveIntensity: 0.85,
      metalness: 0.4,
      roughness: 0.28,
      transparent: true,
      opacity: 0.95,
    });
    const solarPanelMat = new THREE.MeshStandardMaterial({
      map: solarTex,
      metalness: 0.55,
      roughness: 0.22,
      transparent: true,
      opacity: 0.95,
    });
    disposables.push(metalMat, darkMetalMat, accentGlowMat, solarPanelMat);

    // Outer calibrated stator ring
    const outerRingGeo = new THREE.TorusGeometry(3.55, 0.095, 16, 84);
    const outerRing = new THREE.Mesh(outerRingGeo, metalMat);
    coreGroup.add(outerRing);
    disposables.push(outerRingGeo);

    // Secondary precision coil ring
    const midRingGeo = new THREE.TorusGeometry(2.65, 0.065, 14, 72);
    const midRing = new THREE.Mesh(midRingGeo, darkMetalMat);
    midRing.rotation.x = Math.PI * 0.22;
    coreGroup.add(midRing);
    disposables.push(midRingGeo);

    // Accent current ring
    const accentRingGeo = new THREE.TorusGeometry(2.02, 0.04, 12, 64);
    const accentRing = new THREE.Mesh(accentRingGeo, accentGlowMat);
    accentRing.rotation.y = Math.PI * 0.28;
    coreGroup.add(accentRing);
    disposables.push(accentRingGeo);

    // 36 instanced radial stator calibration ticks
    const tickCount = 36;
    const tickGeo = new THREE.BoxGeometry(0.06, 0.28, 0.14);
    const ticksMesh = new THREE.InstancedMesh(tickGeo, metalMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const radius = 3.85;
      _dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const isMajor = i % 3 === 0;
      _dummy.scale.set(isMajor ? 1.4 : 0.85, isMajor ? 1.55 : 0.78, isMajor ? 1.3 : 0.85);
      _dummy.updateMatrix();
      ticksMesh.setMatrixAt(i, _dummy.matrix);
    }
    ticksMesh.instanceMatrix.needsUpdate = true;
    ticksMesh.computeBoundingSphere();
    outerRing.add(ticksMesh);
    disposables.push(tickGeo);

    // 8 Beveled Solar Collector Vanes (ExtrudeGeometry) orbiting inside core
    const vaneShape = new THREE.Shape();
    vaneShape.moveTo(-0.22, 0);
    vaneShape.lineTo(0.22, 0);
    vaneShape.lineTo(0.46, 1.38);
    vaneShape.lineTo(-0.46, 1.38);
    vaneShape.closePath();

    const vaneGeo = new THREE.ExtrudeGeometry(vaneShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    vaneGeo.center();

    const vanesGroup = new THREE.Group();
    const vaneCount = 8;
    const vanePivots: THREE.Group[] = [];
    for (let i = 0; i < vaneCount; i++) {
      const pivot = new THREE.Group();
      const angle = (i / vaneCount) * Math.PI * 2;
      pivot.rotation.z = angle;

      const vane = new THREE.Mesh(vaneGeo, solarPanelMat);
      vane.position.y = 1.62;
      vane.rotation.y = 0.42;
      pivot.add(vane);

      const barGeo = new THREE.BoxGeometry(0.05, 0.7, 0.05);
      const bar = new THREE.Mesh(barGeo, metalMat);
      bar.position.y = 0.72;
      pivot.add(bar);
      disposables.push(barGeo);

      vanesGroup.add(pivot);
      vanePivots.push(pivot);
    }
    coreGroup.add(vanesGroup);
    disposables.push(vaneGeo);

    // Central luminous energy rotor & wire lattice cage
    const rotorGeo = new THREE.OctahedronGeometry(0.76, 1);
    const rotorMesh = new THREE.Mesh(rotorGeo, accentGlowMat);
    coreGroup.add(rotorMesh);

    const cageBaseGeo = new THREE.IcosahedronGeometry(1.12, 0);
    const cageEdges = new THREE.EdgesGeometry(cageBaseGeo);
    cageBaseGeo.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(initialPalette.secondary),
      transparent: true,
      opacity: 0.55,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    coreGroup.add(cageLines);
    disposables.push(rotorGeo, cageEdges, cageMat);

    // --- 3. Sweeping Curved High-Voltage Power Conduit Splines + Pulse Beads ---
    const conduitsGroup = new THREE.Group();
    scene.add(conduitsGroup);

    const curves: THREE.CatmullRomCurve3[] = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-18, -3.5, -14),
        new THREE.Vector3(-8, -1.2, -7),
        new THREE.Vector3(-2, 0.4, -2),
        new THREE.Vector3(6, -1.5, 1),
        new THREE.Vector3(17, -3.8, -6),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-16, 4.8, -12),
        new THREE.Vector3(-7, 2.2, -6),
        new THREE.Vector3(1, -0.6, -1),
        new THREE.Vector3(9, 1.8, -5),
        new THREE.Vector3(18, 4.2, -13),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(14, -4.0, -16),
        new THREE.Vector3(5, -2.5, -9),
        new THREE.Vector3(-3, -2.0, -4),
        new THREE.Vector3(-11, -0.8, 0),
        new THREE.Vector3(-20, -2.2, -5),
      ]),
    ];

    const conduitMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPalette.sceneGrid),
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(conduitMat);

    curves.forEach((curve) => {
      const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.032, 8, false);
      const tube = new THREE.Mesh(tubeGeo, conduitMat);
      conduitsGroup.add(tube);
      disposables.push(tubeGeo);
    });

    const pulsesPerCurve = 6;
    const totalPulses = curves.length * pulsesPerCurve;
    const pulseGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialAccent),
      transparent: true,
      opacity: 0.9,
    });
    const pulseInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, totalPulses);
    pulseInstanced.frustumCulled = false;
    conduitsGroup.add(pulseInstanced);
    disposables.push(pulseGeo, pulseMat);

    // Pre-warm shaders once on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track scroll & pointer smoothly
    let rawScrollProgress = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      rawScrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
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

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation loop with software WebGL pacing guard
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

      const curSettings = settingsRef.current;
      const pal = getPaletteById(curSettings.paletteId);
      const effAccent = getEffectiveAccent(curSettings);
      const isDark = pal.mode === 'dark';
      const motionActive = curSettings.motionEnabled && !prefersReducedMotion;
      const intensity = curSettings.bgIntensity;

      if (motionActive) {
        elapsedTime += delta;
      }

      // Smooth damping for scroll & pointer
      smoothScroll = THREE.MathUtils.damp(
        smoothScroll,
        motionActive ? rawScrollProgress : rawScrollProgress,
        4.5,
        delta
      );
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

      // Live palette color interpolation
      _targetBg.set(pal.sceneBg);
      _targetGrid.set(pal.sceneGrid);
      _targetAccent.set(effAccent);
      _targetSecondary.set(pal.secondary);
      _targetMetal.set(pal.sceneMetal);

      const colorLerp = Math.min(1, delta * 5.0);
      (scene.background as THREE.Color).lerp(_targetBg, colorLerp);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_targetBg, colorLerp);
        scene.fog.density = isDark ? 0.036 : 0.028;
      }

      gridWireMat.color.lerp(_targetGrid, colorLerp);
      conduitMat.color.lerp(_targetGrid, colorLerp);
      nodeMat.color.lerp(_targetAccent, colorLerp);
      pulseMat.color.lerp(_targetAccent, colorLerp);
      accentGlowMat.color.lerp(_targetAccent, colorLerp);
      accentGlowMat.emissive.lerp(_targetAccent, colorLerp);
      cageMat.color.lerp(_targetSecondary, colorLerp);
      metalMat.color.lerp(_targetMetal, colorLerp);
      rimLight.color.lerp(_targetAccent, colorLerp);

      // Apply background mode visibility & intensity smoothly
      const showCore = curSettings.bgMode === 'core';
      const showConduits = curSettings.bgMode !== 'minimal';
      coreGroup.visible = showCore;
      conduitsGroup.visible = showConduits;

      const baseGridAlpha = (isDark ? 0.44 : 0.56) * intensity;
      gridWireMat.opacity = curSettings.bgMode === 'minimal' ? baseGridAlpha * 0.45 : baseGridAlpha;
      nodeMat.opacity = (isDark ? 0.72 : 0.65) * intensity;
      conduitMat.opacity = (isDark ? 0.48 : 0.42) * intensity;
      pulseMat.opacity = (isDark ? 0.92 : 0.85) * intensity;
      accentGlowMat.emissiveIntensity = isDark ? 0.95 * intensity : 0.35 * intensity;
      metalMat.opacity = Math.min(1, 0.35 + 0.65 * intensity);
      darkMetalMat.opacity = Math.min(1, 0.3 + 0.65 * intensity);
      solarPanelMat.opacity = Math.min(1, 0.35 + 0.65 * intensity);
      cageMat.opacity = (isDark ? 0.52 : 0.42) * intensity;
      hemiLight.intensity = isDark ? 0.85 : 1.55;
      keyLight.intensity = isDark ? 1.8 : 2.1;

      // Scroll-reactive camera path
      const dirSign = curSettings.lang === 'ar' ? -1 : 1;
      const camX =
        Math.sin(smoothScroll * Math.PI * 1.45) * 3.1 * dirSign + smoothPointerX * 0.55;
      const camY = 2.0 - smoothScroll * 2.15 + smoothPointerY * -0.35;
      const camZ = 12.6 - Math.sin(smoothScroll * Math.PI) * 3.2;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(dirSign * (0.8 - smoothScroll * 1.6), -0.4 - smoothScroll * 0.6, 0);

      // Choreography for the Solar-Turbine Sculpture tied to scroll progress
      const coreSideOffset = dirSign * THREE.MathUtils.lerp(3.9, -3.4, smoothScroll);
      coreGroup.position.set(
        coreSideOffset,
        0.55 - smoothScroll * 1.2 + Math.sin(elapsedTime * 0.5) * 0.16,
        -1.5 - smoothScroll * 1.8
      );
      const coreScale = THREE.MathUtils.lerp(1.05, 0.82, Math.abs(smoothScroll - 0.5) * 0.6);
      coreGroup.scale.setScalar(coreScale);

      // Gentle mechanical counter-rotation + scroll unfolding (exploded separation)
      const spread = Math.sin(smoothScroll * Math.PI) * 0.95;
      outerRing.rotation.z = elapsedTime * 0.08 + smoothScroll * Math.PI * 1.1;
      outerRing.rotation.x = 0.32 + smoothScroll * 0.48;
      outerRing.position.z = -spread * 0.55;

      midRing.rotation.z = -elapsedTime * 0.14 - smoothScroll * Math.PI * 1.6;
      midRing.rotation.y = elapsedTime * 0.18 + smoothScroll * 1.2;
      midRing.position.z = spread * 0.35;

      accentRing.rotation.x = elapsedTime * 0.25 + smoothScroll * Math.PI * 2.1;
      accentRing.rotation.y = -elapsedTime * 0.2 + smoothScroll * 0.8;
      accentRing.position.z = spread * 0.72;

      vanesGroup.rotation.z = -elapsedTime * 0.1 + smoothScroll * Math.PI * 0.8;
      vanesGroup.rotation.y = Math.sin(smoothScroll * Math.PI * 2) * 0.32;
      for (let i = 0; i < vanePivots.length; i++) {
        vanePivots[i].position.z = Math.sin(smoothScroll * Math.PI) * (i % 2 === 0 ? 0.36 : -0.36);
      }

      rotorMesh.rotation.y = elapsedTime * 0.55 + smoothScroll * 3.0;
      rotorMesh.rotation.x = elapsedTime * 0.35 + smoothScroll * 1.5;
      cageLines.rotation.y = -elapsedTime * 0.28 - smoothScroll * 2.0;

      // Update wave grid geometry subtly with time & scroll phase
      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const wavePhase = elapsedTime * 0.8 + smoothScroll * 6.5;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const bz = basePositions[i + 2];
        arr[i + 1] =
          Math.sin(bx * 0.21 + wavePhase) * 0.45 +
          Math.cos(bz * 0.19 - wavePhase * 0.75) * 0.42;
      }
      posAttr.needsUpdate = true;

      // Update instanced grid intersection nodes to ride the wave
      let idx = 0;
      const span = 44;
      for (let r = 0; r < nodeRows; r++) {
        for (let c = 0; c < nodeCols; c++) {
          const x = (c / (nodeCols - 1) - 0.5) * span;
          const z = (r / (nodeRows - 1) - 0.5) * span;
          const y =
            Math.sin(x * 0.21 + wavePhase) * 0.45 +
            Math.cos(z * 0.19 - wavePhase * 0.75) * 0.42 +
            0.08;
          _dummy.position.set(x, y, z);
          const pulse = 0.85 + 0.3 * Math.sin(wavePhase * 1.6 + idx * 0.37);
          _dummy.scale.setScalar(pulse);
          _dummy.rotation.set(0, wavePhase * 0.4, 0);
          _dummy.updateMatrix();
          nodeInstanced.setMatrixAt(idx, _dummy.matrix);
          idx++;
        }
      }
      nodeInstanced.instanceMatrix.needsUpdate = true;

      // Animate traveling electrical pulse beads along power conduits
      if (showConduits) {
        let pIdx = 0;
        const speedBase = elapsedTime * 0.11 + smoothScroll * 0.85;
        for (let ci = 0; ci < curves.length; ci++) {
          const curve = curves[ci];
          for (let j = 0; j < pulsesPerCurve; j++) {
            const t = (speedBase * (1 + ci * 0.18) + j / pulsesPerCurve) % 1;
            const wrappedT = t < 0 ? t + 1 : t;
            curve.getPointAt(wrappedT, _vec3);
            _dummy.position.copy(_vec3);
            _dummy.rotation.set(0, 0, 0);
            _dummy.scale.setScalar(0.8 + 0.45 * Math.sin(wrappedT * Math.PI));
            _dummy.updateMatrix();
            pulseInstanced.setMatrixAt(pIdx, _dummy.matrix);
            pIdx++;
          }
        }
        pulseInstanced.instanceMatrix.needsUpdate = true;
      }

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
      window.removeEventListener('scroll', updateScrollTarget);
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
