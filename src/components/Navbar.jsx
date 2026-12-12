import { useEffect, useState } from 'react';
import { ArrowRight, FileText, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';

export default function Navbar({ onSyllabusClick, onApplyClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md'
          : 'border-b border-slate-200/60 bg-white'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-3 focus:outline-none"
          aria-label="SNA Square Learning and Development Home"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white shadow-xs">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="7.5"
                height="7.5"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <rect
                x="13.5"
                y="3"
                width="7.5"
                height="7.5"
                rx="1.5"
                fill="#1D63ED"
              />
              <rect
                x="3"
                y="13.5"
                width="7.5"
                height="7.5"
                rx="1.5"
                fill="#1D63ED"
                fillOpacity="0.35"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M14 17.25h6.5m-3.25-3.25v6.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-['Plus_Jakarta_Sans'] text-base font-extrabold tracking-tight text-[#0B1F3A]">
              SNA Square
            </span>
            <span className="block text-[11px] font-semibold text-slate-500">
              Learning &amp; Development
            </span>
          </div>
        </a>

        {/* Center Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100/70 hover:text-[#0F172A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onSyllabusClick}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
          >
            <FileText className="h-4 w-4 text-[#1D63ED]" />
            Syllabus
          </button>
          <a
            href="#contact"
            onClick={onApplyClick}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-[#1D63ED] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1551C9]"
          >
            Apply / Talk to Us
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#0B1F3A] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="space-y-1 px-4 pt-3 pb-5 sm:px-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {link.label}
            </a>
          ))}
          <div className="grid grid-cols-1 gap-2.5 pt-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSyllabusClick();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A]"
            >
              <FileText className="h-4 w-4 text-[#1D63ED]" />
              Syllabus
            </button>
            <a
              href="#contact"
              onClick={() => {
                setMobileOpen(false);
                if (onApplyClick) onApplyClick();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1D63ED] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Apply / Talk to Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
