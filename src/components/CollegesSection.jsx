import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import FadeIn from './FadeIn';
import { COLLEGE_SUPPORT_POINTS } from '../data/siteData';

export default function CollegesSection({ onRequestCampusDemo }) {
  return (
    <section id="colleges" className="bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-3xl border border-blue-200/80 bg-[#EFF6FF] p-8 shadow-[0_4px_20px_rgba(11,31,58,0.05)] sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#1D63ED] shadow-xs">
                  <Building2 className="h-4 w-4" />
                  For Engineering Colleges &amp; T&amp;P Cells
                </div>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] lg:text-4xl">
                  Partner With Us for Your College Batches
                </h2>

                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  Partner with SNA Square Software Solutions to provide your
                  B.E./B.Tech, MCA, and BCA students with structured, remote,
                  real-project internships.
                </p>

                <ul className="mt-6 space-y-3">
                  {COLLEGE_SUPPORT_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63ED]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_rgba(11,31,58,0.06)] sm:p-8 lg:col-span-5">
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Book a Free 2-Hour Hands-On Campus Demo
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Our Bengaluru engineering team delivers a live 2-hour
                  hands-on session for your students covering modern web
                  development, Playwright QA, and performance testing.
                </p>
                <div className="mt-6">
                  <a
                    href="#contact"
                    onClick={onRequestCampusDemo}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D63ED] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1551C9]"
                  >
                    Request Campus Demo
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
