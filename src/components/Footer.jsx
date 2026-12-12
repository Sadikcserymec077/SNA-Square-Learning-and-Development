import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../data/siteData';

export default function Footer({ onSyllabusClick }) {
  return (
    <footer className="bg-[#0B1F3A] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-base font-extrabold text-white">
              {COMPANY_INFO.brandName}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {COMPANY_INFO.parentCompany}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Practical software engineering training and real-time internships
              connected to our web, CRM, and WFM (BPMSquare) software.
            </p>
          </div>

          {/* Column 2: Quick Links incl. Syllabus */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onSyllabusClick}
                  className="text-slate-200 transition-colors hover:text-white"
                >
                  Syllabus
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Parent Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Parent Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.links.mainWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
                >
                  snasquare.com
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.links.bpmsquare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
                >
                  bpmsquare.com
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
                >
                  LinkedIn
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Bengaluru Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Bengaluru Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{COMPANY_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{COMPANY_INFO.phones.join(' / ')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-slate-400">
          © 2026 SNA Square Software Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
