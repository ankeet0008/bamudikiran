/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { initPortfolioMotion } from '../main.js';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';
import { ResumeModal } from './components/ResumeModal';
import { PROJECTS } from './data/portfolio';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { HomePage } from './pages/HomePage';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === '/about') {
    return { view: 'about' };
  }
  if (hash.startsWith('/work/')) {
    const slug = hash.slice('/work/'.length);
    const exists = PROJECTS.some((p) => p.slug === slug);
    if (exists) {
      return { view: 'case-study', slug };
    }
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.view === 'about') {
      document.title = 'About — Dibya Naik Portfolio';
    } else if (route.view === 'case-study') {
      const project = PROJECTS.find((p) => p.slug === route.slug);
      document.title = project
        ? `${project.title} Case Study — Dibya Naik Portfolio`
        : 'Case Study — Dibya Naik Portfolio';
    } else {
      document.title = 'Dibya Naik — Web Developer & Designer';
    }
  }, [route]);

  // Initialize and cleanly revert GSAP animations on route or project filter change
  useEffect(() => {
    const cleanup = initPortfolioMotion();
    return () => {
      if (cleanup) cleanup();
    };
  }, [route.view, route.view === 'case-study' ? route.slug : '', selectedTool]);

  const navigateHome = useCallback((sectionId?: string) => {
    setRoute({ view: 'home' });
    if (window.location.hash !== '#/' && window.location.hash !== '') {
      window.history.pushState(null, '', '#/');
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateAbout = useCallback(() => {
    setRoute({ view: 'about' });
    window.history.pushState(null, '', '#/about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectProject = useCallback((slug: string) => {
    setRoute({ view: 'case-study', slug });
    window.history.pushState(null, '', `#/work/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openContactModal = useCallback((service?: string) => {
    setPreselectedService(service);
    setContactModalOpen(true);
  }, []);

  const activeProject =
    route.view === 'case-study'
      ? PROJECTS.find((p) => p.slug === route.slug) || PROJECTS[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-warm-off-white text-on-surface">
      <Header
        currentRoute={route}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onOpenContactModal={openContactModal}
      />

      <div className="flex-1">
        {route.view === 'home' && (
          <HomePage
            selectedTool={selectedTool}
            onSelectTool={setSelectedTool}
            onSelectProject={selectProject}
            onNavigateAbout={navigateAbout}
            onOpenContactModal={openContactModal}
            onOpenResumeModal={() => setResumeModalOpen(true)}
          />
        )}
        {route.view === 'about' && (
          <AboutPage
            onNavigateHome={navigateHome}
            onOpenContactModal={() => openContactModal()}
          />
        )}
        {route.view === 'case-study' && activeProject && (
          <CaseStudyPage
            project={activeProject}
            onNavigateHome={navigateHome}
            onSelectProject={selectProject}
          />
        )}
      </div>

      <Footer
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onOpenContactModal={() => openContactModal()}
      />

      <ProjectInquiryModal
        isOpen={contactModalOpen}
        initialService={preselectedService}
        onClose={() => setContactModalOpen(false)}
      />

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}
