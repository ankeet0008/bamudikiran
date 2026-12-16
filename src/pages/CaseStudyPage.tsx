import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

interface CaseStudyPageProps {
  project: ProjectItem;
  onNavigateHome: (sectionId?: string) => void;
  onSelectProject: (slug: string) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  onNavigateHome,
  onSelectProject,
}) => {
  const nextProject = PROJECTS.find((p) => p.slug === project.nextSlug) || PROJECTS[0];

  return (
    <main className="relative z-10 bg-warm-off-white">
      {/* 1. CASE STUDY HERO */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onNavigateHome('works')}
            className="inline-flex items-center gap-2 font-mono text-mono-md text-muted-gray-dark hover:text-near-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to selected work</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <h1
              data-anim="about-hero-title"
              className="font-headline text-display-hero-mobile md:text-display-lg lg:text-display-hero text-near-black"
            >
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p data-anim="about-hero-meta" className="font-body text-body-lg text-muted-gray-dark text-pretty">
              {project.summary}
            </p>
          </div>
        </div>

        {/* 4-Column Hairline Metadata Strip */}
        <div
          data-anim="about-hero-meta"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-outline-hairline py-6 mb-10"
        >
          <div>
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-1">Client</span>
            <span className="font-title text-body-lg font-medium text-near-black">
              {project.client}
            </span>
          </div>
          <div>
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-1">Timeline</span>
            <span className="font-title text-body-lg font-medium text-near-black tabular-nums">
              {project.timelineLabel}
            </span>
          </div>
          <div>
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-1">
              Deliverables
            </span>
            <span className="font-title text-body-lg font-medium text-near-black">
              {project.deliverables}
            </span>
          </div>
          <div>
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-1">Platform</span>
            <span className="font-title text-body-lg font-medium text-near-black">
              {project.platform}
            </span>
          </div>
        </div>

        {/* Full-Width Hero Mockup */}
        <div
          data-anim="about-hero-photo"
          className={`rounded-2xl overflow-hidden ${project.mediaBgClass} border border-outline-hairline`}
        >
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-[360px] md:h-[520px] lg:h-[600px] object-cover"
          />
        </div>
      </section>

      {/* 2. THE BRIEF & IMPACT METRICS */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-outline-hairline pt-14">
          <div className="lg:col-span-5">
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-3 tabular-nums">
              01 / 04
            </span>
            <h2
              data-anim="split-text"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-near-black text-balance"
            >
              {project.briefHeadline[0]}
              <br />
              {project.briefHeadline[1]}
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <p data-anim="fade-up" className="font-body text-body-lg text-near-black font-medium text-pretty">
              {project.briefLead}
            </p>
            <p data-anim="fade-up" className="font-body text-body-md text-muted-gray-dark text-pretty">
              {project.briefBody}
            </p>

            {/* 3 Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-b border-outline-hairline py-6 mt-2">
              {project.metrics.map((metric) => (
                <div key={metric.label} data-anim="fade-up">
                  <span
                    className={`font-headline text-headline-xl tabular-nums leading-none ${
                      metric.highlight ? 'text-primary' : 'text-near-black'
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span className="block font-mono text-mono-md text-muted-gray-dark mt-2">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROCESS & ARCHITECTURE */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-t border-outline-hairline pt-10">
          <div>
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-2 tabular-nums">
              02 / 04
            </span>
            <h2
              data-anim="split-text"
              className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
            >
              How it was built
            </h2>
          </div>
          <p
            data-anim="fade-up"
            className="font-body text-body-sm text-muted-gray-dark max-w-xs md:text-right text-balance"
          >
            {project.sprintSummary}
          </p>
        </div>

        <div className="border-t border-outline-hairline">
          {project.sprints.map((sprint) => (
            <div key={sprint.period} data-anim="resume-row">
              <div className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-2">
                  <span className="font-mono text-mono-md text-vivid-orange tabular-nums">
                    {sprint.period}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-headline text-headline-md text-near-black">{sprint.title}</h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="font-body text-body-md text-muted-gray-dark text-balance">
                    {sprint.description}
                  </p>
                </div>
              </div>
              <span
                data-anim="resume-line"
                className="block h-[1px] w-full bg-outline-hairline origin-left"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 4. VISUAL GALLERY */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="mb-10 border-t border-outline-hairline pt-10">
          <span className="block font-mono text-mono-md text-muted-gray-dark mb-2 tabular-nums">
            03 / 04
          </span>
          <h2
            data-anim="split-text"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
          >
            Design &amp; interface details
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {project.gallery.map((item, idx) => (
            <figure
              key={item.caption}
              className={`flex flex-col gap-3 ${idx === 0 ? 'md:col-span-7' : 'md:col-span-5'}`}
            >
              <div
                data-anim="portrait-wipe"
                className={`overflow-hidden rounded-2xl border border-outline-hairline ${item.bgClass}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.caption}
                  data-anim="portrait-img"
                  className="w-full h-[340px] md:h-[420px] object-cover"
                />
              </div>
              <figcaption
                data-anim="fade-up"
                className="font-mono text-mono-md text-muted-gray-dark"
              >
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. NEXT PROJECT */}
      <section
        id="contact"
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-t border-outline-hairline pt-10">
          <div>
            <span className="block font-mono text-mono-md text-muted-gray-dark mb-2 tabular-nums">
              04 / 04
            </span>
            <h2
              data-anim="split-text"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-near-black"
            >
              Next case study
            </h2>
          </div>
          <button
            type="button"
            data-anim="fade-up"
            onClick={() => onNavigateHome('works')}
            className="font-label text-label-lg underline underline-offset-4 text-near-black hover:text-primary self-start md:self-auto cursor-pointer"
          >
            All 45 projects
          </button>
        </div>

        <article
          data-anim="cta-card"
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-charcoal-card text-on-dark border border-outline-dark"
        >
          <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-dark mb-3">
                {nextProject.title}
              </h3>
              <p className="font-body text-body-md text-muted-gray max-w-md mb-5">
                {nextProject.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {nextProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-mono-md rounded-full border border-outline-dark bg-near-black px-3 py-1 text-on-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-between gap-4 pt-6 border-t border-outline-dark">
              <div>
                <span className="font-headline text-headline-xl text-vivid-orange tabular-nums leading-none">
                  {nextProject.metricValue}
                </span>
                <span className="block font-mono text-mono-md text-muted-gray mt-1">
                  {nextProject.metricUnit}
                </span>
              </div>
              <button
                type="button"
                data-anim="pill-btn"
                onClick={() => onSelectProject(nextProject.slug)}
                className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-surface-white text-near-black pl-5 pr-2 py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span
                  data-anim="pill-fill"
                  className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange -translate-x-1/2 -translate-y-1/2 scale-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-label text-label-lg group-hover:text-on-primary transition-colors duration-state-change">
                  View case study
                </span>
                <span
                  data-anim="pill-arrow"
                  className="relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full bg-near-black text-on-dark"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>

          <div
            data-anim="work-media"
            data-cursor="view"
            onClick={() => onSelectProject(nextProject.slug)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(nextProject.slug);
              }
            }}
            aria-label={`Open ${nextProject.title} case study`}
            className={`lg:col-span-6 ${nextProject.mediaBgClass} min-h-[300px] lg:min-h-[380px] overflow-hidden cursor-pointer`}
          >
            <ResilientImage
              src={nextProject.image}
              alt={nextProject.imageAlt}
              fallbackTitle={nextProject.title}
              data-anim="work-img"
              className="w-full h-full object-cover"
            />
          </div>
        </article>
      </section>
    </main>
  );
};
