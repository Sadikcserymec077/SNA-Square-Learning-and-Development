import { Quote } from 'lucide-react';
import FadeIn from './FadeIn';
import { LEADERSHIP_MESSAGE } from '../data/siteData';

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Credible Company Story */}
          <div className="lg:col-span-6">
            <FadeIn>
              <span className="inline-block rounded-md bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D63ED]">
                About Us
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] lg:text-4xl">
                Training Inside a 15-Year Enterprise Software Company
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                SNA Square Learning &amp; Development is the training and
                internship division of{' '}
                <strong className="font-semibold text-[#0F172A]">
                  SNA Square Software Solutions
                </strong>{' '}
                in Bengaluru—with over 15 years of experience building
                enterprise CRM and Workforce Management (BPMSquare) products
                for organizations across India and the GCC.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Instead of limiting students to dummy To-Do apps or clone
                websites, our interns work on real software tasks connected
                directly to our website and CRM/WFM engineering—building
                practical skills ready for industry teams.
              </p>
            </FadeIn>
          </div>

          {/* Right: Message from SNA Square Leadership */}
          <div className="lg:col-span-6">
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-[#0B1F3A] bg-[#F8FAFC] p-7 shadow-[0_4px_20px_rgba(11,31,58,0.05)] sm:p-9">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
                  <Quote className="h-4 w-4" />
                  Message from SNA Square Leadership
                </div>
                <blockquote className="mt-4 text-base leading-relaxed font-medium text-[#0F172A] sm:text-lg">
                  &ldquo;{LEADERSHIP_MESSAGE.quote}&rdquo;
                </blockquote>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {LEADERSHIP_MESSAGE.name}
                  </p>
                  <p className="text-xs text-[#475569]">
                    {LEADERSHIP_MESSAGE.title}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
