import { ArrowRight, FlaskConical, Microscope, ShieldCheck } from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import { ASSETS, CORE_VALUES } from '../data/pharmaData';
import { NavigateOptions, PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const STORY_PHOTOS = [
  {
    src: ASSETS.labFormulation,
    title: 'Formulation & Analytical R&D',
    caption:
      'Genome Valley R&D wing dedicated to modified-release drug delivery and bioequivalence.',
  },
  {
    src: ASSETS.gmpFacility,
    title: 'WHO-GMP Cleanroom Production',
    caption:
      'Automated oral solid compression, blister sealing, and aseptic injectable suites.',
  },
  {
    src: ASSETS.qcTesting,
    title: 'Clinical Stability & QC Verification',
    caption:
      'Multi-stage assay, dissolution, and ICH Zone IVb stability verification before batch release.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* 1. HERO */}
      <section className="bg-[#F3F8FA] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0E6B74] mb-3">
              About TRUSTHERA Pharmaceuticals Pvt. Ltd.
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2545] leading-tight">
              About TRUSTHERA
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              Dedicated to bridging the gap between advanced pharmaceutical
              science and everyday patient accessibility through ethical
              manufacturing, clinical rigor, and dependable global partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY + 3-CARD CLINICAL PHOTO SHOWCASE */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#0E6B74] mb-2">
                Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Founded on Clinical Rigor and Equitable Access to Care
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[15px] leading-relaxed text-[#475569]">
              <p>
                TRUSTHERA Pharmaceuticals Pvt. Ltd. was established in
                Hyderabad&apos;s Genome Valley with a clear conviction: patients
                in every region deserve medicines formulated and tested to the
                same exacting pharmacopoeial standards, without prohibitive cost
                barriers.
              </p>
              <p>
                What began as a specialized formulation development unit has
                evolved into a vertically disciplined pharmaceutical enterprise
                spanning cardiovascular, metabolic, anti-infective,
                gastroenterology, and primary care portfolios. Today, our
                WHO-GMP compliant production suites and regulatory dossier teams
                support hospital networks, domestic generics distribution, and
                international out-licensing partners across 28+ countries.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORY_PHOTOS.map((photo) => (
              <figure
                key={photo.title}
                className="bg-[#F3F8FA] rounded-2xl border border-[#E2E8F0] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                  <ClinicalImage
                    src={photo.src}
                    alt={photo.title}
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5 flex-1">
                  <h3 className="text-base font-bold text-[#0B2545]">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR CORE VALUES (7-CARD RESPONSIVE GRID) */}
      <section className="bg-[#F3F8FA] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0E6B74] mb-2">
              Our Core Values
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
              Seven Principles That Govern Every Formulation and Partnership
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className={`bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col justify-between ${
                  idx === 6 ? 'sm:col-span-2 lg:col-span-2 bg-[#0B2545]! text-white! border-[#0B2545]!' : ''
                }`}
              >
                <div>
                  <span
                    className={`tabular-nums-mono text-xs font-semibold ${
                      idx === 6 ? 'text-[#1CA39E]' : 'text-[#0E6B74]'
                    }`}
                  >
                    {value.number}
                  </span>
                  <h3
                    className={`mt-2.5 text-lg font-bold ${
                      idx === 6 ? 'text-white' : 'text-[#0B2545]'
                    }`}
                  >
                    {value.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      idx === 6 ? 'text-slate-300 max-w-xl' : 'text-[#475569]'
                    }`}
                  >
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEET OUR FOUNDER */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[340px] lg:min-h-[440px] bg-white">
              <ClinicalImage
                src={ASSETS.directorPortrait}
                alt="Md. Shahid, Founder and Director of TRUSTHERA Pharmaceuticals"
                fallbackTitle="Founder & Director"
                objectPosition="50% 18%"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0E6B74] mb-2">
                Meet Our Founder
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Md. Shahid
              </h2>
              <p className="text-sm font-medium text-[#475569] mt-1">
                Founder &amp; Director · Global Pharmaceutical &amp; Healthcare
                Leadership
              </p>

              <p className="mt-6 text-[15px] leading-relaxed text-[#475569]">
                Driven by deep operational expertise across pharmaceutical
                quality systems and international healthcare markets, Md. Shahid
                founded TRUSTHERA Pharmaceuticals to prove that ethical,
                science-first pharmaceutical enterprises can deliver
                world-class bioequivalent medicines while maintaining radical
                transparency with clinicians, regulators, and commercial
                partners.
              </p>

              <blockquote className="mt-6 pt-5 border-t border-[#E2E8F0] text-base font-medium text-[#0B2545] leading-relaxed">
                &ldquo;A tablet or sterile vial carries an unspoken promise to
                the patient taking it. Our job is to honor that promise through
                disciplined science, honest data, and unwavering quality
                oversight.&rdquo;
              </blockquote>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('director')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#0A535A] transition-colors cursor-pointer"
                >
                  <span>Read Full Director&apos;s Message</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESEARCH & DEVELOPMENT SPOTLIGHT (TEAL BANNER) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#0E6B74] via-[#0C5A64] to-[#0B2545] text-white p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-[#1CA39E] mb-2">
                  Research &amp; Development Spotlight
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Translating Formulation Science into Reliable Clinical
                  Outcomes
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-teal-50/90 max-w-2xl">
                  Our Genome Valley R&amp;D center integrates Quality-by-Design
                  (QbD) formulation labs with GLP-aligned analytical
                  instrumentation—accelerating complex generic and novel drug
                  delivery pipelines from bench prototype to commercial scale.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <FlaskConical
                      className="w-5 h-5 text-[#1CA39E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        Analytical Method Development
                      </p>
                      <p className="text-xs text-teal-100/80 mt-0.5">
                        ICH Q2(R1) validated HPLC/UPLC assay &amp; impurity
                        profiling
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Microscope
                      className="w-5 h-5 text-[#1CA39E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        Bioequivalence Focus
                      </p>
                      <p className="text-xs text-teal-100/80 mt-0.5">
                        Multimedia dissolution matching (f1/f2) &amp; CRO BE
                        management
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-[#1CA39E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        ICH Stability Testing
                      </p>
                      <p className="text-xs text-teal-100/80 mt-0.5">
                        Accelerated &amp; long-term Zone IVa / IVb tropical
                        chambers
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FlaskConical
                      className="w-5 h-5 text-[#1CA39E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        Novel Drug Delivery Systems
                      </p>
                      <p className="text-xs text-teal-100/80 mt-0.5">
                        Bilayer sustained-release tablets &amp; enteric MUPS
                        pellets
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('quality')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0B2545] text-sm font-semibold hover:bg-[#F3F8FA] transition-colors cursor-pointer"
                >
                  <span>Inspect Quality &amp; Regulatory Standards</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>Explore Our Formulations</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
