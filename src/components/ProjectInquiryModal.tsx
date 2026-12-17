import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const ProjectInquiryModal: React.FC<ProjectInquiryModalProps> = ({
  isOpen,
  initialService,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(initialService || 'Web design');
  const [timeline, setTimeline] = useState('5–7 weeks');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ankit.naik@devstudio.in');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setDetails('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-near-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-xl rounded-2xl bg-warm-off-white border border-outline-hairline p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline-hairline">
          <div>
            <span className="font-mono text-mono-md text-primary block mb-1">
              New project inquiry
            </span>
            <h2
              id="inquiry-modal-title"
              className="font-headline text-headline-md text-near-black"
            >
              Tell me about what you&apos;re building.
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-white border border-outline-hairline text-near-black hover:bg-surface-tint transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 font-mono text-mono-md text-near-black">
              <span className="w-2.5 h-2.5 rounded-full bg-status-green" />
              <span>Brief logged · Reply within 24 hours</span>
            </div>
            <p className="font-body text-body-lg text-near-black">
              Thanks, <span className="font-semibold">{name}</span>. Your brief for{' '}
              <span className="font-semibold">{selectedService}</span> ({timeline}) is ready to
              send.
            </p>
            <p className="font-body text-body-md text-muted-gray-dark">
              You can also email me directly at{' '}
              <a
                href={`mailto:ankit.naik@devstudio.in?subject=${encodeURIComponent(
                  `Project Inquiry: ${selectedService}`
                )}&body=${encodeURIComponent(
                  `Hi Dibya,\n\nName: ${name}\nEmail: ${email}\nScope: ${selectedService}\nTimeline: ${timeline}\n\n${details}`
                )}`}
                className="text-primary underline underline-offset-4"
              >
                ankit.naik@devstudio.in
              </a>
              .
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center gap-3 rounded-full bg-near-black text-on-dark px-5 py-2.5 font-label text-label-lg cursor-pointer"
              >
                Back to portfolio
              </button>
              <a
                href={`mailto:ankit.naik@devstudio.in?subject=${encodeURIComponent(
                  `Project Inquiry: ${selectedService}`
                )}&body=${encodeURIComponent(
                  `Hi Dibya,\n\nName: ${name}\nScope: ${selectedService}\nTimeline: ${timeline}\n\n${details}`
                )}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-lg"
              >
                Open in email client
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block font-mono text-mono-md text-muted-gray-dark mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Mehta"
                  className="w-full rounded-xl bg-surface-white border border-outline-hairline px-4 py-2.5 font-body text-body-md text-near-black focus:outline-none focus:border-near-black"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block font-mono text-mono-md text-muted-gray-dark mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rohan@company.com"
                  className="w-full rounded-xl bg-surface-white border border-outline-hairline px-4 py-2.5 font-body text-body-md text-near-black focus:outline-none focus:border-near-black"
                />
              </div>
            </div>

            <div>
              <span className="block font-mono text-mono-md text-muted-gray-dark mb-2">
                What do you need help with?
              </span>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => {
                  const active = selectedService === s.title;
                  return (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => setSelectedService(s.title)}
                      className={`font-mono text-mono-md rounded-full px-3.5 py-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-near-black text-on-dark border-near-black'
                          : 'bg-surface-white text-near-black border-outline-hairline hover:bg-surface-tint'
                      }`}
                    >
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block font-mono text-mono-md text-muted-gray-dark mb-2">
                Target launch window
              </span>
              <div className="flex flex-wrap gap-2">
                {['4–5 weeks', '5–7 weeks', '8+ weeks', 'Ongoing care'].map((windowOpt) => {
                  const active = timeline === windowOpt;
                  return (
                    <button
                      key={windowOpt}
                      type="button"
                      onClick={() => setTimeline(windowOpt)}
                      className={`font-mono text-mono-md rounded-full px-3.5 py-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-white text-near-black border-outline-hairline hover:bg-surface-tint'
                      }`}
                    >
                      {windowOpt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-details"
                className="block font-mono text-mono-md text-muted-gray-dark mb-1.5"
              >
                Project brief &amp; links
              </label>
              <textarea
                id="inquiry-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share a quick summary of your goals, current site URL, or references you admire..."
                className="w-full rounded-xl bg-surface-white border border-outline-hairline px-4 py-2.5 font-body text-body-md text-near-black focus:outline-none focus:border-near-black resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-hairline">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 font-mono text-mono-md text-muted-gray-dark hover:text-near-black transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-green" />
                    <span>Copied ankit.naik@devstudio.in</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>ankit.naik@devstudio.in</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-primary hover:bg-vivid-orange-hover text-on-primary pl-5 pr-2 py-2 transition-transform duration-state-change hover:scale-[1.02] cursor-pointer"
              >
                <span className="font-label text-label-lg">Send inquiry</span>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
