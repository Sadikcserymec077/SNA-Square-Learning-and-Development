import FadeIn from './FadeIn';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#0B1F3A] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <span className="inline-block rounded-md border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300">
              How It Works
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white lg:text-4xl">
              Four Simple Steps from Application to Certification
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              A clear, transparent path for individual students and college
              cohorts.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <FadeIn key={item.step} delay={idx * 0.09} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.09]">
                <span className="text-xs font-bold tracking-wider text-sky-300">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
