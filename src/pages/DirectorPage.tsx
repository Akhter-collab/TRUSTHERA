import { ArrowRight, Quote } from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import { ASSETS } from '../data/pharmaData';
import { NavigateOptions, PageId } from '../types';

interface DirectorPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

export function DirectorPage({ onNavigate }: DirectorPageProps) {
  return (
    <div>
      {/* HERO */}
      <section className="bg-[#F3F8FA] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0E6B74] mb-3">
              Executive Leadership
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2545] leading-tight">
              Director&apos;s Message
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              Shaping a future where quality healthcare is accessible,
              affordable, and transformative.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED EXECUTIVE LETTER CARD */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Executive Portrait Column */}
              <div className="lg:col-span-5 bg-[#F3F8FA] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
                <div className="aspect-[3/4] lg:aspect-auto lg:flex-1 w-full overflow-hidden">
                  <ClinicalImage
                    src={ASSETS.directorPortrait}
                    alt="Director of TRUSTHERA Pharmaceuticals Pvt. Ltd."
                    fallbackTitle="Executive Leadership Portrait"
                    objectPosition="50% 15%"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 bg-[#0B2545] text-white">
                  <p className="text-base font-bold text-white">
                    Md. Shahid
                  </p>
                  <p className="text-xs text-[#1CA39E] font-medium mt-0.5">
                    Director, TRUSTHERA Pharmaceuticals Pvt. Ltd.
                  </p>
                  <p className="text-xs text-slate-300 mt-2">
                    Genome Valley, Hyderabad · Global Life Sciences Leadership
                  </p>
                </div>
              </div>

              {/* Letter Narrative Column */}
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#F3F8FA] text-[#0E6B74] flex items-center justify-center mb-6">
                    <Quote className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <p className="text-xl sm:text-2xl font-bold text-[#0B2545] leading-snug mb-8">
                    &ldquo;Healthcare is a right, not a privilege—and every
                    medicine we formulate carries our institutional pledge of
                    safety and accessibility.&rdquo;
                  </p>

                  <div className="space-y-5 text-[15.5px] leading-[1.75] text-[#475569]">
                    <p>
                      At TRUSTHERA Pharmaceuticals, our journey has always been
                      guided by a simple yet powerful belief: healthcare is a
                      right, not a privilege. From the very beginning, we set
                      out to build more than a pharmaceutical company—we
                      envisioned a trusted partner in global healthcare,
                      committed to improving lives through innovation, quality,
                      and accessibility.
                    </p>
                    <p>
                      Every milestone we achieve is rooted in our values of
                      trust, integrity, and excellence. We take pride in
                      delivering medicines and solutions that meet the highest
                      standards, while also empowering our partners with
                      strategic insights and market expertise.
                    </p>
                    <p>
                      As we look to the future, our mission is clear: to expand
                      our reach, strengthen collaborations, and continue
                      innovating for healthier communities worldwide. Together,
                      with our dedicated team and valued partners, we are
                      shaping a future where healthcare is accessible,
                      affordable, and transformative.
                    </p>
                  </div>
                </div>

                {/* Signature Block */}
                <div className="mt-10 pt-7 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div>
                    <p className="font-serif italic text-2xl text-[#0B2545] tracking-wide">
                      Md. Shahid
                    </p>
                    <p className="text-sm font-bold text-[#0B2545] mt-2">
                      Director, TRUSTHERA Pharmaceuticals Pvt. Ltd.
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Innovation · Quality · Accessibility
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        inquiryType: 'General Inquiry',
                        scrollToSection: 'contact-form',
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#0A535A] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
                  >
                    <span>Connect With Leadership</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
