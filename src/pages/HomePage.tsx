import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, Download, Plus } from 'lucide-react';
import {
  FAQS,
  IMAGES,
  PROCESS_PHASES,
  PROJECTS,
  RESUME_ENTRIES,
  SERVICES,
  TOOLS,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  selectedTool: string | null;
  onSelectTool: (toolName: string | null) => void;
  onSelectProject: (slug: string) => void;
  onNavigateAbout: () => void;
  onOpenContactModal: (preselectedService?: string) => void;
  onOpenResumeModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  selectedTool,
  onSelectTool,
  onSelectProject,
  onNavigateAbout,
  onOpenContactModal,
  onOpenResumeModal,
}) => {
  const [activeServiceIndex, setActiveServiceIndex] = useState<number>(0);

  const visibleProjects = selectedTool
    ? PROJECTS.filter((p) =>
        p.tools.some((t) => t.toLowerCase() === selectedTool.toLowerCase())
      )
    : PROJECTS;

  const activeService = SERVICES[activeServiceIndex] ?? SERVICES[0];

  const handleToolClick = (toolName: string) => {
    onSelectTool(selectedTool === toolName ? null : toolName);
    const worksEl = document.getElementById('works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToWorks = () => {
    const worksEl = document.getElementById('works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="relative z-10 bg-warm-off-white">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-vivid-orange overflow-hidden min-h-[620px] lg:min-h-[720px] flex flex-col justify-between">
        <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-page-x-desktop pt-8 pb-8 relative z-20 flex-1 flex flex-col justify-between">
          {/* Top Row: Floating White Intro Card on Right */}
          <div className="flex justify-end">
            <article
              data-anim="hero-card"
              className="w-full max-w-[340px] rounded-2xl bg-surface-white border border-outline-hairline p-6 flex flex-col gap-5 shadow-lg"
            >
              <div>
                <h1 className="font-title text-title-lg text-near-black text-balance">
                  Hi, I&apos;m <span className="text-primary">Ankit.</span> I build fast, modern
                  websites for brands, founders and creators.
                </h1>
              </div>
              <ul className="flex flex-col gap-1.5 border-t border-outline-hairline pt-4">
                <li className="font-mono text-mono-md text-muted-gray-dark">
                  / B.Tech CSE (AI &amp; ML) student
                </li>
                <li className="font-mono text-mono-md text-muted-gray-dark">
                  / Co-Lead of Cybersecurity Club
                </li>
                <li className="font-mono text-mono-md text-muted-gray-dark">
                  / 45+ websites shipped worldwide
                </li>
              </ul>
              <div className="flex items-center gap-3 border-t border-outline-hairline pt-4">
                <ResilientImage
                  src={IMAGES.portraitStudio}
                  alt="Ankit Naik avatar"
                  fallbackTitle="AN"
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                />
                <div>
                  <p className="font-body font-medium text-body-sm text-near-black">Ankit Naik</p>
                  <p className="font-mono text-mono-md text-muted-gray-dark">
                    Web developer &amp; designer
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-anim="pill-btn"
                onClick={onOpenResumeModal}
                className="relative overflow-hidden inline-flex items-center justify-between gap-4 rounded-full bg-near-black text-on-dark px-5 py-3 cursor-pointer"
              >
                <span
                  data-anim="pill-fill"
                  className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange -translate-x-1/2 -translate-y-1/2 scale-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-label text-label-lg">Download CV</span>
                <span
                  data-anim="pill-arrow"
                  aria-hidden="true"
                  className="relative z-10 w-2.5 h-2.5 rounded-full bg-vivid-orange"
                />
              </button>
            </article>
          </div>

          {/* Bottom Left: Available for work badge */}
          <div className="mt-8 lg:mt-0 flex items-center justify-between">
            <button
              type="button"
              data-anim="pill-btn"
              onClick={scrollToWorks}
              className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-surface-white/95 px-4 py-2 border border-outline-hairline hover:bg-surface-white transition-colors cursor-pointer"
            >
              <span
                data-anim="pill-fill"
                className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange/15 -translate-x-1/2 -translate-y-1/2 scale-0"
                aria-hidden="true"
              />
              <span className="relative z-10 w-2 h-2 rounded-full bg-status-green shrink-0" aria-hidden="true" />
              <span className="relative z-10 font-mono text-mono-md text-near-black">
                Available for work
              </span>
              <span
                data-anim="pill-arrow"
                className="relative z-10 inline-flex items-center justify-center w-6 h-6 rounded-full bg-near-black text-on-dark"
              >
                <ArrowDownRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Giant Cropped White Name Behind Portrait */}
        <div className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex items-end justify-center overflow-hidden z-10">
          <span
            data-anim="hero-wordmark"
            className="hero-wordmark font-headline font-bold text-on-dark tracking-tighter uppercase translate-y-[8%]"
          >
            ANKIT
          </span>
        </div>

        {/* Layered Vector Illustration Portrait */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center z-10">
          <ResilientImage
            src={IMAGES.heroIllustration}
            alt="Illustrated portrait of Ankit Naik"
            fallbackTitle="Ankit Naik"
            data-anim="hero-portrait"
            className="w-[300px] sm:w-[380px] lg:w-[460px] h-[340px] sm:h-[420px] lg:h-[500px] object-cover object-top rounded-t-2xl"
          />
        </div>
      </section>

      {/* 2. STATEMENT SECTION */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pt-20 pb-12 lg:pt-section-lg lg:pb-14 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-9">
            <p className="font-headline text-headline-lg-mobile md:text-headline-xl lg:text-display-lg text-balance">
              <span data-anim="scrub-text" className="text-muted-gray-dark">
                A website is the first meeting with most of your customers.
              </span>
              <span data-anim="scrub-text-end" className="text-near-black font-semibold">
                {' '}
                I make sure it goes well.
              </span>
            </p>
          </div>
          <div className="lg:col-span-3 flex justify-end">
            <div
              data-anim="fade-up"
              className="relative w-36 h-36 rounded-2xl pattern-band border border-outline-hairline flex items-start justify-start p-2"
            >
              <ResilientImage
                src={IMAGES.portraitStudio}
                alt="Studio snapshot"
                fallbackTitle="AN"
                className="w-16 h-16 rounded-lg object-cover border-2 border-surface-white shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. TOOLS STRIP */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-12">
        <div
          data-anim="tools-strip"
          className="flex flex-wrap items-center gap-3 border-t border-b border-outline-hairline py-6"
        >
          {TOOLS.map((tool) => {
            const isActive = selectedTool === tool.name;
            return (
              <button
                key={tool.name}
                type="button"
                data-anim="tool-chip"
                onClick={() => handleToolClick(tool.name)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-near-black border-near-black text-on-dark'
                    : 'bg-surface-white border-outline-hairline text-near-black hover:bg-surface-tint'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-vivid-orange" aria-hidden="true" />
                <span className="font-mono text-mono-md">{tool.name}</span>
                <span
                  data-anim="tool-count"
                  data-target={tool.count}
                  className={`font-mono text-mono-md tabular-nums ${
                    isActive ? 'text-muted-gray' : 'text-muted-gray-dark'
                  }`}
                >
                  {tool.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. THREE SMALL TEXT COLUMNS */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div data-anim="text-columns" className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div data-anim="text-col">
            <h2 className="font-mono text-mono-md text-near-black mb-3">What I do</h2>
            <p className="font-body text-body-md text-muted-gray-dark text-pretty">
              Websites designed from a blank page and built on the platform that fits your team —
              from Figma prototypes to clean Astro, Next.js, and CMS builds.
            </p>
          </div>
          <div data-anim="text-col">
            <h2 className="font-mono text-mono-md text-near-black mb-3">Who it&apos;s for</h2>
            <p className="font-body text-body-md text-muted-gray-dark text-pretty">
              Founders, studios, and growing brands that need a sharp digital presence, clear
              positioning, and a site they can update without friction.
            </p>
          </div>
          <div data-anim="text-col">
            <h2 className="font-mono text-mono-md text-near-black mb-3">What you get</h2>
            <p className="font-body text-body-md text-muted-gray-dark text-pretty">
              A responsive site that loads in under a second, reads clearly on every screen size,
              and ships with clean handoff documentation.
            </p>
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK (45) */}
      <section
        id="works"
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-t border-outline-hairline pt-10">
          <div>
            <h2
              data-anim="split-text"
              className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
            >
              Selected work{' '}
              <sup className="font-mono text-mono-md text-muted-gray-dark align-super tabular-nums">
                (45)
              </sup>
            </h2>
            {selectedTool && (
              <p className="font-mono text-mono-md text-primary mt-2">
                Filtered by {selectedTool} · Showing {visibleProjects.length}{' '}
                {visibleProjects.length === 1 ? 'case study' : 'case studies'}
              </p>
            )}
          </div>
          <button
            type="button"
            data-anim="fade-up"
            onClick={() => onSelectTool(null)}
            className="font-label text-label-lg underline underline-offset-4 text-near-black hover:text-primary shrink-0 self-start md:self-auto cursor-pointer"
          >
            {selectedTool ? 'Show all projects' : 'All projects'}
          </button>
        </div>

        <div data-anim="work-stack" className="flex flex-col gap-8">
          {visibleProjects.map((project, idx) => {
            const isDark = project.variant === 'dark';
            return (
              <article
                key={project.slug}
                data-anim="work-card"
                data-index={idx}
                className={`grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border ${
                  isDark
                    ? 'bg-charcoal-card text-on-dark border-outline-dark'
                    : 'bg-surface-white text-near-black border-outline-hairline'
                }`}
              >
                <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-8">
                  <div>
                    <h3
                      data-anim="work-item"
                      className={`font-headline text-headline-lg-mobile md:text-headline-lg mb-3 ${
                        isDark ? 'text-on-dark' : 'text-near-black'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      data-anim="work-item"
                      className={`font-body text-body-md max-w-md mb-5 ${
                        isDark ? 'text-muted-gray' : 'text-muted-gray-dark'
                      }`}
                    >
                      {project.summary}
                    </p>
                    <div data-anim="work-item" className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`font-mono text-mono-md rounded-full border px-3 py-1 ${
                            isDark
                              ? 'border-outline-dark bg-near-black text-on-dark'
                              : 'border-outline-hairline text-near-black'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    data-anim="work-item"
                    className={`flex items-end justify-between gap-4 pt-6 border-t ${
                      isDark ? 'border-outline-dark' : 'border-outline-hairline'
                    }`}
                  >
                    <div>
                      <span
                        data-anim="work-number"
                        data-target={project.metricValue}
                        className="font-headline text-headline-xl text-vivid-orange tabular-nums leading-none"
                      >
                        {project.metricValue}
                      </span>
                      <span
                        className={`block font-mono text-mono-md mt-1 ${
                          isDark ? 'text-muted-gray' : 'text-muted-gray-dark'
                        }`}
                      >
                        {project.metricUnit}
                      </span>
                    </div>
                    <button
                      type="button"
                      data-anim="pill-btn work-btn"
                      onClick={() => onSelectProject(project.slug)}
                      className={`group relative overflow-hidden inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 whitespace-nowrap shrink-0 cursor-pointer ${
                        isDark ? 'bg-surface-white text-near-black' : 'bg-near-black text-on-dark'
                      }`}
                    >
                      <span
                        data-anim="pill-fill"
                        className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange -translate-x-1/2 -translate-y-1/2 scale-0"
                        aria-hidden="true"
                      />
                      <span
                        className={`relative z-10 font-label text-label-lg transition-colors duration-state-change ${
                          isDark ? 'group-hover:text-on-primary' : ''
                        }`}
                      >
                        View case study
                      </span>
                      <span
                        data-anim="pill-arrow"
                        className={`relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full ${
                          isDark ? 'bg-near-black text-on-dark' : 'bg-surface-white text-near-black'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>

                <div
                  data-anim="work-media"
                  data-cursor="view"
                  onClick={() => onSelectProject(project.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }
                  }}
                  aria-label={`Open ${project.title} case study`}
                  className={`lg:col-span-6 ${project.mediaBgClass} min-h-[320px] lg:min-h-[420px] overflow-hidden cursor-pointer`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    data-anim="work-img"
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. DECORATIVE ORANGE PATTERN DIVIDER BAND */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-16">
        <div
          data-anim="divider-band"
          className="w-full h-10 rounded-full border border-outline-hairline overflow-hidden"
          aria-hidden="true"
        >
          <div data-anim="divider-track" className="flex w-[200%] h-full">
            <div className="w-1/2 h-full pattern-band" />
            <div className="w-1/2 h-full pattern-band" />
          </div>
        </div>
      </div>

      {/* 7. FIVE THINGS I DO WELL */}
      <section
        id="services"
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2
            data-anim="split-text"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
          >
            Five things I do well
          </h2>
          <p
            data-anim="fade-up"
            className="font-body text-body-sm text-muted-gray-dark max-w-xs md:text-right"
          >
            Focused capabilities from first wireframe to production deployment.
          </p>
        </div>

        <div data-anim="hover-list" className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 divide-y divide-outline-hairline border-t border-b border-outline-hairline">
            {SERVICES.map((service, index) => {
              const isActive = activeServiceIndex === index;
              return (
                <button
                  key={service.index}
                  type="button"
                  data-anim="hover-row"
                  data-service-title={service.title}
                  data-service-tag={service.tag}
                  onMouseEnter={() => setActiveServiceIndex(index)}
                  onFocus={() => setActiveServiceIndex(index)}
                  onClick={() => onOpenContactModal(service.title)}
                  className="w-full text-left group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-5">
                    <span
                      data-anim="hover-index"
                      className={`font-mono text-mono-md tabular-nums transition-colors ${
                        isActive ? 'text-vivid-orange' : 'text-muted-gray-dark'
                      }`}
                    >
                      {service.index}
                    </span>
                    <h3
                      data-anim="hover-title"
                      className="font-headline text-headline-lg-mobile md:text-headline-lg text-near-black"
                    >
                      {service.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-muted-gray-dark sm:max-w-xs sm:text-right">
                    {service.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right-side Column: Static mobile / resting desktop slot + floating cursor-following preview */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-accent-lavender p-5 border border-outline-hairline md:bg-accent-lavender/35">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-mono-md text-near-black">{activeService.tag}</span>
                <span className="w-2 h-2 rounded-full bg-vivid-orange" aria-hidden="true" />
              </div>
              <div className="overflow-hidden rounded-xl">
                <ResilientImage
                  src={IMAGES.servicePreview}
                  alt={`${activeService.title} service preview`}
                  fallbackTitle={activeService.title}
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 mt-4">
                <p className="font-title text-title-lg text-near-black">{activeService.title}</p>
                <button
                  type="button"
                  onClick={() => onOpenContactModal(activeService.title)}
                  className="font-mono text-mono-md text-primary underline underline-offset-4 hover:text-near-black transition-colors cursor-pointer"
                >
                  Inquire
                </button>
              </div>
            </div>
          </div>

          {/* Floating Cursor-Following Purple Preview Card (Desktop >= 768px) */}
          <div
            data-anim="hover-preview"
            aria-hidden="true"
            className="hidden md:block absolute top-0 left-0 w-[300px] rounded-2xl bg-accent-lavender p-4 border border-outline-hairline shadow-xl pointer-events-none z-30 opacity-0 scale-[0.8]"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span data-anim="hover-preview-tag" className="font-mono text-mono-md text-near-black">
                {activeService.tag}
              </span>
              <span className="w-2 h-2 rounded-full bg-vivid-orange" />
            </div>
            <div className="overflow-hidden rounded-xl">
              <ResilientImage
                src={IMAGES.servicePreview}
                alt=""
                fallbackTitle={activeService.title}
                className="w-full h-44 object-cover"
              />
            </div>
            <p
              data-anim="hover-preview-title"
              className="font-title text-title-lg text-near-black mt-3"
            >
              {activeService.title}
            </p>
          </div>
        </div>
      </section>

      {/* 8. SIX WEEKS, FIRST CALL TO LAUNCH */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-t border-outline-hairline pt-10">
          <h2
            data-anim="split-text"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black text-balance"
          >
            Six weeks, first call to launch
          </h2>
          <p
            data-anim="fade-up"
            className="font-body text-body-sm text-muted-gray-dark max-w-xs md:text-right"
          >
            A predictable, transparent cadence with zero handoff surprises.
          </p>
        </div>

        <div data-anim="process-grid" className="grid grid-cols-1 md:grid-cols-12 gap-6 md:pb-14">
          {PROCESS_PHASES.map((phase, idx) => {
            if (phase.theme === 'photo') {
              return (
                <article
                  key={phase.title}
                  data-anim="process-card"
                  data-col-offset={idx % 2 === 1 ? 'true' : 'false'}
                  className={`${phase.colSpan} relative rounded-2xl overflow-hidden min-h-[280px] flex flex-col justify-between p-7 bg-near-black text-on-dark`}
                >
                  <ResilientImage
                    src={phase.image || ''}
                    alt={phase.imageAlt || phase.title}
                    fallbackTitle={phase.title}
                    data-anim="process-img"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    data-anim="process-overlay"
                    className="absolute inset-0 bg-near-black/65"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <span className="font-mono text-mono-md text-on-dark">{phase.period}</span>
                  </div>
                  <div className="relative z-10 mt-16">
                    <h3
                      data-anim="process-title"
                      className="font-headline text-headline-lg text-on-dark"
                    >
                      {phase.title}
                    </h3>
                    <p className="font-body text-body-md text-on-dark mt-1 max-w-md">
                      {phase.description}
                    </p>
                  </div>
                </article>
              );
            }

            if (phase.theme === 'charcoal') {
              return (
                <article
                  key={phase.title}
                  data-anim="process-card"
                  data-col-offset={idx % 2 === 1 ? 'true' : 'false'}
                  className={`${phase.colSpan} relative rounded-2xl overflow-hidden min-h-[280px] flex flex-col justify-between p-7 bg-charcoal-card text-on-dark`}
                >
                  <div className="relative z-10">
                    <span className="font-mono text-mono-md text-muted-gray">{phase.period}</span>
                  </div>
                  <div className="relative z-10 mt-16">
                    <h3
                      data-anim="process-title"
                      className="font-headline text-headline-lg text-on-dark"
                    >
                      {phase.title}
                    </h3>
                    <p className="font-body text-body-md text-muted-gray mt-1">
                      {phase.description}
                    </p>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={phase.title}
                data-anim="process-card"
                data-col-offset={idx % 2 === 1 ? 'true' : 'false'}
                className={`${phase.colSpan} relative rounded-2xl overflow-hidden min-h-[280px] flex flex-col justify-between p-7 bg-surface-white border border-outline-hairline text-near-black`}
              >
                <div>
                  <span className="font-mono text-mono-md text-muted-gray-dark">
                    {phase.period}
                  </span>
                </div>
                <div className="mt-16">
                  <h3
                    data-anim="process-title"
                    className="font-headline text-headline-lg text-near-black"
                  >
                    {phase.title}
                  </h3>
                  <p className="font-body text-body-md text-muted-gray-dark mt-1">
                    {phase.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 9. ABOUT TEASER */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-outline-hairline pt-14">
          <div className="lg:col-span-5">
            <div
              data-anim="portrait-wipe"
              className="overflow-hidden rounded-2xl border border-outline-hairline"
            >
              <ResilientImage
                src={IMAGES.portraitStudio}
                alt="Portrait of Ankit Naik in studio"
                fallbackTitle="Ankit Naik"
                data-anim="portrait-img"
                className="w-full h-[400px] object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2
              data-anim="split-text"
              className="font-headline text-headline-lg-mobile md:text-headline-xl text-near-black text-balance"
            >
              I&apos;m Ankit.{' '}
              <span className="text-muted-gray-dark">
                I care about the details nobody notices until they&apos;re wrong.
              </span>
            </h2>
            <p
              data-anim="fade-up"
              className="font-body text-body-lg text-muted-gray-dark max-w-prose text-pretty"
            >
              As a B.Tech CSE (AI &amp; ML) student and Co-Lead of the Cybersecurity Club, I combine
              visual design taste with systems-level engineering—building websites that feel
              effortless, load fast, and stay secure in production.
            </p>
            <div>
              <button
                type="button"
                data-anim="pill-btn"
                onClick={onNavigateAbout}
                className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-near-black text-on-dark pl-5 pr-2 py-2 cursor-pointer"
              >
                <span
                  data-anim="pill-fill"
                  className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange -translate-x-1/2 -translate-y-1/2 scale-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-label text-label-lg">More about me</span>
                <span
                  data-anim="pill-arrow"
                  className="relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. MY RÉSUMÉ */}
      <section
        id="resume"
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-t border-outline-hairline pt-10">
          <h2
            data-anim="split-text"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
          >
            My résumé
          </h2>
          <p
            data-anim="fade-up"
            className="font-body text-body-sm text-muted-gray-dark max-w-xs md:text-right"
          >
            Experience across client web builds, engineering leadership, and AI &amp; ML studies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Dark Rounded Card */}
          <div
            data-anim="resume-card"
            className="lg:col-span-4 rounded-2xl bg-near-black text-on-dark p-8 flex flex-col justify-between gap-8"
          >
            <div>
              <span className="font-mono text-mono-md text-vivid-orange">Curriculum Vitae</span>
              <h3 className="font-headline text-headline-md text-on-dark mt-3 text-balance">
                Web developer and designer, B.Tech CSE (AI &amp; ML) student.
              </h3>
            </div>
            <div>
              <button
                type="button"
                data-anim="pill-btn"
                onClick={onOpenResumeModal}
                className="relative overflow-hidden inline-flex items-center justify-between gap-4 rounded-full bg-primary text-on-primary pl-5 pr-2 py-2 cursor-pointer"
              >
                <span
                  data-anim="pill-fill"
                  className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange-hover -translate-x-1/2 -translate-y-1/2 scale-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-label text-label-lg">Download CV</span>
                <span
                  data-anim="pill-arrow"
                  className="relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black"
                >
                  <Download className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Hairline Table */}
          <div className="lg:col-span-8 bg-surface-white rounded-2xl border border-outline-hairline p-6 md:p-8">
            <div data-anim="resume-table">
              {RESUME_ENTRIES.map((entry, idx) => (
                <div key={`${entry.role}-${entry.organization}`} data-anim="resume-row">
                  <div
                    className={`py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center ${
                      idx === 0 ? 'pt-0' : ''
                    } ${idx === RESUME_ENTRIES.length - 1 ? 'pb-0' : ''}`}
                  >
                    <div className="md:col-span-5">
                      <p className="font-title text-body-lg font-medium text-near-black">
                        {entry.role}
                      </p>
                      <p className="font-body text-body-sm text-muted-gray-dark">
                        {entry.organization}
                      </p>
                    </div>
                    <div className="md:col-span-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-mono-md rounded-full border border-outline-hairline px-2.5 py-0.5 text-near-black"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="md:col-span-3 md:text-right">
                      <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums">
                        {entry.period}
                      </span>
                    </div>
                  </div>
                  {idx < RESUME_ENTRIES.length - 1 && (
                    <span
                      data-anim="resume-line"
                      className="block h-[1px] w-full bg-outline-hairline origin-left"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Divider */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-16">
        <div
          data-anim="divider-band"
          className="w-full h-10 rounded-full border border-outline-hairline overflow-hidden"
          aria-hidden="true"
        >
          <div data-anim="divider-track" className="flex w-[200%] h-full">
            <div className="w-1/2 h-full pattern-band" />
            <div className="w-1/2 h-full pattern-band" />
          </div>
        </div>
      </div>

      {/* 11. QUESTIONS, ANSWERED */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Heading + Small Chat Avatar Card */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h2
              data-anim="split-text"
              className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
            >
              Questions, answered
            </h2>
            <div
              data-anim="fade-up"
              className="rounded-2xl bg-surface-white border border-outline-hairline p-4 flex items-center gap-3 max-w-xs"
            >
              <ResilientImage
                src={IMAGES.portraitStudio}
                alt="Ankit Naik"
                fallbackTitle="AN"
                className="w-11 h-11 rounded-full object-cover shrink-0"
              />
              <div>
                <p className="font-body text-body-sm font-medium text-near-black">
                  Have a specific question?
                </p>
                <button
                  type="button"
                  onClick={() => onOpenContactModal()}
                  className="font-mono text-mono-md text-primary underline underline-offset-4 hover:text-near-black transition-colors cursor-pointer"
                >
                  Write to me directly
                </button>
              </div>
            </div>
          </div>

          {/* Right: 6-Question FAQ Accordion (GSAP controlled height + rotation) */}
          <div
            data-anim="faq-list"
            className="lg:col-span-8 divide-y divide-outline-hairline border-t border-b border-outline-hairline"
          >
            {FAQS.map((faq, idx) => (
              <div
                key={faq.question}
                data-anim="faq-item"
                data-faq-open={idx === 0 ? 'true' : 'false'}
                className="py-5"
              >
                <button
                  type="button"
                  data-anim="faq-trigger"
                  aria-expanded={idx === 0}
                  className="w-full flex items-center justify-between gap-4 cursor-pointer text-left"
                >
                  <span className="font-title text-title-lg text-near-black">{faq.question}</span>
                  <span
                    data-anim="faq-icon"
                    aria-hidden="true"
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors shrink-0 ${
                      idx === 0
                        ? 'bg-primary border-primary text-on-primary'
                        : 'border-outline-hairline text-near-black'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <div
                  data-anim="faq-content"
                  className="overflow-hidden"
                  style={idx === 0 ? undefined : { height: 0, opacity: 0 }}
                >
                  <div className="pt-3 pr-10">
                    <p className="font-body text-body-md text-muted-gray-dark">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. TWO-COLUMN CTA BLOCK */}
      <section
        id="contact"
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Black Rounded Card */}
          <div
            data-anim="cta-card"
            className="lg:col-span-7 rounded-2xl bg-near-black text-on-dark p-8 md:p-12 flex flex-col justify-between gap-10"
          >
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-xl text-on-dark text-balance">
              Your next website starts with{' '}
              <span data-anim="cta-highlight" className="cta-highlight-wipe">
                one short email.
              </span>
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                data-anim="pill-btn"
                onClick={() => onOpenContactModal()}
                className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-primary text-on-primary pl-5 pr-2 py-2.5 cursor-pointer"
              >
                <span
                  data-anim="pill-fill"
                  className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange-hover -translate-x-1/2 -translate-y-1/2 scale-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-label text-label-lg">Start a project</span>
                <span
                  data-anim="pill-arrow"
                  className="relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <span className="font-mono text-mono-md text-muted-gray">
                Reply within 24 hours
              </span>
            </div>
          </div>

          {/* Right Orange Rounded Card with Illustrated Portrait */}
          <div
            data-anim="cta-card"
            className="lg:col-span-5 rounded-2xl bg-vivid-orange overflow-hidden min-h-[320px] flex items-end justify-center"
          >
            <ResilientImage
              src={IMAGES.heroIllustration}
              alt="Illustrated portrait of Ankit Naik"
              fallbackTitle="Ankit Naik"
              data-anim="portrait-img"
              className="w-full h-full max-h-[380px] object-cover object-top"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
