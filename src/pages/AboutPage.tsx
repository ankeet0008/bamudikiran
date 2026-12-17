import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PRINCIPLES, TOOLS } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenContactModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateHome,
  onOpenContactModal,
}) => {
  return (
    <main className="relative z-10 bg-warm-off-white">
      {/* 1. ABOUT HERO */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pt-14 pb-16 lg:pt-20 lg:pb-24">
        <h1
          data-anim="about-hero-title"
          className="font-headline text-display-hero-mobile md:text-display-lg lg:text-display-hero text-near-black text-balance mb-10"
        >
          I design websites
          <br />
          then I build them.
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Mono Block */}
          <div
            data-anim="about-hero-meta"
            className="lg:col-span-4 flex flex-col gap-1.5 font-mono text-mono-md text-muted-gray-dark"
          >
            <p className="text-near-black font-medium">Dibya Naik</p>
            <p>Web developer and designer</p>
            <p>B.Tech CSE (AI &amp; ML) student</p>
            <p>Co-Lead of Cybersecurity Club</p>
            <p className="pt-3">Working with clients worldwide</p>
            <p>45 websites in the portfolio</p>
            <p>7 platforms</p>
          </div>

          {/* Right Large Rounded Desk Photo */}
          <div className="lg:col-span-8">
            <div
              data-anim="about-hero-photo"
              className="overflow-hidden rounded-2xl border border-outline-hairline"
            >
              <ResilientImage
                src={IMAGES.aboutDesk}
                alt="Dibya Naik working at his studio desk"
                fallbackTitle="Studio Desk"
                className="w-full h-[360px] lg:h-[440px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Wide Cropped Image Strip Below */}
        <div
          data-anim="about-hero-photo"
          className="mt-8 overflow-hidden rounded-2xl border border-outline-hairline h-36 md:h-44"
        >
          <ResilientImage
            src={IMAGES.aboutDesk}
            alt="Desk detail view"
            fallbackTitle="Studio Workspace"
            className="w-full h-full object-cover object-bottom"
          />
        </div>
      </section>

      {/* 2. ONE PERSON, START TO FINISH */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-outline-hairline pt-14">
          <div className="lg:col-span-5">
            <h2
              data-anim="split-text"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-near-black text-balance"
            >
              One person,
              <br />
              start to finish
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <p
              data-anim="fade-up"
              className="font-body text-body-lg text-near-black font-medium text-pretty"
            >
              I work with founders, studios, and established brands across the United States, United
              Kingdom, Europe, and India across time zones.
            </p>
            <p data-anim="fade-up" className="font-body text-body-md text-muted-gray-dark text-pretty">
              Every project starts with clear goals, your audience, and your brand voice set down
              before a single pixel moves. Then I design every layout mobile-first and build it on
              the platform that suits your team.
            </p>
            <p data-anim="fade-up" className="font-body text-body-md text-muted-gray-dark text-pretty">
              After launch I stay on for updates, speed tuning, and security hardening—bringing my
              Computer Science and Cybersecurity Club leadership mindset to every production
              deployment.
            </p>

            {/* Hairline 3-Column Platform Table */}
            <div className="mt-4 border-t border-b border-outline-hairline">
              <div data-anim="resume-row">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                  {TOOLS.slice(0, 3).map((tool, i) => (
                    <div
                      key={tool.name}
                      className={`flex items-center justify-between ${i < 2 ? 'pr-2' : ''}`}
                    >
                      <span className="font-body text-body-md text-near-black">{tool.name}</span>
                      <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums">
                        {tool.count}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  data-anim="resume-line"
                  className="block h-[1px] w-full bg-outline-hairline origin-left"
                  aria-hidden="true"
                />
              </div>
              <div data-anim="resume-row">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                  {TOOLS.slice(3, 6).map((tool, i) => (
                    <div
                      key={tool.name}
                      className={`flex items-center justify-between ${i < 2 ? 'pr-2' : ''}`}
                    >
                      <span className="font-body text-body-md text-near-black">{tool.name}</span>
                      <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums">
                        {tool.count}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  data-anim="resume-line"
                  className="block h-[1px] w-full bg-outline-hairline origin-left"
                  aria-hidden="true"
                />
              </div>
              <div data-anim="resume-row">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                  {TOOLS.slice(6).map((tool) => (
                    <div key={tool.name} className="flex items-center justify-between pr-2">
                      <span className="font-body text-body-md text-near-black">{tool.name}</span>
                      <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums">
                        {tool.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT I HOLD TO */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-t border-outline-hairline pt-10">
          <h2
            data-anim="split-text"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
          >
            What I hold to
          </h2>
          <p
            data-anim="fade-up"
            className="font-body text-body-sm text-muted-gray-dark max-w-xs md:text-right text-balance"
          >
            Four things every project has to get right before it goes live.
          </p>
        </div>

        <div className="border-t border-outline-hairline">
          {PRINCIPLES.map((principle) => (
            <div key={principle.index} data-anim="hold-row">
              <div
                className={`py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 ${
                  principle.detail ? 'items-center' : 'items-baseline'
                }`}
              >
                <div className="lg:col-span-2">
                  <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums">
                    {principle.index}
                  </span>
                </div>
                <div className={principle.detail ? 'lg:col-span-7' : 'lg:col-span-10'}>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-near-black">
                    {principle.title}{' '}
                    <span data-anim="hold-text" className="text-muted-gray-dark">
                      {principle.subtitle}
                    </span>
                  </h3>
                </div>
                {principle.detail && (
                  <div className="lg:col-span-3">
                    <p className="font-body text-body-sm text-muted-gray-dark">{principle.detail}</p>
                  </div>
                )}
              </div>
              <span
                data-anim="hold-line"
                className="block h-[1px] w-full bg-outline-hairline origin-left"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 4. BEHIND THE WORK */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-t border-outline-hairline pt-10">
          <h2
            data-anim="split-text"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-near-black"
          >
            Behind the work
          </h2>
          <div data-anim="fade-up" className="flex flex-col md:items-end gap-2">
            <p className="font-body text-body-sm text-muted-gray-dark max-w-xs md:text-right text-balance">
              Paper first, then the screen, then the people who will use it.
            </p>
            <button
              type="button"
              onClick={() => onNavigateHome('works')}
              className="font-label text-label-lg underline underline-offset-4 text-near-black hover:text-primary cursor-pointer"
            >
              See the work
            </button>
          </div>
        </div>

        {/* 3 Staggered Tall Rounded Photos */}
        <div data-anim="behind-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <figure className="flex flex-col gap-3">
            <div
              data-anim="behind-photo"
              data-speed="-10"
              className="overflow-hidden rounded-2xl border border-outline-hairline"
            >
              <ResilientImage
                src={IMAGES.aboutSketching}
                alt="Wireframes on paper before anything moves on screen"
                fallbackTitle="Wireframes"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <figcaption
              data-anim="behind-caption"
              className="font-mono text-mono-md text-muted-gray-dark"
            >
              Wireframes on paper, before anything moves on screen
            </figcaption>
          </figure>

          <figure className="flex flex-col gap-3 md:mt-12">
            <div
              data-anim="behind-photo"
              data-speed="0"
              className="overflow-hidden rounded-2xl border border-outline-hairline"
            >
              <ResilientImage
                src={IMAGES.aboutDesk}
                alt="Every layout of a project side by side"
                fallbackTitle="Layout System"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <figcaption
              data-anim="behind-caption"
              className="font-mono text-mono-md text-muted-gray-dark"
            >
              Every layout of a project, side by side
            </figcaption>
          </figure>

          <figure className="flex flex-col gap-3 md:mt-4">
            <div
              data-anim="behind-photo"
              data-speed="10"
              className="overflow-hidden rounded-2xl border border-outline-hairline"
            >
              <ResilientImage
                src={IMAGES.aboutReview}
                alt="Walking a client through the design"
                fallbackTitle="Client Review"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <figcaption
              data-anim="behind-caption"
              className="font-mono text-mono-md text-muted-gray-dark"
            >
              Walking a client through the design
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section
        id="contact"
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop pb-20 lg:pb-section-lg"
      >
        <div
          data-anim="cta-card"
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-near-black text-on-dark border border-outline-dark"
        >
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-between gap-12">
            <h2 className="font-headline text-headline-xl-mobile md:text-display-lg text-on-dark text-balance">
              Tell me about the website{' '}
              <span data-anim="cta-highlight" className="cta-highlight-wipe">
                you need.
              </span>
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-outline-dark">
              <button
                type="button"
                data-anim="pill-btn"
                onClick={onOpenContactModal}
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
              <div className="text-right">
                <span className="block font-mono text-mono-md text-on-dark">
                  Available for projects from January
                </span>
                <span className="block font-mono text-mono-md text-muted-gray">
                  ankit.naik@devstudio.in
                </span>
              </div>
            </div>
          </div>
          <div
            data-anim="portrait-wipe"
            className="lg:col-span-6 min-h-[360px] lg:min-h-[480px] overflow-hidden"
          >
            <ResilientImage
              src={IMAGES.portraitStudio}
              alt="Portrait of Dibya Naik"
              fallbackTitle="Dibya Naik"
              data-anim="portrait-img"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
