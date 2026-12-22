import React, { useEffect, useMemo, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { Hero } from './components/Hero';
import { ImageLightbox } from './components/ImageLightbox';
import { MilestonesSection } from './components/MilestonesSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { Toast } from './components/Toast';
import { EMPTY_PORTFOLIO_DATA, loadPortfolioData } from './services/storage';
import type { PortfolioData, Project } from './types/portfolio';

const THEME_KEY = 'nisarg_portfolio_theme';

const App: React.FC = () => {
  const [data, setData] = useState<PortfolioData>(EMPTY_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; alt: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const fetchData = () => {
    setLoading(true);
    setLoadError(null);
    loadPortfolioData()
      .then((loaded) => {
        setData(loaded);
        if (loaded.profile.name) {
          document.title = loaded.profile.title
            ? `${loaded.profile.name} — ${loaded.profile.title}`
            : loaded.profile.name;
        }
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : 'Unable to load portfolio data.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalSkills = useMemo(
    () => data.skillGroups.reduce((sum, g) => sum + g.skills.length, 0),
    [data.skillGroups]
  );

  if (loading) {
    return (
      <div className="app-shell">
        <div className="app-bg-glow no-print" aria-hidden="true" />
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--fg-muted)',
            fontSize: '0.95rem',
          }}
        >
          Loading portfolio...
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="app-shell">
        <div className="app-bg-glow no-print" aria-hidden="true" />
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '1.5rem',
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Could not load portfolio</h1>
          <p style={{ color: 'var(--fg-muted)', maxWidth: 420 }}>{loadError}</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={fetchData}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="app-bg-glow no-print" aria-hidden="true" />

      <Navbar
        profile={data.profile}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print">
        <Hero
          profile={data.profile}
          projectCount={data.projects.length}
          milestoneCount={data.milestones.length}
          skillCount={totalSkills}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ProjectsSection
          projects={data.projects}
          onSelectProject={setSelectedProject}
        />

        <MilestonesSection
          milestones={data.milestones}
          onPreviewImage={(url, alt) => setLightboxImage({ url, alt })}
        />

        <SkillsSection skillGroups={data.skillGroups} />

        <EducationSection education={data.education} />

        <ContactFooter
          profile={data.profile}
          onNotify={showToast}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPreviewImage={(url, alt) => setLightboxImage({ url, alt })}
      />

      <ResumeModal
        isOpen={resumeOpen}
        data={data}
        onClose={() => setResumeOpen(false)}
      />

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      <Toast message={toast} />
    </div>
  );
};

export default App;
