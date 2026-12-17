import React from 'react';
import { ArrowRight } from 'lucide-react';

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
    <footer data-anim="footer" className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-contact">
            <p className="site-footer-label" data-anim="footer-reveal">
              Say hello
            </p>
            <a
              href="mailto:hello@dibya.com"
              data-anim="footer-email footer-reveal"
              className="site-footer-email"
            >
              <span>hello@dibya.com</span>
              <span className="site-footer-email-arrow" data-anim="footer-email-arrow">
                <ArrowRight aria-hidden="true" />
              </span>
            </a>
            <div className="site-footer-availability" data-anim="footer-reveal">
              <span className="site-footer-status-dot" aria-hidden="true" />
              <span className="site-footer-availability-primary">
                Available for projects from January
              </span>
              <span className="site-footer-availability-secondary">
                Working with clients worldwide
              </span>
            </div>
          </div>

          <nav
            className="site-footer-links"
            aria-label="Footer navigation"
            data-anim="footer-reveal"
          >
            <div className="site-footer-column">
              <p className="site-footer-column-title">Site</p>
              <ul>
                <li>
                  <button
                    type="button"
                    className="site-footer-link"
                    onClick={() => onNavigateHome('works')}
                  >
                    Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="site-footer-link"
                    onClick={onNavigateAbout}
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="site-footer-link"
                    onClick={onOpenContactModal}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            <div className="site-footer-column">
              <p className="site-footer-column-title">Services</p>
              <ul>
                {['Web design', 'Development', 'E-commerce', 'UI/UX', 'Care & support'].map(
                  (service) => (
                    <li key={service}>
                      <button
                        type="button"
                        className="site-footer-link"
                        onClick={() => onNavigateHome('services')}
                      >
                        {service}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="site-footer-column">
              <p className="site-footer-column-title">Follow</p>
              <ul>
                <li>
                  <a
                    className="site-footer-link"
                    href="https://linkedin.com/in/your-profile"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="site-footer-divider" data-anim="footer-divider" />

        <div className="site-footer-wordmark-wrap">
          <div
            data-anim="footer-wordmark"
            className="footer-wordmark"
            role="img"
            aria-label="Dibya"
          >
            {['D', 'i', 'b', 'y', 'a'].map((letter) => (
              <span className="footer-wordmark-mask" aria-hidden="true" key={letter}>
                <span data-anim="footer-wordmark-letter" className="footer-wordmark-letter">
                  {letter}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div
          className="site-footer-divider site-footer-divider-bottom"
          data-anim="footer-divider"
        />

        <div className="site-footer-bottom">
          <span>© 2026 Dibya. Website and UI/UX design.</span>
          <nav aria-label="Legal and page links">
            <a className="site-footer-link" href="https://example.com/privacy">
              Privacy
            </a>
            <a className="site-footer-link" href="https://example.com/terms">
              Terms
            </a>
            <button type="button" className="site-footer-link" data-anim="footer-back-to-top">
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </nav>
        </div>
      </div>

      <span className="site-footer-cursor" data-anim="footer-cursor" aria-hidden="true" />
    </footer>
  );
};
