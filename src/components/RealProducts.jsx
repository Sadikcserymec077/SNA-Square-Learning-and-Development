import { Globe, Layers, Users, Wrench } from 'lucide-react';
import FadeIn from './FadeIn';
import { PRODUCT_ECOSYSTEM_PILLARS } from '../data/siteData';

const PILLAR_ICONS = [Globe, Layers, Wrench, Users];

export default function RealProducts() {
  return (
    <section className="bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D63ED]">
              Product Ecosystem
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] lg:text-4xl">
              Connected to Real Products
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Every track connects directly to the live software engineering, QA,
              and performance standards used across SNA Square&apos;s products.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_ECOSYSTEM_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Globe;
            return (
              <FadeIn key={pillar.id} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_20px_rgba(11,31,58,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D63ED]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
