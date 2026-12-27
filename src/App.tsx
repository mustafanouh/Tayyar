import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import {
  AboutSection,
  ContactSection,
  Footer,
  HeroSection,
  ProjectsSection,
  ServicesSection,
} from './components/Sections';
import { SettingsDrawer } from './components/SettingsDrawer';
import { ThreeBackground } from './components/ThreeBackground';
import { ProjectCategory, ProjectItem } from './data/content';
import {
  DEFAULT_SETTINGS,
  ThemeMode,
  UserSettings,
  applySettingsToDocument,
  getPaletteById,
} from './data/themes';

const STORAGE_KEY = 'tayar_settings_v1';

function loadInitialSettings(): UserSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    const rawBg = parsed.bgMode as string | undefined;
    const bgMode = rawBg === 'minimal' ? 'minimal' : 'grid';
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      bgMode,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function App() {
  const [settings, setSettings] = useState<UserSettings>(() =>
    typeof window !== 'undefined' ? loadInitialSettings() : DEFAULT_SETTINGS
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('all');
  const [modalList, setModalList] = useState<ProjectItem[]>([]);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactMessage, setContactMessage] = useState<string>('');
  const currentPalette = getPaletteById(settings.paletteId);
  const lastDarkPaletteRef = useRef<string>(
    currentPalette.mode === 'dark' ? currentPalette.id : 'obsidian-solar'
  );
  const lastLightPaletteRef = useRef<string>(
    currentPalette.mode === 'light' ? currentPalette.id : 'alabaster-cobalt'
  );

  useEffect(() => {
    const pal = getPaletteById(settings.paletteId);
    if (pal.mode === 'dark') lastDarkPaletteRef.current = pal.id;
    else lastLightPaletteRef.current = pal.id;

    applySettingsToDocument(settings);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore quota errors
    }
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const handleToggleLang = useCallback(() => {
    setSettings((prev) => ({ ...prev, lang: prev.lang === 'ar' ? 'en' : 'ar' }));
  }, []);

  const handleSetThemeMode = useCallback((targetMode: ThemeMode) => {
    setSettings((prev) => {
      const activePal = getPaletteById(prev.paletteId);
      if (activePal.mode === targetMode) return prev;
      const nextPaletteId =
        targetMode === 'dark' ? lastDarkPaletteRef.current : lastLightPaletteRef.current;
      return { ...prev, paletteId: nextPaletteId };
    });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setSettings((prev) => {
      const activePal = getPaletteById(prev.paletteId);
      const nextPaletteId =
        activePal.mode === 'dark' ? lastLightPaletteRef.current : lastDarkPaletteRef.current;
      return { ...prev, paletteId: nextPaletteId };
    });
  }, []);

  const handleJumpToProjects = useCallback((cat: ProjectCategory) => {
    setProjectCategory(cat);
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem, listContext: ProjectItem[]) => {
    setModalList(listContext);
    setActiveProject(project);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeProject || modalList.length < 2) return;
      const idx = modalList.findIndex((p) => p.id === activeProject.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % modalList.length
          : (idx - 1 + modalList.length) % modalList.length;
      setActiveProject(modalList[nextIdx]);
    },
    [activeProject, modalList]
  );

  const handleRequestSimilar = useCallback(
    (project: ProjectItem) => {
      setActiveProject(null);
      const title = settings.lang === 'ar' ? project.titleAr : project.titleEn;
      const cap = settings.lang === 'ar' ? project.capacityAr : project.capacityEn;
      setContactMessage(
        settings.lang === 'ar'
          ? `أرغب في طلب عرض سعر لمشروع مشابه لـ "${title}" (${cap}).`
          : `I would like to request a quote for a project similar to "${title}" (${cap}).`
      );
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [settings.lang]
  );

  const currentModalIndex = activeProject
    ? Math.max(
        0,
        modalList.findIndex((p) => p.id === activeProject.id)
      )
    : 0;

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Live scroll-reactive 3D WebGL background world */}
      <ThreeBackground settings={settings} />

      {/* Header + subtle scroll progress bar */}
      <Header
        lang={settings.lang}
        themeMode={currentPalette.mode}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
        onOpenSettings={() => setSettingsOpen(true)}
      />
      <ScrollProgressBar />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection lang={settings.lang} />
        <ServicesSection
          lang={settings.lang}
          onSelectCategory={handleJumpToProjects}
        />
        <ProjectsSection
          lang={settings.lang}
          layout={settings.projectsLayout}
          onLayoutChange={(layout) => updateSettings({ projectsLayout: layout })}
          category={projectCategory}
          onCategoryChange={setProjectCategory}
          onOpenProject={handleOpenProject}
        />
        <AboutSection lang={settings.lang} />
        <ContactSection
          lang={settings.lang}
          prefillMessage={contactMessage}
        />
      </main>

      <Footer lang={settings.lang} />

      {/* Color & Layout Settings Drawer */}
      <SettingsDrawer
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdate={updateSettings}
        onSelectMode={handleSetThemeMode}
        onReset={resetSettings}
      />

      {/* Project Technical Specifications Modal with Prev/Next navigation */}
      <ProjectModal
        project={activeProject}
        lang={settings.lang}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={handleRequestSimilar}
        onNavigate={handleNavigateModal}
        currentIndex={currentModalIndex}
        totalCount={modalList.length}
      />
    </div>
  );
}

export default App;
