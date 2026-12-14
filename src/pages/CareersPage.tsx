import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  FlaskConical,
  Globe2,
  HeartPulse,
  MapPin,
  Upload,
  Users,
} from 'lucide-react';
import { JOB_DEPARTMENTS, JOB_OPENINGS } from '../data/pharmaData';
import { JobDepartment, JobListing } from '../types';

interface CareersPageProps {
  onSelectJob: (job: JobListing) => void;
  onOpenTalentPool: () => void;
}

const CULTURE_CARDS = [
  {
    icon: FlaskConical,
    title: 'Scientific Excellence & Modern R&D Labs',
    description:
      'Work alongside Ph.D. formulation leaders in Genome Valley laboratories equipped with HPLC/UPLC suites, automated dissolution systems, and QbD tools.',
  },
  {
    icon: Globe2,
    title: 'Global Regulatory & Career Growth',
    description:
      'Gain direct exposure to WHO-GMP inspections, international CTD/ACTD dossier filings, and structured sponsorship for specialized pharma certifications.',
  },
  {
    icon: Users,
    title: 'Collaborative & Ethical Work Culture',
    description:
      'Flat scientific reviews, psychological safety to raise quality observations without hesitation, and merit-driven recognition across every division.',
  },
  {
    icon: HeartPulse,
    title: 'Comprehensive Healthcare & Employee Wellness',
    description:
      'Family medical insurance, annual preventive health screenings, flexible hybrid policies for regulatory roles, and continuing education stipends.',
  },
];

export function CareersPage({
  onSelectJob,
  onOpenTalentPool,
}: CareersPageProps) {
  const [selectedDept, setSelectedDept] = useState<JobDepartment>('All Roles');

  const filteredJobs = useMemo(() => {
    if (selectedDept === 'All Roles') return JOB_OPENINGS;
    return JOB_OPENINGS.filter((job) => job.department === selectedDept);
  }, [selectedDept]);

  const scrollToOpenings = () => {
    const el = document.getElementById('open-positions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO */}
      <section className="bg-[#0B2545] text-white border-b border-white/10 py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1CA39E] mb-3">
              Careers at TRUSTHERA Pharmaceuticals
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Build the Future of Healthcare With Us
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
              Join a team of scientists, quality specialists, and healthcare
              innovators dedicated to making life-changing medicines accessible
              worldwide.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToOpenings}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#1CA39E] transition-colors cursor-pointer"
              >
                <span>View Open Positions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenTalentPool}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Submit General CV</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIFE AT TRUSTHERA (4 CULTURE & BENEFITS CARDS) */}
      <section className="bg-[#F3F8FA] py-16 lg:py-22 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0E6B74] mb-2">
              Life at TRUSTHERA
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2545]">
              An Environment Built for Scientific Depth and Purposeful Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CULTURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F3F8FA] text-[#0E6B74] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2545]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE JOB OPENINGS BOARD */}
      <section id="open-positions" className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#0E6B74] mb-2">
                Open Positions
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Current Pharmaceutical &amp; Life Sciences Roles
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#475569]">
              Showing {filteredJobs.length} of {JOB_OPENINGS.length} open roles
            </span>
          </div>

          {/* Department Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter jobs by department"
            className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#E2E8F0]"
          >
            {JOB_DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0E6B74] text-white'
                      : 'bg-[#F3F8FA] text-[#475569] hover:text-[#0B2545] hover:bg-[#E2E8F0]/60'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          {/* Job Listings Stack */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => onSelectJob(job)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectJob(job);
                  }
                }}
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 hover:border-[#0E6B74]/60 hover:bg-[#F3F8FA]/40 transition-all duration-150 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="font-semibold text-[#0E6B74]">
                      {job.department}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span className="tabular-nums-mono text-[#475569]">
                      {job.code}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span className="text-[#475569]">{job.employmentType}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#0E6B74] transition-colors">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-[#475569]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#0E6B74]"
                        aria-hidden="true"
                      />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase
                        className="w-3.5 h-3.5 text-[#0E6B74]"
                        aria-hidden="true"
                      />
                      Experience: {job.experience}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F3F8FA] text-[#0E6B74] text-sm font-semibold group-hover:bg-[#0E6B74] group-hover:text-white transition-colors whitespace-nowrap">
                    <span>View Role &amp; Apply</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Talent Pool Bottom Card */}
          <div className="mt-12 rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold text-[#0B2545]">
                Don&apos;t see your role? Submit your CV to our Talent Pool
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                We continuously review applications from accomplished
                formulation scientists, microbiologists, QA/QC auditors, and
                international regulatory managers as our facilities expand.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenTalentPool}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#0E6B74] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Submit Your CV</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
