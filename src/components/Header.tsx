import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { IMAGES, SERVICES } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export type PageRoute =
  | { view: 'home' }
  | { view: 'about' }
  | { view: 'case-study'; slug: string };

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onOpenContactModal: (preselectedService?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigateHome,
  onNavigateAbout,
  onOpenContactModal,
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const servicesWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesWrapRef.current &&
        !servicesWrapRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isWorksActive = currentRoute.view === 'case-study';
  const isAboutActive = currentRoute.view === 'about';
  const isHome = currentRoute.view === 'home';

  return (
    <header
      data-anim="navbar"
      data-nav-home={isHome ? 'true' : undefined}
      data-menu-open={servicesOpen || mobileOpen ? 'true' : 'false'}
      className={
        isHome
          ? 'home-floating-nav fixed inset-x-0 top-0 z-50 w-full'
          : 'sticky top-0 z-50 w-full bg-warm-off-white/95 backdrop-blur-sm border-b border-outline-hairline'
      }
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 ${
          isHome
            ? 'home-floating-nav-inner max-w-[1000px] px-5 py-3'
            : 'max-w-[1440px] px-5 md:px-10 lg:px-page-x-desktop py-3.5'
        }`}
      >
        {/* Left: Wordmark + Availability */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            data-anim="nav-item"
            onClick={() => onNavigateHome()}
            className="font-headline text-title-lg font-bold tracking-tight text-near-black shrink-0 whitespace-nowrap cursor-pointer hover:text-primary transition-colors"
          >
            {isHome ? 'Ankit' : 'Dibya'}
          </button>
          <div
            data-anim="nav-item"
            className={
              isHome
                ? 'hidden'
                : 'hidden xl:flex flex-col border-l border-outline-hairline pl-5'
            }
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-status-green shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-md text-near-black whitespace-nowrap">
                Available for projects from January
              </span>
            </div>
            <a
              href="mailto:ankit.naik@devstudio.in"
              className="font-mono text-mono-md text-muted-gray-dark hover:text-near-black transition-colors whitespace-nowrap"
            >
              ankit.naik@devstudio.in
            </a>
          </div>
        </div>

        {/* Center/Right: Floating Nav Pill + CTA */}
        <div className="hidden lg:flex items-center gap-3 relative">
          <nav
            aria-label="Primary"
            className="flex items-center gap-1 rounded-full bg-surface-white border border-outline-hairline px-2 py-1.5"
          >
            <button
              type="button"
              data-anim="nav-item"
              onClick={() => onNavigateHome('works')}
              aria-current={isWorksActive ? 'page' : undefined}
              className={`relative font-label text-label-lg text-near-black px-4 py-1.5 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                isWorksActive ? 'bg-surface-tint' : 'hover:bg-surface-tint'
              }`}
            >
              <span data-anim="nav-link" className="relative inline-block">
                Works
                <span
                  data-anim="nav-underline"
                  className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-near-black origin-left scale-x-0"
                  aria-hidden="true"
                />
              </span>
            </button>

            <div
              ref={servicesWrapRef}
              data-anim="mega-wrapper"
              data-pinned={servicesOpen ? 'true' : 'false'}
              className="relative"
            >
              <button
                type="button"
                data-anim="nav-item"
                aria-expanded={servicesOpen}
                aria-controls="services-mega-menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`relative inline-flex items-center gap-1 font-label text-label-lg text-near-black px-4 py-1.5 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  servicesOpen ? 'bg-surface-tint' : 'hover:bg-surface-tint'
                }`}
              >
                <span data-anim="nav-link" className="relative inline-block">
                  Services
                  <span
                    data-anim="nav-underline"
                    className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-near-black origin-left scale-x-0"
                    aria-hidden="true"
                  />
                </span>
                <ChevronDown
                  data-anim="mega-chevron"
                  className={`w-4 h-4 transition-transform duration-state-change ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Services Mega-Menu Dropdown (always mounted for smooth GSAP hover & click animation) */}
              <div
                ref={megaMenuRef}
                id="services-mega-menu"
                data-anim="mega-menu"
                className={`absolute right-0 top-full mt-3 w-[680px] rounded-2xl bg-surface-white border border-outline-hairline p-6 shadow-xl z-50 ${
                  servicesOpen
                    ? 'opacity-100 pointer-events-auto visible'
                    : 'opacity-0 pointer-events-none invisible'
                }`}
              >
                <div className="grid grid-cols-12 gap-6 items-stretch">
                  <div className="col-span-7 divide-y divide-outline-hairline">
                    {SERVICES.map((service) => (
                      <button
                        key={service.index}
                        type="button"
                        data-anim="mega-row"
                        onClick={() => {
                          setServicesOpen(false);
                          onNavigateHome('services');
                        }}
                        className="w-full text-left flex items-start gap-4 py-3 group hover:pl-1 transition-all duration-state-change cursor-pointer"
                      >
                        <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums pt-0.5">
                          {service.index}
                        </span>
                        <div>
                          <p className="font-title text-body-lg font-medium text-near-black group-hover:text-primary">
                            {service.title}
                          </p>
                          <p className="font-body text-body-sm text-muted-gray-dark">
                            {service.megaDesc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-5 flex flex-col justify-between gap-4 bg-accent-lavender/50 rounded-xl p-4">
                    <div className="overflow-hidden rounded-lg">
                      <ResilientImage
                        src={IMAGES.servicePreview}
                        alt="UI and web design preview"
                        fallbackTitle="Design & Build"
                        className="w-full h-44 object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setServicesOpen(false);
                          onNavigateHome('services');
                        }}
                        className="font-label text-label-lg underline underline-offset-4 text-near-black hover:text-primary whitespace-nowrap cursor-pointer"
                      >
                        All services
                      </button>
                      <button
                        type="button"
                        data-anim="pill-btn"
                        onClick={() => {
                          setServicesOpen(false);
                          onOpenContactModal();
                        }}
                        className="relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-primary text-on-primary pl-4 pr-1.5 py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span
                          data-anim="pill-fill"
                          className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange-hover -translate-x-1/2 -translate-y-1/2 scale-0"
                          aria-hidden="true"
                        />
                        <span className="relative z-10 font-label text-label-lg">
                          Start a project
                        </span>
                        <span
                          data-anim="pill-arrow"
                          className="relative z-10 inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface-white text-near-black"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              data-anim="nav-item"
              onClick={onNavigateAbout}
              aria-current={isAboutActive ? 'page' : undefined}
              className={`relative font-label text-label-lg text-near-black px-4 py-1.5 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                isAboutActive ? 'bg-surface-tint' : 'hover:bg-surface-tint'
              }`}
            >
              <span data-anim="nav-link" className="relative inline-block">
                About
                <span
                  data-anim="nav-underline"
                  className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-near-black origin-left scale-x-0"
                  aria-hidden="true"
                />
              </span>
            </button>

            <button
              type="button"
              data-anim="nav-item"
              onClick={() => onOpenContactModal()}
              className="relative font-label text-label-lg text-near-black px-4 py-1.5 rounded-full hover:bg-surface-tint transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span data-anim="nav-link" className="relative inline-block">
                Contact
                <span
                  data-anim="nav-underline"
                  className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-near-black origin-left scale-x-0"
                  aria-hidden="true"
                />
              </span>
            </button>
          </nav>

          <button
            type="button"
            data-anim="nav-item pill-btn"
            data-pill="true"
            onClick={() => onOpenContactModal()}
            className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-primary text-on-primary pl-5 pr-2 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-near-black whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              data-anim="pill-fill"
              className="pointer-events-none absolute w-4 h-4 rounded-full bg-vivid-orange-hover -translate-x-1/2 -translate-y-1/2 scale-0"
              aria-hidden="true"
            />
            <span className="relative z-10 font-label text-label-lg">Start a project</span>
            <span
              data-anim="pill-arrow"
              aria-hidden="true"
              className="relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black"
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-white border border-outline-hairline text-near-black cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-outline-hairline bg-surface-white px-5 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome('works');
              }}
              className={`text-left font-title text-body-lg py-1 cursor-pointer ${
                isWorksActive ? 'text-primary' : 'text-near-black'
              }`}
            >
              Works
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome('services');
              }}
              className="text-left font-title text-body-lg text-near-black py-1 cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateAbout();
              }}
              className={`text-left font-title text-body-lg py-1 cursor-pointer ${
                isAboutActive ? 'text-primary' : 'text-near-black'
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContactModal();
              }}
              className="text-left font-title text-body-lg text-near-black py-1 cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContactModal();
              }}
              className="mt-2 inline-flex items-center justify-between rounded-full bg-primary text-on-primary pl-5 pr-2 py-2.5 cursor-pointer"
            >
              <span className="font-label text-label-lg">Start a project</span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
