import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Plus } from 'lucide-react';
import heroPortrait from '../pics/Stylish Vector Portrait on Orange Gradient-Photoroom.svg';
import samayProjectImage from '../pics/1036602039290271488.jpg';
import orvelProjectImage from '../pics/1038501995340672109.jpg';
import averleighProjectImage from '../pics/1096274734316247907.jpg';
import norholmProjectImage from '../pics/1152006779702252975.jpg';
import upwellProjectImage from '../pics/412642384614387479.jpg';
import stillroomProjectImage from '../pics/745345807110655593.jpg';
import tubwellProjectImage from '../pics/850124867213580879.jpg';
import statementPattern from '../pics/home-statement-pattern.svg';
import workDividerPattern from '../pics/selected-work-divider.svg';
import {
  FAQS,
  IMAGES,
  PROCESS_PHASES,
  PROJECTS,
  RESUME_ENTRIES,
  SERVICES,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

const HOME_TOOLS = [
  { name: 'Framer', filterName: 'Figma', count: 14, mark: 'F' },
  { name: 'Wix Studio', filterName: 'Wix Studio', count: 13, mark: 'W' },
  { name: 'Astro', filterName: 'Astro', count: 6, mark: '✦' },
  { name: 'WordPress', filterName: 'WordPress', count: 5, mark: 'W' },
  { name: 'Shopify', filterName: 'Shopify', count: 3, mark: 'S' },
  { name: 'Custom code', filterName: 'Custom code', count: 3, mark: '</>' },
  { name: 'Next.js', filterName: 'Next.js', count: 1, mark: 'N' },
];

interface HomeProjectCopy {
  title: string;
  platform: string;
  subtitle: string;
  description: string;
  tags: string[];
  metricValue: string;
  metricUnit: string;
}

const HOME_PROJECT_COPY: Record<string, HomeProjectCopy> = {
  samay: {
    title: 'Samay',
    platform: 'Design',
    subtitle: 'Healthcare booking app',
    description:
      'A simpler way to find the right care, book an appointment and keep every next step clear.',
    tags: ['Healthcare', 'Booking', 'Product design'],
    metricValue: '40',
    metricUnit: 'days to launch',
  },
  orvel: {
    title: 'Orvel',
    platform: 'Framer',
    subtitle: 'Independent beauty brand',
    description:
      'A considered storefront for everyday care, with product details and a quick, simple checkout.',
    tags: ['Beauty', 'Framer', 'E-commerce'],
    metricValue: '6',
    metricUnit: 'days to launch',
  },
  averleigh: {
    title: 'Averleigh',
    platform: 'WordPress',
    subtitle: 'Heritage golf club website',
    description:
      'An editorial home for a heritage golf club, with booking details that are easy to find and use.',
    tags: ['Golf', 'WordPress', 'Booking'],
    metricValue: '7',
    metricUnit: 'days to launch',
  },
  'norholm-freight': {
    title: 'Norholm Freight',
    platform: 'Wix Studio',
    subtitle: 'Freight and logistics',
    description:
      'A clear logistics website that turns complex freight services into a confident first conversation.',
    tags: ['Logistics', 'Wix Studio', 'B2B'],
    metricValue: '7',
    metricUnit: 'days to launch',
  },
  upwell: {
    title: 'Upwell',
    platform: 'Framer',
    subtitle: 'Growth marketing agency',
    description:
      'A sharp digital presence that turns a complex growth offer into a clear next step for new clients.',
    tags: ['Growth', 'Framer', 'Strategy'],
    metricValue: '5',
    metricUnit: 'days to launch',
  },
  stillroom: {
    title: 'Stillroom',
    platform: 'Astro',
    subtitle: 'Therapy practice',
    description:
      'A calmer online experience for a therapy practice, designed to make the first visit feel easier.',
    tags: ['Therapy', 'Astro', 'Accessibility'],
    metricValue: '8',
    metricUnit: 'days to launch',
  },
  tubwell: {
    title: 'Tubwell',
    platform: 'WordPress',
    subtitle: 'Dog and cat grooming studio, Portland',
    description:
      'A grooming studio with a self-wash room and pickup shop, designed to make a first booking feel easy.',
    tags: ['Web design', 'WordPress', 'E-commerce', 'Booking'],
    metricValue: '5',
    metricUnit: 'pages, designed and built',
  },
};

const HOME_PROJECT_IMAGES: Record<string, string> = {
  samay: samayProjectImage,
  orvel: orvelProjectImage,
  averleigh: averleighProjectImage,
  'norholm-freight': norholmProjectImage,
  upwell: upwellProjectImage,
  stillroom: stillroomProjectImage,
  tubwell: tubwellProjectImage,
};

const HOME_PROJECT_TRAIL_IMAGES = Object.values(HOME_PROJECT_IMAGES);

const HOME_SERVICE_DESCRIPTIONS = [
  'Custom websites designed from a blank page for clarity, structure and intent.',
  'Pixel-perfect builds that load fast and launch with a CMS you can run yourself.',
  'Structure, wireframes and flows grounded in how your visitors actually behave.',
  'Stores that sell the product properly, from product pages to checkout.',
  'Updates, speed and technical support after launch, for as long as you need.',
];

const HOME_SERVICE_PREVIEW_BACKGROUNDS = ['#E6A99C', '#B9A4F2', '#F3F1ED', '#D7EEE8', '#EFE2CC'];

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

  useEffect(() => {
    const handleServiceChange = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (Number.isInteger(index) && index >= 0 && index < SERVICES.length) {
        setActiveServiceIndex(index);
      }
    };

    window.addEventListener('home-service-change', handleServiceChange);
    return () => window.removeEventListener('home-service-change', handleServiceChange);
  }, []);

  useEffect(() => {
    const trailMedia = window.matchMedia(
      '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    const main = document.querySelector('main');
    const hero = main?.querySelector<HTMLElement>('[data-anim="home-hero"]');
    const selectedWork = main?.querySelector<HTMLElement>('#works');
    const activeImages: HTMLImageElement[] = [];
    let imageIndex = 0;
    let lastX = 0;
    let lastY = 0;
    let hasLastPosition = false;

    const handlePointerMove = (event: PointerEvent) => {
      if (!trailMedia.matches || event.pointerType === 'touch' || !hero || !selectedWork) {
        hasLastPosition = false;
        return;
      }

      const heroBottom = hero.getBoundingClientRect().bottom;
      const workTop = selectedWork.getBoundingClientRect().top;
      if (event.clientY < heroBottom || event.clientY > workTop) {
        hasLastPosition = false;
        return;
      }

      if (!hasLastPosition) {
        lastX = event.clientX;
        lastY = event.clientY;
        hasLastPosition = true;
        return;
      }

      const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY);
      if (distance < 45) return;

      lastX = event.clientX;
      lastY = event.clientY;

      const image = document.createElement('img');
      image.src = HOME_PROJECT_TRAIL_IMAGES[imageIndex % HOME_PROJECT_TRAIL_IMAGES.length];
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      image.className = 'home-cursor-trail-image';
      image.style.left = `${event.clientX}px`;
      image.style.top = `${event.clientY}px`;
      image.style.setProperty('--trail-rotation', `${Math.random() * 18 - 9}deg`);
      image.addEventListener(
        'animationend',
        () => {
          image.remove();
          const index = activeImages.indexOf(image);
          if (index !== -1) activeImages.splice(index, 1);
        },
        { once: true }
      );
      imageIndex += 1;
      document.body.appendChild(image);
      activeImages.push(image);

      if (activeImages.length > 8) {
        activeImages.shift()?.remove();
      }
    };

    document.addEventListener('pointermove', handlePointerMove);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      activeImages.forEach((image) => image.remove());
    };
  }, []);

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
      <section data-anim="home-hero" className="home-hero-shell">
        <div className="home-hero-panel">
          <div className="home-hero-stage">
            <div className="home-hero-identity" data-anim="hero-intro-item hero-identity">
              <ResilientImage
                src={heroPortrait}
                alt="Dibya"
                fallbackTitle="AN"
                className="home-hero-avatar"
              />
              <div>
                <p className="font-title text-body-md font-bold text-white">Dibya</p>
                <span className="home-hero-code">&lt;h1&gt;</span>
              </div>
            </div>

            <h1
              data-anim="hero-wordmark"
              className="home-hero-wordmark"
              aria-label="Dibya"
            >
              DIBYA
            </h1>
            <span className="home-hero-close-tag" aria-hidden="true">&lt;/h1&gt;</span>

            <div className="home-hero-portrait-wrap">
              <ResilientImage
                src={heroPortrait}
                alt="Illustrated portrait of Dibya"
                fallbackTitle="Dibya"
                data-anim="hero-portrait"
                className="home-hero-portrait"
              />
            </div>

            <div className="home-hero-actions">
              <div data-anim="hero-intro-item">
                <p className="home-hero-role">— WEBSITE &amp; UI/UX DESIGNER</p>
                <div className="home-hero-action-row">
                  <button
                    type="button"
                    data-anim="pill-btn"
                    onClick={scrollToWorks}
                    className="home-hero-work-button"
                  >
                    <span>View my work</span>
                    <span data-anim="pill-arrow" className="home-hero-round-arrow">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenContactModal()}
                    className="home-hero-contact-link"
                  >
                    Get in touch
                  </button>
                </div>
              </div>

              <div className="home-hero-trust" data-anim="hero-intro-item">
                <div className="home-hero-avatar-stack" data-anim="hero-avatars">
                  {['AN', 'UX', 'UI', 'WD'].map((initials) => (
                    <span key={initials} className="home-hero-stack-avatar" aria-hidden="true">
                      {initials}
                    </span>
                  ))}
                  <span className="home-hero-stack-count" aria-hidden="true">+12</span>
                </div>
                <p>Trusted by founders and teams in four countries</p>
              </div>
            </div>
          </div>

          <article data-anim="hero-card" className="home-hero-card">
            <nav aria-label="Hero navigation" className="home-hero-card-nav" data-anim="hero-intro-item">
              <button type="button" onClick={scrollToWorks}>Work</button>
              <button type="button" onClick={onNavigateAbout}>About</button>
              <button
                type="button"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Services
              </button>
              <button type="button" onClick={() => onOpenContactModal()}>Contact</button>
            </nav>

            <div className="home-hero-card-intro" data-anim="hero-intro-item">
              <h2>
                Hi, I&apos;m <span>Dibya.</span> I build <span>fast, modern</span> websites for
                brands, founders and creators.
              </h2>
              <ul>
                <li>— CLEAN, ACCESSIBLE CODE</li>
                <li>— SMOOTH MOTION</li>
                <li>— RESPONSIVE ON EVERY SCREEN</li>
              </ul>
            </div>

            <div className="home-hero-resume" data-anim="hero-intro-item">
              <p className="home-hero-eyebrow">RÉSUMÉ</p>
              <div className="home-hero-resume-card">
                <p className="font-title text-body-md font-bold text-near-black">Dibya</p>
                <p className="home-hero-resume-detail">
                  Web developer and designer · B.Tech CSE (AI &amp; ML)
                </p>
                <button
                  type="button"
                  data-anim="pill-btn"
                  onClick={onOpenResumeModal}
                  className="home-hero-download-button"
                >
                  <span
                    data-anim="pill-fill"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-vivid-orange"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">Download CV</span>
                  <span data-anim="pill-arrow" className="home-hero-round-arrow">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
              <p className="home-hero-pdf-caption">VIEW PDF · 2 PAGES</p>
            </div>

            <div className="home-hero-availability" data-anim="hero-intro-item">
              <p><span aria-hidden="true" /> AVAILABLE FOR WORK</p>
              <span>Freelance · from January</span>
            </div>
          </article>
        </div>
      </section>

      {/* 2. STATEMENT SECTION */}
      <section data-anim="statement-section" className="home-statement-section">
        <div
          data-anim="statement-pattern"
          className="home-statement-pattern"
          style={{
            backgroundImage: `url("${statementPattern}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '112px 112px',
          }}
          aria-hidden="true"
        />
        <h2 className="home-statement-headline">
          <span data-anim="statement-line" className="home-statement-line">
            A website is the first meeting
          </span>{' '}
          <span data-anim="statement-line" className="home-statement-line">
            with most of your customers.
          </span>{' '}
          <span data-anim="statement-line" className="home-statement-line">
            I make sure it goes well.
          </span>
        </h2>
      </section>

      {/* 3. TOOLS STRIP */}
      <section className="home-tools-section">
        <div data-anim="tools-strip" className="home-tools-row">
          {HOME_TOOLS.map((tool) => {
            const isActive = selectedTool === tool.filterName;
            return (
              <button
                key={tool.name}
                type="button"
                data-anim="tool-chip"
                onClick={() => handleToolClick(tool.filterName)}
                aria-pressed={isActive}
                className="home-tool-chip inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="home-tool-icon" data-tool={tool.name} aria-hidden="true">
                  {tool.mark}
                </span>
                <span className="home-tool-name">{tool.name}</span>
                <span className="home-tool-count">
                  <span data-anim="tool-count" data-target={tool.count}>
                    {tool.count}
                  </span>{' '}
                  live
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. THREE SMALL TEXT COLUMNS */}
      <section className="home-columns-section">
        <div data-anim="text-columns" className="home-columns-grid">
          <span data-anim="columns-topline" className="home-columns-topline" aria-hidden="true" />
          <div data-anim="text-col" className="home-column">
            <h2>What I do</h2>
            <p>
              Websites designed from a blank page and built on the platform that suits you, from
              Wix Studio and Framer to Astro, WordPress and custom code.
            </p>
          </div>
          <div data-anim="text-col" className="home-column">
            <span data-anim="column-rule" className="home-column-rule" aria-hidden="true" />
            <h2>Who it&apos;s for</h2>
            <p>
              Founders, studios and established brands across the United States, United Kingdom,
              Europe and the Middle East whose site no longer matches the business.
            </p>
          </div>
          <div data-anim="text-col" className="home-column">
            <span data-anim="column-rule" className="home-column-rule" aria-hidden="true" />
            <h2>What you get</h2>
            <p>
              A site that loads fast, reads clearly on every screen and launches with a CMS you can
              run yourself.{' '}
              <button type="button" onClick={onNavigateAbout} className="home-about-link">
                About me
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK (46) */}
      <section id="works" className="home-work-section">
        <div className="home-work-heading-row">
          <div>
            <h2
              data-anim="split-text"
              className="home-work-heading"
            >
              Selected work{' '}
              <sup className="home-work-count">
                (46)
              </sup>
            </h2>
            {selectedTool && (
              <p className="font-mono text-mono-md text-primary mt-2">
                Filtered by {selectedTool} · Showing {visibleProjects.length}{' '}
                {visibleProjects.length === 1 ? 'case study' : 'case studies'}
              </p>
            )}
          </div>
          <div data-anim="fade-up" className="home-work-summary">
            <p>
              A product case study and six recent launches, each designed from a blank page.
            </p>
            <button type="button" onClick={() => onSelectTool(null)}>
              {selectedTool ? 'Show all projects' : 'All 46 projects'}
            </button>
          </div>
        </div>

        <div data-anim="work-stack" className="home-project-stack">
          {visibleProjects.map((project, idx) => {
            const copy = HOME_PROJECT_COPY[project.slug];
            const projectNumber = String(PROJECTS.indexOf(project) + 1).padStart(2, '0');
            return (
              <article
                key={project.slug}
                data-anim="work-card"
                data-index={idx}
                data-project={project.slug}
                className="home-project-card"
              >
                <div className="home-project-copy">
                  <div data-anim="work-item" className="home-project-meta">
                    <span>{projectNumber} / 07</span>
                    <span>{copy.platform}</span>
                  </div>
                  <div className="home-project-main">
                    <h3
                      data-anim="work-item"
                      className={`home-project-title${
                        project.slug === 'norholm-freight' ? ' home-project-title-long' : ''
                      }`}
                    >
                      {copy.title}
                    </h3>
                    <p
                      data-anim="work-item"
                      className="home-project-subtitle"
                    >
                      {copy.subtitle}
                    </p>
                    <p data-anim="work-item" className="home-project-description">
                      {copy.description}
                    </p>
                    <div data-anim="work-item" className="home-project-tags">
                      {copy.tags.map((tag) => (
                        <span
                          key={tag}
                          className="home-project-tag"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div data-anim="work-item" className="home-project-footer">
                    <div className="home-project-metric">
                      <span
                        data-anim="work-number"
                        data-target={copy.metricValue}
                        className="home-project-number"
                      >
                        {copy.metricValue}
                      </span>
                      <span className="home-project-metric-caption">
                        {copy.metricUnit}
                      </span>
                    </div>
                    <button
                      type="button"
                      data-anim="pill-btn work-btn"
                      onClick={() => onSelectProject(project.slug)}
                      className="home-project-cta"
                    >
                      <span
                        data-anim="pill-fill"
                        className="home-project-cta-fill"
                        aria-hidden="true"
                      />
                      <span className="home-project-cta-label">View case study</span>
                      <span
                        data-anim="pill-arrow"
                        className="home-project-cta-arrow"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>

                <div
                  data-anim="work-media"
                  onClick={() => onSelectProject(project.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }
                  }}
                  aria-label={`Open ${copy.title} case study`}
                  className="home-project-media"
                >
                  <ResilientImage
                    src={HOME_PROJECT_IMAGES[project.slug]}
                    alt={`Landscape artwork for the ${copy.title} project`}
                    fallbackTitle={copy.title}
                    data-anim="work-img"
                    className="home-project-image"
                  />
                  <span
                    data-anim="work-cursor"
                    className="home-work-view-cursor"
                    aria-hidden="true"
                  >
                    View case
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. DECORATIVE ORANGE PATTERN DIVIDER BAND */}
      <div className="home-work-divider-wrap">
        <div
          data-anim="work-divider"
          className="home-work-divider"
          aria-hidden="true"
        >
          <div data-anim="work-divider-track" className="home-work-divider-track">
            <div
              className="home-work-divider-pattern"
              style={{ backgroundImage: `url("${workDividerPattern}")` }}
            />
            <div
              className="home-work-divider-pattern"
              style={{ backgroundImage: `url("${workDividerPattern}")` }}
            />
          </div>
        </div>
      </div>

      {/* 7. FIVE THINGS I DO WELL */}
      <section id="services" className="home-services-section">
        <div className="home-services-heading-row">
          <div className="home-services-heading-mask">
            <h2 data-anim="service-heading" className="home-services-heading">
              Five things I do well
            </h2>
          </div>
          <div className="home-services-intro">
            <p>
              One person from the first call to launch day and after: design, build and support.
            </p>
            <a data-anim="service-all-link" href="#services-list">
              All services
            </a>
          </div>
        </div>

        <div data-anim="hover-list" className="home-services-layout">
          <aside
            data-anim="service-preview"
            data-service-index={activeServiceIndex}
            style={{ backgroundColor: HOME_SERVICE_PREVIEW_BACKGROUNDS[activeServiceIndex] }}
            className="home-services-preview"
            aria-label={`${activeService.title} project preview`}
          >
            <div data-anim="service-preview-body" className="home-services-preview-body">
              <div className="home-service-phone" aria-hidden="true">
                <div className="home-service-phone-screen">
                  <div className="home-service-phone-topbar">
                    <span>ATELIER</span>
                    <span>☰</span>
                  </div>
                  <span className="home-service-phone-kicker">{activeService.title}</span>
                  <h3>Precision,<br />worn quietly.</h3>
                  <p>TIME, REFINED.</p>
                  <div className="home-service-watch-illustration home-service-watch-phone">
                    <span className="home-service-watch-strap" />
                    <span className="home-service-watch-face" />
                  </div>
                  <span className="home-service-phone-cta">EXPLORE THE COLLECTION</span>
                </div>
              </div>

              <div className="home-service-site-frame" aria-hidden="true">
                <div className="home-service-site-viewport">
                  <div data-anim="service-site-scroll" className="home-service-site-scroll">
                    <div className="home-service-site-hero">
                      <div>
                        <span className="home-service-site-brand">ATELIER / 1986</span>
                        <h3>Precision,<br />worn quietly.</h3>
                        <p>CRAFTED FOR EVERY MOMENT.</p>
                        <span className="home-service-site-cta">DISCOVER THE COLLECTION</span>
                      </div>
                      <div className="home-service-watch-illustration home-service-watch-large">
                        <span className="home-service-watch-strap" />
                        <span className="home-service-watch-face" />
                      </div>
                    </div>
                    <div className="home-service-site-products">
                      <span className="home-service-site-eyebrow">THE TIMEPIECE COLLECTION</span>
                      <div className="home-service-product-grid">
                        {['01', '02', '03', '04'].map((watch) => (
                          <div className="home-service-product" key={watch}>
                            <span className="home-service-product-watch">
                              <span />
                            </span>
                            <span>CLASSIC / {watch}</span>
                            <span>Automatic · 38mm</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="home-service-site-editorial">
                      <span>MADE TO LAST</span>
                      <h4>A lifetime,<br />measured well.</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="home-services-counter" aria-live="polite">
              <span className="home-services-counter-window">
                <span data-anim="service-current-count">{activeService.index}</span>
              </span>
              <span>&nbsp; / &nbsp;05</span>
            </div>
            <div className="home-services-progress" aria-hidden="true">
              <span data-anim="service-progress" />
            </div>
          </aside>

          <div data-anim="service-list" id="services-list" className="home-service-list">
            <div data-anim="service-list-line" className="home-service-list-line" />
            <div
              data-anim="service-hover-highlight"
              className="home-service-hover-highlight"
              aria-hidden="true"
            />
            {SERVICES.map((service, index) => (
              <button
                key={service.index}
                type="button"
                data-anim="hover-row"
                data-service-index={index}
                data-service-title={service.title}
                onFocus={() => setActiveServiceIndex(index)}
                onClick={() => onOpenContactModal(service.title)}
                className="home-service-row"
              >
                <span data-anim="hover-index" className="home-service-index">
                  {service.index}
                </span>
                <span className="home-service-title-mask">
                  <span data-anim="hover-title" className="home-service-title">
                    {service.title}
                  </span>
                </span>
                <span data-anim="service-description" className="home-service-description">
                  {HOME_SERVICE_DESCRIPTIONS[index]}
                </span>
              </button>
            ))}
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
                alt="Portrait of Dibya Naik in studio"
                fallbackTitle="Dibya Naik"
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
              I&apos;m Dibya.{' '}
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
                alt="Dibya Naik"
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
              alt="Illustrated portrait of Dibya Naik"
              fallbackTitle="Dibya Naik"
              data-anim="portrait-img"
              className="w-full h-full max-h-[380px] object-cover object-top"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
