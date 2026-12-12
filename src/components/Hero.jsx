import { useState } from 'react';
import { ArrowRight, CheckCircle2, Download } from 'lucide-react';
import FadeIn from './FadeIn';
import { HERO_HIGHLIGHTS } from '../data/siteData';
import { submitInquiry } from '../services/inquiryService';

const INITIAL_ENQUIRY = {
  role: 'Student',
  fullName: '',
  phone: '',
  email: '',
  collegeName: '',
  honeypot: '',
};

export default function Hero({ onSyllabusClick }) {
  const [form, setForm] = useState(INITIAL_ENQUIRY);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.honeypot) return;

    const nextErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Valid 10-digit Phone / WhatsApp required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Valid email address required.';
    }
    if (!form.collegeName.trim()) {
      nextErrors.collegeName = 'College name is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const payload = {
        source: 'Hero Quick Enquiry',
        role: form.role,
        name: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        college: form.collegeName.trim(),
      };
      await submitInquiry(payload);
      setSubmitted(payload);
      setForm(INITIAL_ENQUIRY);
    } catch {
      setSubmitError(
        'Could not send your enquiry right now. Please try again or reach us on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D63ED] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/15';

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white bg-hero-dot-grid py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-4 py-1.5 text-xs font-semibold text-[#1D63ED]">
                <span className="h-2 w-2 rounded-full bg-[#1D63ED]" />
                Backed by SNA Square Software Solutions • Bengaluru
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight leading-[1.12] text-[#0F172A] sm:text-5xl lg:text-[54px]">
                Practical Software Engineering Training &amp; Real-Time
                Internships
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Work directly alongside our engineering team — building real
                features for the SNA Square website and testing our enterprise
                CRM &amp; Workforce Management (BPMSquare) software instead of
                dummy To-Do apps or clone websites.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {HERO_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D63ED]" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#what-we-do"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D63ED] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(29,99,237,0.25)] transition-all hover:bg-[#1551C9]"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <button
                  type="button"
                  onClick={onSyllabusClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
                >
                  <Download className="h-4 w-4 text-[#1D63ED]" />
                  Download Syllabus
                </button>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Clean White Quick Enquiry Card */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_36px_rgba(11,31,58,0.07)] sm:p-8">
                <h2 className="text-xl font-bold text-[#0F172A]">
                  Quick Enquiry
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Connect with our Bengaluru team for admissions or campus
                  demos.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">
                          Enquiry Submitted
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                          Thank you,{' '}
                          <span className="font-semibold text-[#0F172A]">
                            {submitted.name}
                          </span>{' '}
                          ({submitted.role} • {submitted.college}). Our team
                          will contact you at {submitted.email}.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-3 text-xs font-semibold text-[#1D63ED] hover:underline"
                        >
                          Submit another enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-5 space-y-4"
                  >
                    {/* Segmented Toggle */}
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
                      {['Student', 'College (T&P)'].map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setForm({ ...form, role })}
                          className={`rounded-lg py-2 text-xs font-semibold transition-all sm:text-sm ${
                            form.role === role
                              ? 'bg-white text-[#0F172A] shadow-xs'
                              : 'text-[#475569] hover:text-[#0F172A]'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label
                        htmlFor="hero-full-name"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hero-full-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Your full name"
                        className={inputClass}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="hero-phone"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="hero-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+91 98XXXXXXXX"
                          className={inputClass}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="hero-email"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Email *
                        </label>
                        <input
                          id="hero-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className={inputClass}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-600">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-college"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        College Name *
                      </label>
                      <input
                        id="hero-college"
                        type="text"
                        value={form.collegeName}
                        onChange={(e) =>
                          setForm({ ...form, collegeName: e.target.value })
                        }
                        placeholder="Your college or university"
                        className={inputClass}
                      />
                      {errors.collegeName && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.collegeName}
                        </p>
                      )}
                    </div>

                    <input
                      type="text"
                      name="website"
                      value={form.honeypot}
                      onChange={(e) =>
                        setForm({ ...form, honeypot: e.target.value })
                      }
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {submitError && (
                      <p className="text-xs font-medium text-rose-600">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-[#1D63ED] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1551C9] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
