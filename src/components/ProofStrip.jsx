import FadeIn from './FadeIn';
import { PROOF_STRIP_ITEMS } from '../data/siteData';

export default function ProofStrip() {
  return (
    <section className="bg-[#0B1F3A] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {PROOF_STRIP_ITEMS.map((item, idx) => (
            <FadeIn
              key={item.title}
              delay={idx * 0.08}
              y={12}
              className={`${idx > 0 ? 'lg:pl-8' : ''} ${
                idx < PROOF_STRIP_ITEMS.length - 1 ? 'lg:pr-8' : ''
              }`}
            >
              <p className="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-slate-300">
                {item.subtitle}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
