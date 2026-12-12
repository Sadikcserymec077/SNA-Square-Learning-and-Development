import { ArrowRight, Code2, Download, Gauge, ShieldCheck } from 'lucide-react';
import FadeIn from './FadeIn';
import { PROGRAM_TRACKS, TECH_STACK_MARQUEE } from '../data/siteData';

const TRACK_ICONS = [Code2, ShieldCheck, Gauge];

export default function WhatWeDo({ onSyllabusClick }) {
  const repeatedStack = [...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE];

  return (
    <section id="what-we-do" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Download Full Syllabus CTA */}
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D63ED]">
                What We Do • 3-Month Program Tracks
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] lg:text-4xl">
                Three Months of Practical Software Engineering
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Structured progression from full-stack web development to QA
                automation and performance engineering.
              </p>
            </div>

            <button
              type="button"
              onClick={onSyllabusClick}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
            >
              <Download className="h-4 w-4 text-[#1D63ED]" />
              Download Full Syllabus
            </button>
          </div>
        </FadeIn>

        {/* 3 Equal-Height Track Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {PROGRAM_TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[idx] || Code2;
            return (
              <FadeIn key={track.id} delay={idx * 0.09} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_4px_20px_rgba(11,31,58,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D63ED]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D63ED]">
                        {track.month}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#0F172A]">
                      {track.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {track.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-md bg-[#F8FAFC] border border-slate-200/80 px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {track.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={onSyllabusClick}
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
                    >
                      View Syllabus
                    </button>
                    <a
                      href="#contact"
                      className="group inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1D63ED] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1551C9]"
                    >
                      Apply Now
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Pure CSS Infinite Tech-Stack Marquee */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            Technologies Covered Across the Program
          </p>
          <div className="marquee-wrapper py-2">
            <div className="marquee-track gap-3">
              {repeatedStack.map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="mx-1.5 inline-flex shrink-0 items-center rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-[#0F172A]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
