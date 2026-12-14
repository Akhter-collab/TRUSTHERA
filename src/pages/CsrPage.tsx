import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  Scale,
} from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import { ASSETS } from '../data/pharmaData';
import { NavigateOptions, PageId } from '../types';

interface CsrPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const ESG_PILLARS = [
  {
    id: 'environmental',
    icon: Leaf,
    kicker: 'Environmental',
    title: 'Environmental Stewardship',
    description:
      'Eco-friendly manufacturing processes, responsible effluent management, and sustainable packaging initiatives designed to minimize our pharmaceutical carbon and water footprint.',
    initiatives: [
      'Zero-Liquid-Discharge (ZLD) effluent treatment recycling 100% of industrial process water',
      'Solar rooftop generation supplying over 35% of Genome Valley R&D daytime load',
      'FSC-certified recyclable secondary cartons and reduced-plastic blister optimization',
    ],
  },
  {
    id: 'social',
    icon: HeartHandshake,
    kicker: 'Social Impact',
    title: 'Social & Community Health',
    description:
      'Rural medical camps, essential medicine donations, and public health awareness programs operated year-round through the TRUSTHERA Foundation.',
    initiatives: [
      'Monthly mobile primary-care and hypertension/diabetes screening camps across rural Telangana',
      'Essential chronic-therapy donation programs partnering with charitable community clinics',
      'Antimicrobial stewardship and maternal nutrition education workshops with local health workers',
    ],
  },
  {
    id: 'governance',
    icon: Scale,
    kicker: 'Governance',
    title: 'Ethical Governance',
    description:
      'Transparent supply chains, strict anti-corruption policies, and uncompromising patient safety standards overseen by independent quality and ethics committees.',
    initiatives: [
      'Zero-tolerance Anti-Bribery and Ethical Pharma Marketing Code across all sales teams',
      'Independent supplier sustainability and labor compliance audits for API partners',
      '24/7 confidential pharmacovigilance intake and transparent adverse-event reporting',
    ],
  },
];

export function CsrPage({ onNavigate }: CsrPageProps) {
  return (
    <div>
      {/* HERO */}
      <section className="bg-[#F3F8FA] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0E6B74] mb-3">
              CSR &amp; ESG Commitment
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2545] leading-tight">
              Social Responsibility
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              CSR Initiatives by TRUSTHERA Foundation — Advancing community
              health equity, environmental stewardship, and ethical
              pharmaceutical governance.
            </p>
          </div>
        </div>
      </section>

      {/* VISUAL BANNER + ADJACENT IMPACT METRICS */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] aspect-[16/9] max-h-[520px] w-full bg-[#0B2545]">
            <ClinicalImage
              src={ASSETS.csrCommunity}
              alt="TRUSTHERA Foundation physicians consulting families at a solar-lit rural community healthcare camp"
              fallbackTitle="TRUSTHERA Foundation Community Healthcare"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/85 via-[#0B2545]/30 to-transparent flex items-end p-6 sm:p-10">
              <div className="max-w-2xl text-white">
                <p className="text-xs font-semibold text-[#1CA39E] mb-2">
                  TRUSTHERA Foundation Outreach
                </p>
                <h2 className="text-xl sm:text-3xl font-bold text-white leading-snug">
                  Bringing Preventive Screening and Essential Medicines to
                  Underserved Communities
                </h2>
              </div>
            </div>
          </div>

          {/* Adjacent Proof Metrics */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0] p-6">
              <p className="tabular-nums-mono text-3xl font-bold text-[#0E6B74]">
                48,000+
              </p>
              <p className="text-sm font-semibold text-[#0B2545] mt-1">
                Rural Patients Screened
              </p>
              <p className="text-xs text-[#475569] mt-1">
                Cardiometabolic and general wellness consultations delivered
                since 2022.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0] p-6">
              <p className="tabular-nums-mono text-3xl font-bold text-[#0E6B74]">
                140+
              </p>
              <p className="text-sm font-semibold text-[#0B2545] mt-1">
                Community Health Camps
              </p>
              <p className="text-xs text-[#475569] mt-1">
                Organized in collaboration with district physicians and local
                NGOs.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0] p-6">
              <p className="tabular-nums-mono text-3xl font-bold text-[#0E6B74]">
                100% ZLD
              </p>
              <p className="text-sm font-semibold text-[#0B2545] mt-1">
                Responsible Effluent Recovery
              </p>
              <p className="text-xs text-[#475569] mt-1">
                Zero-liquid-discharge water recycling across our Pashamylaram
                manufacturing site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 STRUCTURED ESG CARDS */}
      <section className="bg-[#F3F8FA] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0E6B74] mb-2">
              ESG Framework
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
              Measurable Responsibility Across Environment, Society &amp;
              Governance
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {ESG_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-7 lg:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#F3F8FA] text-[#0E6B74] flex items-center justify-center">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#0E6B74]">
                        {pillar.kicker}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#0B2545]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-[#E2E8F0] space-y-3">
                      {pillar.initiatives.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#0F172A]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#1CA39E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl bg-[#0B2545] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold text-white">
                Partner With TRUSTHERA Foundation on Public Health Outreach
              </h3>
              <p className="text-sm text-slate-300 mt-1.5">
                Hospitals, NGOs, and academic medical institutions can propose
                joint community screening camps and medicine access drives.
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#1CA39E] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Contact CSR Desk</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
