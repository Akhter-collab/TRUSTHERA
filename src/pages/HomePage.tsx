import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Globe2,
  HeartPulse,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import {
  ASSETS,
  HOME_FAQS,
  HOME_THERAPEUTIC_DIVISIONS,
} from '../data/pharmaData';
import { NavigateOptions, PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const DIVISION_ICONS = {
  'general-care': Stethoscope,
  'cardio-metabolic': HeartPulse,
  'anti-infectives': Activity,
  'nutra-specialty': FlaskConical,
};

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(HOME_FAQS[0].id);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center self-start px-3.5 py-1.5 rounded-full bg-[#F3F8FA] border border-[#0E6B74]/20 text-xs font-semibold text-[#0E6B74] mb-6">
                Innovation. Quality. Accessibility.
              </div>

              <h1 className="text-[clamp(2.2rem,3.8vw,3.4rem)] font-bold leading-[1.12] text-[#0B2545]">
                Dive into the World of Pharmaceuticals with Our Expert Insights.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#475569] max-w-xl">
                Delivering high-efficacy formulations, WHO-GMP compliant
                manufacturing, and strategic global pharmaceutical partnerships.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('products', { productCategory: 'All' })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'International Export / Licensing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-[#0B2545]/25 text-[#0B2545] hover:bg-[#F3F8FA] hover:border-[#0E6B74] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Request a Quote / Partner</span>
                </button>
              </div>
            </div>

            {/* Right Biotech Visual + Clean Trust Badges */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F3F8FA]">
                <ClinicalImage
                  src={ASSETS.heroMolecular}
                  alt="Translucent clinical teal DNA double helix and crystalline molecular structure in a sunlit pharmaceutical research environment"
                  fallbackTitle="Molecular Science & Formulation R&D"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Subtle Floating Trust Markers Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0]">
                  <ShieldCheck
                    className="w-4 h-4 text-[#0E6B74] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-[#0B2545] whitespace-nowrap">
                    WHO-GMP Compliant
                  </span>
                </div>
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0]">
                  <Globe2
                    className="w-4 h-4 text-[#0E6B74] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-[#0B2545] whitespace-nowrap">
                    Global Export Network
                  </span>
                </div>
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0]">
                  <FlaskConical
                    className="w-4 h-4 text-[#0E6B74] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-[#0B2545] whitespace-nowrap">
                    Dedicated R&amp;D
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Quantitative Institutional Strip */}
          <div className="mt-12 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="tabular-nums-mono text-2xl sm:text-3xl font-bold text-[#0B2545]">
                100+
              </p>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                Finished Dosage Formulations
              </p>
            </div>
            <div>
              <p className="tabular-nums-mono text-2xl sm:text-3xl font-bold text-[#0B2545]">
                28+
              </p>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                Active International Export Markets
              </p>
            </div>
            <div>
              <p className="tabular-nums-mono text-2xl sm:text-3xl font-bold text-[#0B2545]">
                ICH IVb
              </p>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                CTD / ACTD Stability &amp; Dossier Ready
              </p>
            </div>
            <div>
              <p className="tabular-nums-mono text-2xl sm:text-3xl font-bold text-[#0B2545]">
                99.8%
              </p>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                On-Time Batch Release Consistency
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THERAPEUTIC AREAS & FEATURED PRODUCTS PREVIEW */}
      <section className="bg-[#F3F8FA] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0E6B74] mb-2">
                Therapeutic Portfolio
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
                Precision Formulations Across Core Clinical Disciplines
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products', { productCategory: 'All' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6B74] hover:text-[#0B2545] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              <span>View Complete Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_THERAPEUTIC_DIVISIONS.map((division) => {
              const Icon =
                DIVISION_ICONS[division.id as keyof typeof DIVISION_ICONS] ||
                Sparkles;
              return (
                <div
                  key={division.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#0E6B74]/40"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#F3F8FA] text-[#0E6B74] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-[#475569] mb-1.5">
                      <span className="font-semibold text-[#0E6B74]">
                        {division.countLabel}
                      </span>{' '}
                      <span aria-hidden="true">·</span> {division.keyFormats}
                    </p>
                    <h3 className="text-lg font-bold text-[#0B2545]">
                      {division.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {division.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('products', {
                        productCategory: division.targetCategory,
                      })
                    }
                    className="mt-6 pt-4 border-t border-[#E2E8F0] inline-flex items-center justify-between w-full text-sm font-semibold text-[#0E6B74] hover:text-[#0B2545] transition-colors cursor-pointer group"
                  >
                    <span>View Portfolio</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR BUSINESS MODEL (2 FEATURED CARDS) */}
      <section
        id="business-model"
        className="bg-white py-16 lg:py-24 border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0E6B74] mb-2">
              Our Business Model
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
              Flexible Commercial Pathways for Global Healthcare Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Clean White Card — Out-Licensing */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 lg:p-10 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#F3F8FA] text-[#0E6B74] flex items-center justify-center">
                    <Globe2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="tabular-nums-mono text-xs font-semibold text-[#475569]">
                    01 / Commercial Licensing
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#0B2545]">
                  Out-Licensing
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
                  With extensive manufacturing expertise and strong regulatory
                  capabilities, we offer flexible out-licensing and strategic
                  partnership solutions for high-demand pharmaceutical
                  formulations across domestic and international markets.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#0F172A]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0E6B74] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Ready-to-file CTD &amp; ACTD dossiers for rapid market
                      authorization
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0E6B74] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Exclusive &amp; semi-exclusive regional territory licensing
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0E6B74] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Dedicated tech-transfer and lifecycle pharmacovigilance
                      support
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'International Export / Licensing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6B74] hover:text-[#0B2545] transition-colors cursor-pointer"
                >
                  <span>Explore Out-Licensing Opportunities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Card 2: Deep Teal Gradient Card — CDMO & Co-Development */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0E6B74] via-[#0C5A64] to-[#0B2545] text-white p-8 lg:p-10 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center">
                    <Layers className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="tabular-nums-mono text-xs font-medium text-teal-100/90">
                    02 / End-to-End Manufacturing
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white">
                  CDMO &amp; Co-Development
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-teal-50/90">
                  From early-stage formulation development to commercial-scale
                  manufacturing, our state-of-the-art facilities and end-to-end
                  regulatory dossier support ensure seamless, compliant product
                  delivery.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-teal-50">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1CA39E] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      NDDS, sustained-release tablets, MUPS capsules &amp;
                      sterile injectables
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1CA39E] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Pilot exhibit batches, ICH stability chambers &amp;
                      analytical validation
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1CA39E] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Transparent project milestones and dedicated partner QA
                      audits
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'CDMO & Contract Manufacturing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0B2545] text-sm font-semibold hover:bg-[#F3F8FA] transition-colors cursor-pointer"
                >
                  <span>Start a CDMO Discussion</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (ASYMMETRIC BENTO GRID) */}
      <section className="bg-[#F3F8FA] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0E6B74] mb-2">
              Why Choose TRUSTHERA
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
              Scientific Rigor Engineered for Global Patient Access
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bento 1: Global Footprint (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-[#0B2545]">
                    Our Global Footprint
                  </h3>
                  <Globe2
                    className="w-5 h-5 text-[#0E6B74] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                  Expanding access to affordable, quality-assured medicines
                  across emerging and regulated healthcare markets—supported by
                  regional regulatory affairs teams and temperature-controlled
                  export logistics.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="tabular-nums-mono text-base font-bold text-[#0E6B74]">
                    India
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Pan-India Domestic
                  </p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-base font-bold text-[#0E6B74]">
                    ASEAN
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    ACTD Registrations
                  </p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-base font-bold text-[#0E6B74]">
                    MENA &amp; Africa
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    MOH Tenders &amp; Rx
                  </p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-base font-bold text-[#0E6B74]">
                    LATAM
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Zone IVb Partners
                  </p>
                </div>
              </div>
            </div>

            {/* Bento 2: Our Vision (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74] mb-3">
                  Strategic Direction
                </p>
                <h3 className="text-xl font-bold text-[#0B2545]">Our Vision</h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                  To be a globally respected pharmaceutical partner recognized
                  for scientific integrity, therapeutic excellence, and patient
                  accessibility.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('director')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E6B74] hover:text-[#0B2545] transition-colors cursor-pointer self-start"
              >
                <span>Read Director&apos;s Message</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bento 3: Our Mission (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74] mb-3">
                  Institutional Mandate
                </p>
                <h3 className="text-xl font-bold text-[#0B2545]">
                  Our Mission
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                  To research, manufacture, and deliver safe, effective, and
                  affordable medications while maintaining the highest standards
                  of regulatory compliance.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E6B74] hover:text-[#0B2545] transition-colors cursor-pointer self-start"
              >
                <span>Discover Our Story &amp; Values</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bento 4: Quality & Compliance Banner (7 cols) */}
            <div className="lg:col-span-7 bg-[#0B2545] text-white rounded-2xl p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-semibold text-[#1CA39E]">
                    Quality &amp; Compliance Assurance
                  </span>
                  <ShieldCheck
                    className="w-5 h-5 text-[#1CA39E] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Batch-to-Batch Consistency, Pharmacovigilance &amp; Regulatory
                  Readiness
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Every lot released by TRUSTHERA undergoes validated in-process
                  controls, GLP analytical verification, and active post-market
                  safety surveillance to meet international pharmacopoeial
                  monographs.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                  <span>WHO-GMP</span>
                  <span aria-hidden="true">·</span>
                  <span>ISO 9001:2015</span>
                  <span aria-hidden="true">·</span>
                  <span>GLP Labs</span>
                  <span aria-hidden="true">·</span>
                  <span>GS1 Traceability</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('quality')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E6B74] text-white text-xs font-semibold hover:bg-[#1CA39E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Quality &amp; R&amp;D</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PHARMACEUTICAL FAQ ACCORDION + STICKY QUESTION CARD */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0] p-7">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E2E8F0] text-[#0E6B74] flex items-center justify-center mb-5">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#0B2545]">
                  Still have a question?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Our medical affairs and business development teams are ready
                  to assist you with product dossiers, export terms, or clinical
                  documentation.
                </p>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', { scrollToSection: 'contact-form' })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('adr')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-[#D9534F]/50 text-[#D9534F] hover:bg-[#D9534F] hover:text-white transition-colors cursor-pointer"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Report an Adverse Reaction (ADR)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive FAQ Accordion */}
            <div className="lg:col-span-8">
              <div className="mb-8">
                <p className="text-xs font-semibold text-[#0E6B74] mb-2">
                  Frequently Asked Questions
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
                  Clinical, Quality &amp; Partnership Inquiries
                </h2>
              </div>

              <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {HOME_FAQS.map((faq, index) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-5">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqId(isOpen ? '' : faq.id)
                        }
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-base font-semibold text-[#0B2545] group-hover:text-[#0E6B74] transition-colors">
                            {faq.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#475569] shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0E6B74]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-3 pl-8 pr-4 space-y-3">
                          <p className="text-sm leading-relaxed text-[#475569]">
                            {faq.answer}
                          </p>
                          {faq.id === 'faq-4' && (
                            <button
                              type="button"
                              onClick={() => onNavigate('products')}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6B74] hover:text-[#0B2545] cursor-pointer"
                            >
                              <span>Browse Product Portfolio &amp; Dossiers</span>
                              <ArrowRight
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            </button>
                          )}
                          {faq.id === 'faq-5' && (
                            <button
                              type="button"
                              onClick={() => onNavigate('adr')}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9534F] hover:text-[#B93E3A] cursor-pointer"
                            >
                              <span>Open Pharmacovigilance ADR Portal</span>
                              <ArrowRight
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
