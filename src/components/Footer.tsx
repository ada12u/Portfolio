import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight, ShieldCheck, Heart } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES } from '../data/companyData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f5f5f7] dark:bg-[#111112] text-neutral-600 dark:text-neutral-400 border-t border-black/[0.06] dark:border-white/[0.08]">
      {/* Top Banner / Pre-footer */}
      <div className="border-b border-black/[0.05] dark:border-white/[0.06] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-semibold text-neutral-950 dark:text-white tracking-tight">
              Ready to upgrade your organization's technology?
            </h3>
            <p className="mt-1.5 text-neutral-500 dark:text-neutral-400 text-sm max-w-xl font-normal">
              From bespoke software and web portals to enterprise Wi-Fi and on-premise server deployment, TechSpaceNG delivers.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium px-6 py-2.5 rounded-full text-xs transition-all shadow-none"
          >
            <span>Request a Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Company Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="TechSpaceNG Logo"
                className="w-8 h-8 object-contain rounded-md"
              />
              <span className="text-xl font-semibold text-neutral-950 dark:text-white tracking-tight">
                TechSpace<span className="text-amber-500 font-bold">NG</span>
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-sm font-normal">
              Full-service technology company providing reliable software development, web engineering, networking, server administration, cybersecurity, and IT support across Nigeria.
            </p>
            <div className="pt-1 flex flex-col space-y-2 text-xs text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Nigeria (Serving organizations & businesses nationwide)</span>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-2.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>{COMPANY_INFO.phoneFormatted} (Call / WhatsApp)</span>
              </a>
            </div>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {CORE_SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href={`/services#${s.id}`}
                    onClick={(e) => handleLink(e, `/services`)}
                    className="hover:text-neutral-950 dark:hover:text-white transition-colors block py-0.5"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  About Us & Leadership
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  All Services
                </a>
              </li>
              <li>
                <a href="/portfolio" onClick={(e) => handleLink(e, '/portfolio')} className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  Portfolio & Deployments
                </a>
              </li>
              <li>
                <a href="/resources" onClick={(e) => handleLink(e, '/resources')} className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  Research & Tech Resources
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Verified Proof & Social */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white mb-4">
              Verification & Research
            </h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4 font-normal">
              Technical research on algorithm efficiency and machine learning for predictive IIoT systems published on ResearchGate.
            </p>
            <div className="space-y-2 text-xs">
              <a
                href="https://www.researchgate.net/profile/Augustine-Okewu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-900 dark:text-white hover:opacity-75 transition-opacity font-medium"
              >
                <span>ResearchGate Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div className="flex gap-2.5 pt-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1] dark:hover:bg-white/[0.15] flex items-center justify-center text-neutral-700 dark:text-neutral-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/[0.1] dark:hover:bg-white/[0.15] flex items-center justify-center text-neutral-700 dark:text-neutral-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 dark:text-neutral-500 gap-4">
          <p>&copy; {currentYear} TechSpaceNG. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Official Domain: <a href="https://techspacen.com.ng" className="text-neutral-500 hover:underline">techspacen.com.ng</a></span>
            <span>Security & Availability Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
