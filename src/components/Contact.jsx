import { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import FadeIn from './FadeIn';
import { COMPANY_INFO } from '../data/siteData';
import { submitInquiry } from '../services/inquiryService';

const INITIAL_STUDENT = {
  fullName: '',
  email: '',
  phone: '',
  college: '',
  branchYear: '',
  message: '',
  honeypot: '',
};

const INITIAL_COLLEGE = {
  coordinatorName: '',
  designation: '',
  collegeName: '',
  email: '',
  phone: '',
  studentCount: '',
  message: '',
  honeypot: '',
};

export default function Contact({ forcedTab }) {
  const [tab, setTab] = useState('student');
  const [studentForm, setStudentForm] = useState(INITIAL_STUDENT);
  const [collegeForm, setCollegeForm] = useState(INITIAL_COLLEGE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (forcedTab === 'college' || forcedTab === 'student') {
      setTab(forcedTab);
      setErrors({});
      setSubmitError('');
      setSubmitted(null);
    }
  }, [forcedTab]);

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const validatePhone = (v) => v.replace(/\D/g, '').length >= 10;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      (tab === 'student' && studentForm.honeypot) ||
      (tab === 'college' && collegeForm.honeypot)
    ) {
      return;
    }

    const nextErrors = {};

    if (tab === 'student') {
      if (!studentForm.fullName.trim()) nextErrors.fullName = 'Required';
      if (!validateEmail(studentForm.email)) nextErrors.email = 'Valid email required';
      if (!validatePhone(studentForm.phone)) nextErrors.phone = '10-digit phone required';
      if (!studentForm.college.trim()) nextErrors.college = 'Required';

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }

      setErrors({});
      setSubmitError('');
      setIsSubmitting(true);

      try {
        await submitInquiry({
          source: 'Contact Form',
          role: 'Student',
          name: studentForm.fullName.trim(),
          email: studentForm.email.trim(),
          phone: studentForm.phone.trim(),
          college: studentForm.college.trim(),
          branchYear: studentForm.branchYear.trim(),
          message: studentForm.message.trim(),
        });
        setSubmitted({
          type: 'Student Inquiry',
          name: studentForm.fullName.trim(),
          org: studentForm.college.trim(),
          email: studentForm.email.trim(),
        });
        setStudentForm(INITIAL_STUDENT);
      } catch {
        setSubmitError(
          'Unable to send your inquiry right now. Please try again or message us on WhatsApp.'
        );
      } finally {
        setIsSubmitting(false);
      }
    } else {
      if (!collegeForm.coordinatorName.trim()) nextErrors.coordinatorName = 'Required';
      if (!collegeForm.collegeName.trim()) nextErrors.collegeName = 'Required';
      if (!validateEmail(collegeForm.email)) nextErrors.email = 'Valid email required';
      if (!validatePhone(collegeForm.phone)) nextErrors.phone = '10-digit phone required';

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }

      setErrors({});
      setSubmitError('');
      setIsSubmitting(true);

      try {
        await submitInquiry({
          source: 'Contact Form',
          role: 'College (T&P)',
          name: collegeForm.coordinatorName.trim(),
          designation: collegeForm.designation.trim(),
          college: collegeForm.collegeName.trim(),
          email: collegeForm.email.trim(),
          phone: collegeForm.phone.trim(),
          studentCount: collegeForm.studentCount.trim(),
          message: collegeForm.message.trim(),
        });
        setSubmitted({
          type: 'College / T&P Partnership',
          name: collegeForm.coordinatorName.trim(),
          org: collegeForm.collegeName.trim(),
          email: collegeForm.email.trim(),
        });
        setCollegeForm(INITIAL_COLLEGE);
      } catch {
        setSubmitError(
          'Unable to send your inquiry right now. Please try again or message us on WhatsApp.'
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D63ED] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/15';

  return (
    <section id="contact" className="bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D63ED]">
              Contact Us
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] lg:text-4xl">
              Apply or Partner With Our Bengaluru Team
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Reach out for individual internship applications or to schedule a
              free 2-hour hands-on demo session at your college.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <FadeIn>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_4px_20px_rgba(11,31,58,0.05)] sm:p-8">
                <h3 className="text-lg font-bold text-[#0F172A]">
                  {COMPANY_INFO.brandName}
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  {COMPANY_INFO.parentCompany}
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D63ED]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase text-slate-500">
                        Location
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {COMPANY_INFO.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D63ED]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase text-slate-500">
                        Phone
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {COMPANY_INFO.phones.join(' / ')}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D63ED]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase text-slate-500">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="font-semibold text-[#1D63ED] hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 border-t border-slate-200 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Official Links
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={COMPANY_INFO.links.mainWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
                    >
                      snasquare.com
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={COMPANY_INFO.links.bpmsquare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
                    >
                      bpmsquare.com
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={COMPANY_INFO.links.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D63ED] hover:text-[#1D63ED]"
                    >
                      LinkedIn ({COMPANY_INFO.brandName})
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_4px_20px_rgba(11,31,58,0.05)] sm:p-8">
                {/* Toggle */}
                <div className="grid grid-cols-1 gap-2 rounded-xl bg-slate-100 p-1.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('student');
                      setErrors({});
                      setSubmitted(null);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                      tab === 'student'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <GraduationCap className="h-4 w-4 text-[#1D63ED]" />
                    Student Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab('college');
                      setErrors({});
                      setSubmitted(null);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                      tab === 'college'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <Building2 className="h-4 w-4 text-[#1D63ED]" />
                    College / T&amp;P Partnership
                  </button>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          {submitted.type}
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-[#0F172A]">
                          Thank you, {submitted.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#475569]">
                          Your inquiry for{' '}
                          <span className="font-semibold text-[#0F172A]">
                            {submitted.org}
                          </span>{' '}
                          has been received. We will contact you at{' '}
                          {submitted.email}.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1D63ED]"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    {tab === 'student' ? (
                      <>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-s-name"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Full Name *
                            </label>
                            <input
                              id="contact-s-name"
                              type="text"
                              value={studentForm.fullName}
                              onChange={(e) =>
                                setStudentForm({
                                  ...studentForm,
                                  fullName: e.target.value,
                                })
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

                          <div>
                            <label
                              htmlFor="contact-s-phone"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Phone / WhatsApp *
                            </label>
                            <input
                              id="contact-s-phone"
                              type="tel"
                              value={studentForm.phone}
                              onChange={(e) =>
                                setStudentForm({
                                  ...studentForm,
                                  phone: e.target.value,
                                })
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
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-s-email"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Email Address *
                            </label>
                            <input
                              id="contact-s-email"
                              type="email"
                              value={studentForm.email}
                              onChange={(e) =>
                                setStudentForm({
                                  ...studentForm,
                                  email: e.target.value,
                                })
                              }
                              placeholder="you@college.edu.in"
                              className={inputClass}
                            />
                            {errors.email && (
                              <p className="mt-1 text-xs text-rose-600">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-s-college"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              College Name *
                            </label>
                            <input
                              id="contact-s-college"
                              type="text"
                              value={studentForm.college}
                              onChange={(e) =>
                                setStudentForm({
                                  ...studentForm,
                                  college: e.target.value,
                                })
                              }
                              placeholder="Your college or university"
                              className={inputClass}
                            />
                            {errors.college && (
                              <p className="mt-1 text-xs text-rose-600">
                                {errors.college}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-s-branch"
                            className="block text-xs font-semibold text-[#0F172A]"
                          >
                            Branch &amp; Year (Optional)
                          </label>
                          <input
                            id="contact-s-branch"
                            type="text"
                            value={studentForm.branchYear}
                            onChange={(e) =>
                              setStudentForm({
                                ...studentForm,
                                branchYear: e.target.value,
                              })
                            }
                            placeholder="e.g. B.E. CSE, 6th Semester"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-s-msg"
                            className="block text-xs font-semibold text-[#0F172A]"
                          >
                            Message (Optional)
                          </label>
                          <textarea
                            id="contact-s-msg"
                            rows={3}
                            value={studentForm.message}
                            onChange={(e) =>
                              setStudentForm({
                                ...studentForm,
                                message: e.target.value,
                              })
                            }
                            placeholder="Share your questions or preferred batch..."
                            className={inputClass}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-c-name"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Coordinator Name *
                            </label>
                            <input
                              id="contact-c-name"
                              type="text"
                              value={collegeForm.coordinatorName}
                              onChange={(e) =>
                                setCollegeForm({
                                  ...collegeForm,
                                  coordinatorName: e.target.value,
                                })
                              }
                              placeholder="Full name"
                              className={inputClass}
                            />
                            {errors.coordinatorName && (
                              <p className="mt-1 text-xs text-rose-600">
                                {errors.coordinatorName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-c-desig"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Designation
                            </label>
                            <input
                              id="contact-c-desig"
                              type="text"
                              value={collegeForm.designation}
                              onChange={(e) =>
                                setCollegeForm({
                                  ...collegeForm,
                                  designation: e.target.value,
                                })
                              }
                              placeholder="T&P Officer / HOD / Faculty"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-c-college"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              College / Institution Name *
                            </label>
                            <input
                              id="contact-c-college"
                              type="text"
                              value={collegeForm.collegeName}
                              onChange={(e) =>
                                setCollegeForm({
                                  ...collegeForm,
                                  collegeName: e.target.value,
                                })
                              }
                              placeholder="Institution name"
                              className={inputClass}
                            />
                            {errors.collegeName && (
                              <p className="mt-1 text-xs text-rose-600">
                                {errors.collegeName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-c-count"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Approx. Student Count
                            </label>
                            <input
                              id="contact-c-count"
                              type="text"
                              value={collegeForm.studentCount}
                              onChange={(e) =>
                                setCollegeForm({
                                  ...collegeForm,
                                  studentCount: e.target.value,
                                })
                              }
                              placeholder="e.g. 60 students"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-c-email"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Institutional Email *
                            </label>
                            <input
                              id="contact-c-email"
                              type="email"
                              value={collegeForm.email}
                              onChange={(e) =>
                                setCollegeForm({
                                  ...collegeForm,
                                  email: e.target.value,
                                })
                              }
                              placeholder="placement@college.edu.in"
                              className={inputClass}
                            />
                            {errors.email && (
                              <p className="mt-1 text-xs text-rose-600">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-c-phone"
                              className="block text-xs font-semibold text-[#0F172A]"
                            >
                              Phone Number *
                            </label>
                            <input
                              id="contact-c-phone"
                              type="tel"
                              value={collegeForm.phone}
                              onChange={(e) =>
                                setCollegeForm({
                                  ...collegeForm,
                                  phone: e.target.value,
                                })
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
                        </div>

                        <div>
                          <label
                            htmlFor="contact-c-msg"
                            className="block text-xs font-semibold text-[#0F172A]"
                          >
                            Demo / Partnership Notes
                          </label>
                          <textarea
                            id="contact-c-msg"
                            rows={3}
                            value={collegeForm.message}
                            onChange={(e) =>
                              setCollegeForm({
                                ...collegeForm,
                                message: e.target.value,
                              })
                            }
                            placeholder="Preferred dates for the free 2-hour campus demo or batch inquiry..."
                            className={inputClass}
                          />
                        </div>
                      </>
                    )}

                    <input
                      type="text"
                      name="company_website"
                      value={
                        tab === 'student'
                          ? studentForm.honeypot
                          : collegeForm.honeypot
                      }
                      onChange={(e) =>
                        tab === 'student'
                          ? setStudentForm({
                              ...studentForm,
                              honeypot: e.target.value,
                            })
                          : setCollegeForm({
                              ...collegeForm,
                              honeypot: e.target.value,
                            })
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
                      className="w-full rounded-xl bg-[#1D63ED] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1551C9] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting
                        ? 'Submitting...'
                        : tab === 'student'
                        ? 'Submit Student Inquiry'
                        : 'Submit College Inquiry'}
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
