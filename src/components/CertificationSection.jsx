import FadeIn from './FadeIn';

export default function CertificationSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference Layout */}
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1D63ED] lg:text-4xl">
              SNA Square Internship Certification
            </h2>
            <p className="mt-3 text-base font-medium text-[#0B1F3A] sm:text-lg">
              Industry-Backed Internship Certificates for a Stronger Career
              Foundation
            </p>
          </div>
        </FadeIn>

        {/* Split Content + Certificate Image */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Certification Benefits */}
          <div className="lg:col-span-6">
            <FadeIn>
              <h3 className="text-2xl font-bold tracking-tight text-[#1D63ED] sm:text-3xl">
                Certification Benefits
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                At SNA Square Learning &amp; Development, our internship
                certifications go beyond course attendance — they validate your
                practical skills, engineering discipline, and real project work.
                Issued directly by SNA Square Software Solutions in Bengaluru,
                these certificates demonstrate hands-on experience across web
                development, QA automation, and performance testing on real CRM
                &amp; WFM (BPMSquare) workflows to help students stand out in
                technical interviews.
              </p>
            </FadeIn>
          </div>

          {/* Right: SNA Square Certificate Image */}
          <div className="lg:col-span-6">
            <FadeIn delay={0.1}>
              <div className="mx-auto max-w-lg">
                <img
                  src="/sna-square-certificate.webp"
                  alt="SNA Square Learning & Development Internship and Project Completion Certificate"
                  className="w-full rounded-xl border border-slate-200 bg-white shadow-[0_14px_40px_rgba(11,31,58,0.12)]"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
