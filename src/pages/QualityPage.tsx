import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
} from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import { ASSETS, CTD_MODULES, QUALITY_PILLARS } from '../data/pharmaData';
import { NavigateOptions, PageId } from '../types';

interface QualityPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

export function QualityPage({ onNavigate }: QualityPageProps) {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);

  return (
    <div>
      {/* 1. QUALITY FIRST BANNER */}
      <section className="bg-[#0B2545] text-white border-b border-white/10 py-16 lg:py-22">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#1CA39E] mb-3">
                Quality Assurance &amp; Regulatory Compliance
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.14] text-white">
                Zero-Compromise Quality at Every Stage of the Lifecycle.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-2xl">
                From active pharmaceutical ingredient qualification and
                in-process compression checks to ICH Zone IVb stability
                monitoring and post-marketing pharmacovigilance, quality at
                TRUSTHERA is engineered into every batch by design.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-5 pt-6 border-t border-white/15">
                <div>
                  <p className="tabular-nums-mono text-xl font-bold text-[#1CA39E]">
                    WHO-GMP
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Certified Production Lines
                  </p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-xl font-bold text-[#1CA39E]">
                    ISO 9001:2015
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Enterprise Quality System
                  </p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-xl font-bold text-[#1CA39E]">
                    ALCOA+
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Validated Data Integrity
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#0E6B74]/20">
                <ClinicalImage
                  src={ASSETS.gmpFacility}
                  alt="TRUSTHERA WHO-GMP cleanroom manufacturing suite"
                  fallbackTitle="WHO-GMP Cleanroom Facility"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE COMPLIANCE PILLARS */}
      <section className="bg-[#F3F8FA] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0E6B74] mb-2">
              Compliance Architecture
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
              Five Pillars of Pharmaceutical Quality Assurance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {QUALITY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className={`bg-white rounded-2xl border border-[#E2E8F0] p-7 flex flex-col justify-between ${
                  idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                      {pillar.code}
                    </span>
                    <span className="tabular-nums-mono text-xs font-medium text-[#475569]">
                      {pillar.metric}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0B2545]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-2.5">
                    {pillar.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#0F172A]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0E6B74] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REGULATORY DOSSIER SUPPORT (CTD / ACTD) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#0E6B74]">
                International Registration Readiness
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Comprehensive CTD &amp; ACTD Regulatory Dossier Support
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                Our dedicated Regulatory Affairs division prepares complete,
                deficiency-resistant product registration dossiers aligned with
                ICH Common Technical Document (CTD) and ASEAN Common Technical
                Dossier (ACTD) formats—accelerating approvals across global
                Ministries of Health.
              </p>

              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] aspect-[4/3] bg-[#F3F8FA]">
                <ClinicalImage
                  src={ASSETS.qcTesting}
                  alt="Analytical chemist executing stability and validation testing"
                  fallbackTitle="Analytical QC & Dossier Validation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Interactive CTD Module Inspector */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA] p-6 lg:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <FileCheck2
                    className="w-5 h-5 text-[#0E6B74]"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-[#0B2545]">
                    CTD / ACTD Dossier Module Breakdown
                  </h3>
                </div>

                {/* Module Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="CTD Dossier Modules"
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {CTD_MODULES.map((mod, idx) => {
                    const active = idx === activeModuleIdx;
                    return (
                      <button
                        key={mod.module}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveModuleIdx(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#0E6B74] text-white'
                            : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#0E6B74]/40 hover:text-[#0B2545]'
                        }`}
                      >
                        {mod.module}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Module Detail */}
                <div className="rounded-xl bg-white border border-[#E2E8F0] p-6">
                  <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                    {CTD_MODULES[activeModuleIdx].module} Specification
                  </p>
                  <h4 className="text-lg font-bold text-[#0B2545] mt-1">
                    {CTD_MODULES[activeModuleIdx].name}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {CTD_MODULES[activeModuleIdx].details}
                  </p>
                </div>

                {/* Additional Regulatory Documentation Capabilities */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <ClipboardCheck
                      className="w-4 h-4 text-[#0E6B74] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs text-[#475569] leading-relaxed">
                      <span className="font-semibold text-[#0B2545]">
                        COPP &amp; Legalization:
                      </span>{' '}
                      WHO-format Certificates of Pharmaceutical Product and
                      embassy-attested Free Sale Certificates.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="w-4 h-4 text-[#0E6B74] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs text-[#475569] leading-relaxed">
                      <span className="font-semibold text-[#0B2545]">
                        Partner QA Audits:
                      </span>{' '}
                      Open scheduling for remote documentation reviews and
                      on-site GMP facility inspections.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl border border-[#E2E8F0] bg-white">
                <div>
                  <p className="text-base font-bold text-[#0B2545]">
                    Need Quality Documentation or Facility Audit Access?
                  </p>
                  <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                    Connect with our Regulatory Affairs &amp; QA leadership desk.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'International Export / Licensing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#0A535A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request Quality Pack</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
