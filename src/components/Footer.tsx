import React from 'react';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onOpenContactModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateAbout,
  onOpenContactModal,
}) => {
  return (
    <footer
      data-anim="footer"
      className="w-full bg-near-black text-on-dark pt-16 pb-8 overflow-hidden md:sticky md:bottom-0 z-0"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-page-x-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-outline-dark">
          <div className="lg:col-span-6 flex flex-col gap-4 items-start">
            <a
              href="mailto:ankit.naik@devstudio.in"
              data-anim="footer-email"
              className="group inline-flex flex-col font-headline text-headline-md md:text-headline-lg text-on-dark hover:text-vivid-orange transition-colors break-all"
            >
              <span className="inline-flex items-center gap-3">
                <span>ankit.naik@devstudio.in</span>
                <span className="w-3 h-3 rounded-full bg-vivid-orange shrink-0" aria-hidden="true" />
              </span>
              <span
                data-anim="footer-email-line"
                className="block h-[2px] w-full bg-vivid-orange origin-left scale-x-0 mt-1"
                aria-hidden="true"
              />
            </a>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-status-green shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-md text-muted-gray">
                Available for projects from January · Working with clients worldwide
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-6">
            <div>
              <p className="font-mono text-mono-md text-muted-gray mb-3">Pages</p>
              <ul className="flex flex-col gap-2 font-body text-body-md">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome()}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('works')}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateAbout}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContactModal}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-mono-md text-muted-gray mb-3">Services</p>
              <ul className="flex flex-col gap-2 font-body text-body-md">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('services')}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    Web design
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('services')}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    Development
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('services')}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    UI/UX
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('services')}
                    className="hover:text-vivid-orange transition-colors cursor-pointer"
                  >
                    E-commerce
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-mono-md text-muted-gray mb-3">Social</p>
              <ul className="flex flex-col gap-2 font-body text-body-md">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-vivid-orange transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-vivid-orange transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-vivid-orange transition-colors"
                  >
                    X / Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width White Wordmark */}
        <div className="pt-8 pb-4 select-none overflow-hidden text-center">
          <span
            data-anim="footer-wordmark"
            className="footer-wordmark font-headline font-bold text-on-dark tracking-tighter block"
          >
            Ankit
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-outline-dark font-mono text-mono-md text-muted-gray">
          <span>© 2026 Ankit Naik. All rights reserved.</span>
          <span>B.Tech CSE (AI &amp; ML) · Co-Lead, Cybersecurity Club</span>
        </div>
      </div>
    </footer>
  );
};
