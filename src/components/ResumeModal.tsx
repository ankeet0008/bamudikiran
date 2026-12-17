import React, { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { RESUME_ENTRIES, TOOLS } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadCv = () => {
    const cvContent = [
      'DIBYA NAIK — WEB DEVELOPER & DESIGNER',
      'B.Tech CSE (AI & ML) Student · Co-Lead of Cybersecurity Club',
      'Email: ankit.naik@devstudio.in',
      'Portfolio: 45+ websites shipped worldwide across 7 platforms',
      '',
      'EXPERIENCE & EDUCATION',
      ...RESUME_ENTRIES.map(
        (entry) =>
          `• ${entry.role} — ${entry.organization} (${entry.period}) [${entry.tags.join(', ')}]`
      ),
      '',
      'PLATFORMS & TOOLS',
      ...TOOLS.map((tool) => `• ${tool.name}: ${tool.count} shipped builds`),
      '',
      'CORE CAPABILITIES',
      '• Web Design · Development (Astro, Next.js, WordPress, Wix Studio) · UI/UX Systems · Shopify E-commerce · Security Hardening',
    ].join('\n');

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Dibya_Naik_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-near-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-2xl rounded-2xl bg-warm-off-white border border-outline-hairline p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline-hairline">
          <div>
            <span className="font-mono text-mono-md text-vivid-orange block mb-1">
              Curriculum Vitae
            </span>
            <h2 id="resume-modal-title" className="font-headline text-headline-md text-near-black">
              Dibya Naik
            </h2>
            <p className="font-mono text-mono-md text-muted-gray-dark mt-1">
              Web Developer &amp; Designer · B.Tech CSE (AI &amp; ML) · Co-Lead, Cybersecurity Club
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-white border border-outline-hairline text-near-black hover:bg-surface-tint transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-5 divide-y divide-outline-hairline">
          {RESUME_ENTRIES.map((entry) => (
            <div
              key={`${entry.role}-${entry.organization}`}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="font-title text-body-lg font-medium text-near-black">{entry.role}</p>
                <p className="font-body text-body-sm text-muted-gray-dark">
                  {entry.organization} · {entry.tags.join(' / ')}
                </p>
              </div>
              <span className="font-mono text-mono-md text-muted-gray-dark tabular-nums">
                {entry.period}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-outline-hairline flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-mono-md text-muted-gray-dark">
            45+ websites shipped worldwide · 7 platforms
          </span>
          <button
            type="button"
            onClick={handleDownloadCv}
            className="inline-flex items-center gap-3 rounded-full bg-primary hover:bg-vivid-orange-hover text-on-primary pl-5 pr-2 py-2 transition-transform duration-state-change hover:scale-[1.02] cursor-pointer"
          >
            <span className="font-label text-label-lg">Download CV file</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-white text-near-black">
              <Download className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
