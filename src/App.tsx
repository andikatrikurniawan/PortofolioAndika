import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PROJECTS_LIST, type ProjectItem } from './data/portfolioData';
import { shouldSkipSplash } from './utils/portfolioLogic';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumeModal } from './components/ResumeModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { ProfilePhotoModal } from './components/ProfileAvatar';

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !shouldSkipSplash(window.location.search);
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [photoModalOpen, setPhotoModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleCompleteSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenProjectById = (projectId: string) => {
    const found = PROJECTS_LIST.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B1120] dark:text-slate-100">
      <ReadingProgressBar hidden={showSplash} />

      <SplashScreen visible={showSplash} onComplete={handleCompleteSplash} />

      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenProject={handleOpenProjectById}
          onOpenPhoto={() => setPhotoModalOpen(true)}
        />

        <AboutSection onOpenPhoto={() => setPhotoModalOpen(true)} />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <SkillsSection />

        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <ProfilePhotoModal open={photoModalOpen} onClose={() => setPhotoModalOpen(false)} />

      <ScrollToTopButton
        heroId="home"
        hidden={showSplash || Boolean(selectedProject) || resumeOpen || photoModalOpen}
      />
    </div>
    </MotionConfig>
  );
}
