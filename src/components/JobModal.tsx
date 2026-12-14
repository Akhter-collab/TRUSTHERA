import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  MapPin,
  Upload,
  X,
} from 'lucide-react';
import { JobListing } from '../types';
import { generateReferenceId, saveSubmissionRecord } from '../data/pharmaData';

interface JobModalProps {
  job: JobListing | null;
  onClose: () => void;
}

export function JobModal({ job, onClose }: JobModalProps) {
  const [step, setStep] = useState<'details' | 'apply' | 'success'>('details');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [error, setError] = useState('');
  const [refId, setRefId] = useState('');

  useEffect(() => {
    if (job) {
      setStep('details');
      setError('');
      setRefId('');
    }
  }, [job]);

  if (!job) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeName(file ? file.name : '');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in your full name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!resumeName) {
      setError('Please attach your resume or CV (PDF or DOCX) to continue.');
      return;
    }

    const generated = generateReferenceId('HR');
    saveSubmissionRecord({
      id: generated,
      type: 'CAREER',
      summary: `${job.title} — ${name}`,
      createdAt: new Date().toISOString(),
    });
    setRefId(generated);
    setError('');
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-modal-title"
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E2E8F0] bg-[#F3F8FA] flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#0E6B74] font-semibold">
              <span>{job.department}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums-mono">{job.code}</span>
            </div>
            <h2
              id="job-modal-title"
              className="text-xl font-bold text-[#0B2545] mt-1"
            >
              {job.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0E6B74]" aria-hidden="true" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Briefcase
                  className="w-3.5 h-3.5 text-[#0E6B74]"
                  aria-hidden="true"
                />
                {job.experience}
              </span>
              <span>{job.employmentType}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close job dialog"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#475569] hover:bg-white hover:text-[#0B2545] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {step === 'details' && (
            <div className="space-y-6">
              <p className="text-sm leading-relaxed text-[#475569]">
                {job.summary}
              </p>

              <div>
                <h3 className="text-sm font-bold text-[#0B2545] mb-3">
                  Key Responsibilities
                </h3>
                <ul className="space-y-2.5 text-sm text-[#475569]">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="tabular-nums-mono text-xs font-semibold text-[#0E6B74] mt-0.5">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0B2545] mb-3">
                  Required Qualifications
                </h3>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {job.qualifications.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#1CA39E] mt-2 shrink-0"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                <p className="text-xs text-[#475569]">
                  Equal Opportunity Employer · Scientific &amp; GMP Merit
                </p>
                <button
                  type="button"
                  onClick={() => setStep('apply')}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Apply Now
                </button>
              </div>
            </div>
          )}

          {step === 'apply' && (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <button
                type="button"
                onClick={() => setStep('details')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6B74] hover:text-[#0B2545] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Job Description</span>
              </button>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#D9534F]/10 border border-[#D9534F]/30 text-xs font-medium text-[#B93E3A]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="job-app-name"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Full Name <span className="text-[#D9534F]">*</span>
                  </label>
                  <input
                    id="job-app-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Nair"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="job-app-email"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Email Address <span className="text-[#D9534F]">*</span>
                  </label>
                  <input
                    id="job-app-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya.nair@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="job-app-phone"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Phone Number <span className="text-[#D9534F]">*</span>
                  </label>
                  <input
                    id="job-app-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98480 12345"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="job-app-link"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    LinkedIn / Research Portfolio
                  </label>
                  <input
                    id="job-app-link"
                    type="url"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="job-app-resume"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Resume / CV (PDF, DOC, DOCX){' '}
                  <span className="text-[#D9534F]">*</span>
                </label>
                <label
                  htmlFor="job-app-resume"
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-[#0E6B74]/40 bg-[#F3F8FA]/60 hover:bg-[#F3F8FA] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm text-[#475569] truncate">
                    <Upload
                      className="w-4 h-4 text-[#0E6B74] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {resumeName || 'Choose resume file from your device'}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-[#0E6B74] shrink-0">
                    Browse
                  </span>
                  <input
                    id="job-app-resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <div>
                <label
                  htmlFor="job-app-cover"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Cover Note &amp; Key Achievements
                </label>
                <textarea
                  id="job-app-cover"
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Briefly summarize your pharmaceutical experience, regulatory audit exposure, or formulation work..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#475569] hover:bg-[#F3F8FA] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          )}

          {step === 'success' && (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0E6B74]/10 text-[#0E6B74] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0B2545]">
                  Application Received
                </h3>
                <p className="text-sm text-[#475569] mt-1 max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. Your application for{' '}
                  <strong>{job.title}</strong> has been forwarded to the
                  TRUSTHERA Talent Acquisition team.
                </p>
              </div>
              <div className="inline-block px-4 py-2 rounded-xl bg-[#F3F8FA] border border-[#E2E8F0]">
                <span className="text-xs text-[#475569]">
                  Application Reference:{' '}
                </span>
                <span className="tabular-nums-mono text-sm font-semibold text-[#0B2545]">
                  {refId}
                </span>
              </div>
              <p className="text-xs text-[#475569]">
                Shortlisted candidates are contacted within 5–7 business days.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
                >
                  Return to Careers
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface TalentPoolModalProps {
  open: boolean;
  onClose: () => void;
}

export function TalentPoolModal({ open, onClose }: TalentPoolModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('R&D & Formulation');
  const [resumeName, setResumeName] = useState('');
  const [error, setError] = useState('');
  const [refId, setRefId] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !resumeName) {
      setError('Please enter your name, email, and attach your CV.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    const generated = generateReferenceId('TP');
    saveSubmissionRecord({
      id: generated,
      type: 'TALENT',
      summary: `Talent Pool (${discipline}) — ${name}`,
      createdAt: new Date().toISOString(),
    });
    setRefId(generated);
    setError('');
  };

  const resetAndClose = () => {
    setRefId(null);
    setError('');
    setName('');
    setEmail('');
    setResumeName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="talent-modal-title"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2E8F0] bg-[#F3F8FA] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0E6B74]">
              TRUSTHERA Talent Network
            </p>
            <h2
              id="talent-modal-title"
              className="text-lg font-bold text-[#0B2545] mt-0.5"
            >
              Submit Your CV to Our Talent Pool
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close talent pool modal"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#475569] hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {refId ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0E6B74]/10 text-[#0E6B74] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2545]">
                Profile Added to Talent Pool
              </h3>
              <p className="text-sm text-[#475569]">
                Thank you, <strong>{name}</strong>. Our recruiters will reach
                out as soon as a matching role opens in{' '}
                <strong>{discipline}</strong>.
              </p>
              <div className="inline-block px-4 py-2 rounded-xl bg-[#F3F8FA] border border-[#E2E8F0] text-xs">
                Profile ID:{' '}
                <span className="tabular-nums-mono font-semibold text-[#0B2545]">
                  {refId}
                </span>
              </div>
              <div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#D9534F]/10 border border-[#D9534F]/30 text-xs font-medium text-[#B93E3A]"
                >
                  {error}
                </div>
              )}
              <div>
                <label
                  htmlFor="tp-name"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Full Name <span className="text-[#D9534F]">*</span>
                </label>
                <input
                  id="tp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Siddharth Rao"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="tp-email"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Email Address <span className="text-[#D9534F]">*</span>
                </label>
                <input
                  id="tp-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="siddharth.rao@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="tp-dept"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Primary Function / Area of Interest
                </label>
                <select
                  id="tp-dept"
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                >
                  <option>R&amp;D &amp; Formulation</option>
                  <option>Quality Assurance &amp; QC</option>
                  <option>Regulatory Affairs</option>
                  <option>Pharmacovigilance &amp; Medical Affairs</option>
                  <option>Sales &amp; Business Development</option>
                  <option>Manufacturing &amp; Engineering</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="tp-cv"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Upload CV (PDF / DOCX){' '}
                  <span className="text-[#D9534F]">*</span>
                </label>
                <label
                  htmlFor="tp-cv"
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-[#0E6B74]/40 bg-[#F3F8FA]/60 hover:bg-[#F3F8FA] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-sm text-[#475569] truncate">
                    <Upload
                      className="w-4 h-4 text-[#0E6B74] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {resumeName || 'Select CV file'}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-[#0E6B74]">
                    Browse
                  </span>
                  <input
                    id="tp-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) =>
                      setResumeName(e.target.files?.[0]?.name || '')
                    }
                    className="sr-only"
                  />
                </label>
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#475569] hover:bg-[#F3F8FA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] cursor-pointer"
                >
                  Join Talent Pool
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
