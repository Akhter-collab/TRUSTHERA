import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Lock,
  Mail,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import {
  downloadTextFile,
  generateReferenceId,
  saveSubmissionRecord,
} from '../data/pharmaData';

type Severity = 'Mild' | 'Moderate' | 'Severe';
type Outcome = 'Recovered' | 'Recovering' | 'Ongoing' | 'Unknown';
type ReporterRole =
  | 'Physician'
  | 'Pharmacist'
  | 'Nurse'
  | 'Patient'
  | 'Caregiver';

interface AdrFormState {
  // Section 1: Patient Details
  patientInitials: string;
  ageOrDob: string;
  sex: string;
  weightKg: string;
  medicalHistory: string;
  // Section 2: Suspected Drug(s)
  drugName: string;
  batchNumber: string;
  dosageFrequency: string;
  route: string;
  startDate: string;
  stopDate: string;
  indication: string;
  // Section 3: Concomitant Medications
  concomitantMeds: string;
  // Section 4: Adverse Reaction Description
  reactionDetails: string;
  onsetDate: string;
  severity: Severity;
  outcome: Outcome;
  // Section 5: Reporter Information
  reporterName: string;
  reporterRole: ReporterRole;
  reporterEmail: string;
  reporterPhone: string;
  consent: boolean;
}

const INITIAL_ADR_STATE: AdrFormState = {
  patientInitials: '',
  ageOrDob: '',
  sex: '',
  weightKg: '',
  medicalHistory: '',
  drugName: '',
  batchNumber: '',
  dosageFrequency: '',
  route: 'Oral',
  startDate: '',
  stopDate: '',
  indication: '',
  concomitantMeds: '',
  reactionDetails: '',
  onsetDate: '',
  severity: 'Moderate',
  outcome: 'Recovering',
  reporterName: '',
  reporterRole: 'Physician',
  reporterEmail: '',
  reporterPhone: '',
  consent: false,
};

export function ReportAdrPage() {
  const [form, setForm] = useState<AdrFormState>(INITIAL_ADR_STATE);
  const [errors, setErrors] = useState<string[]>([]);
  const [caseId, setCaseId] = useState<string | null>(null);

  const updateField = <K extends keyof AdrFormState>(
    key: K,
    value: AdrFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors: string[] = [];

    if (!form.patientInitials.trim()) {
      validationErrors.push('Patient Initials are required (Section 1).');
    }
    if (!form.ageOrDob.trim()) {
      validationErrors.push('Patient Age or Date of Birth is required (Section 1).');
    }
    if (!form.sex) {
      validationErrors.push('Patient Sex selection is required (Section 1).');
    }
    if (!form.drugName.trim()) {
      validationErrors.push('Suspected Drug Brand or Generic Name is required (Section 2).');
    }
    if (!form.dosageFrequency.trim()) {
      validationErrors.push('Dosage & Frequency is required (Section 2).');
    }
    if (!form.reactionDetails.trim()) {
      validationErrors.push('Adverse Reaction description is required (Section 4).');
    }
    if (!form.onsetDate) {
      validationErrors.push('Reaction Onset Date is required (Section 4).');
    }
    if (!form.reporterName.trim()) {
      validationErrors.push('Reporter Full Name is required (Section 5).');
    }
    if (!form.reporterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.reporterEmail)) {
      validationErrors.push('A valid Reporter Email address is required (Section 5).');
    }
    if (!form.reporterPhone.trim()) {
      validationErrors.push('Reporter Phone Number is required (Section 5).');
    }
    if (!form.consent) {
      validationErrors.push(
        'Please confirm the Consent & Confidentiality acknowledgment before submitting (Section 5).'
      );
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }

    const generatedCaseId = generateReferenceId('PV');
    saveSubmissionRecord({
      id: generatedCaseId,
      type: 'ADR',
      summary: `${form.drugName} (${form.severity}) — Reporter: ${form.reporterRole}`,
      createdAt: new Date().toISOString(),
    });
    setErrors([]);
    setCaseId(generatedCaseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadSummary = () => {
    if (!caseId) return;
    const receipt = `TRUSTHERA PHARMACEUTICALS PVT. LTD.
CONFIDENTIAL PHARMACOVIGILANCE ADR CASE RECEIPT
======================================================================
Case Reference ID: ${caseId}
Submitted Timestamp: ${new Date().toISOString()}

1. PATIENT DETAILS
Initials: ${form.patientInitials}
Age / DOB: ${form.ageOrDob}
Sex: ${form.sex}
Weight: ${form.weightKg ? `${form.weightKg} kg` : 'Not provided'}
Relevant Medical History: ${form.medicalHistory || 'None reported'}

2. SUSPECTED DRUG(S)
Brand / Generic Name: ${form.drugName}
Batch / Lot Number: ${form.batchNumber || 'Not provided'}
Dosage & Frequency: ${form.dosageFrequency}
Route of Administration: ${form.route}
Start Date: ${form.startDate || 'Not provided'}
Stop Date: ${form.stopDate || 'Ongoing / Not provided'}
Therapeutic Indication: ${form.indication || 'Not provided'}

3. CONCOMITANT MEDICATIONS
${form.concomitantMeds || 'None reported'}

4. ADVERSE REACTION DESCRIPTION
Onset Date: ${form.onsetDate}
Severity: ${form.severity}
Outcome: ${form.outcome}
Clinical Description: ${form.reactionDetails}

5. REPORTER INFORMATION
Full Name: ${form.reporterName}
Role: ${form.reporterRole}
Email: ${form.reporterEmail}
Phone: ${form.reporterPhone}
Confidentiality Consent: Confirmed

24/7 Pharmacovigilance Helpline: +91-40-2348-9900 | pv@trusthera.com
======================================================================
`;
    downloadTextFile(`${caseId}_ADR_Case_Summary.txt`, receipt);
  };

  const resetForm = () => {
    setForm(INITIAL_ADR_STATE);
    setCaseId(null);
    setErrors([]);
  };

  return (
    <div>
      {/* 1. HERO & SAFETY NOTICE */}
      <section className="bg-[#F3F8FA] border-b border-[#E2E8F0] py-14 lg:py-18">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D9534F] mb-3">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>Pharmacovigilance &amp; Drug Safety Portal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B2545] leading-tight">
                Report an Adverse Drug Reaction (ADR)
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569]">
                Patient safety is TRUSTHERA Pharmaceuticals&apos; highest
                priority. If you or a patient under your care has experienced an
                unexpected side effect or adverse event associated with any
                TRUSTHERA medication, please submit the confidential clinical
                form below.
              </p>
              <p className="mt-3 text-xs font-medium text-[#B93E3A]">
                Medical Emergency Notice: If a patient is experiencing a
                life-threatening medical emergency, contact local emergency
                medical services or a qualified physician immediately before
                submitting this form.
              </p>
            </div>

            {/* 24/7 Pharmacovigilance Helpline Callout Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-[#D9534F]/35 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#0B2545]">
                    24/7 Pharmacovigilance Helpline
                  </h2>
                  <span className="tabular-nums-mono text-[11px] font-semibold text-[#D9534F]">
                    Priority Safety Line
                  </span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#D9534F]/10 text-[#D9534F] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[#475569]">Direct Safety Desk</p>
                      <p className="tabular-nums-mono font-semibold text-[#0B2545]">
                        +91-40-2348-9900
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F3F8FA] text-[#0E6B74] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[#475569]">
                        Drug Safety Email
                      </p>
                      <a
                        href="mailto:pv@trusthera.com"
                        className="font-semibold text-[#0E6B74] hover:underline"
                      >
                        pv@trusthera.com
                      </a>
                    </div>
                  </div>
                </div>
                <p className="pt-3 border-t border-[#E2E8F0] text-xs text-[#475569] flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-[#0E6B74] shrink-0" aria-hidden="true" />
                  <span>
                    All reports are processed in strict accordance with GVP &amp;
                    PvPI confidentiality standards.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONFIRMATION BANNER OR 5-SECTION CLINICAL FORM */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          {caseId ? (
            <div
              role="status"
              className="rounded-2xl border border-[#0E6B74]/30 bg-[#F3F8FA] p-8 sm:p-10 text-center space-y-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0E6B74] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0E6B74]">
                  Pharmacovigilance Case Logged
                </p>
                <h2 className="text-2xl font-bold text-[#0B2545] mt-1">
                  Adverse Drug Reaction Report Submitted Successfully
                </h2>
                <p className="text-sm text-[#475569] mt-2 max-w-xl mx-auto leading-relaxed">
                  Thank you, <strong>{form.reporterName}</strong>. Your safety
                  report concerning <strong>{form.drugName}</strong> has been
                  assigned to a qualified TRUSTHERA Pharmacovigilance Officer
                  for immediate medical assessment.
                </p>
              </div>

              <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-6 py-4 rounded-2xl bg-white border border-[#E2E8F0]">
                <span className="text-xs font-medium text-[#475569]">
                  Reference Case ID
                </span>
                <span className="tabular-nums-mono text-lg font-bold text-[#0B2545]">
                  {caseId}
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadSummary}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#0E6B74] bg-white text-[#0E6B74] text-sm font-semibold hover:bg-[#0E6B74] hover:text-white transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Case Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-3 rounded-xl bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#0E6B74] transition-colors cursor-pointer"
                >
                  Submit Another Report
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Validation Errors Summary */}
              {errors.length > 0 && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#D9534F]/40 bg-[#D9534F]/8 p-5"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="w-5 h-5 text-[#D9534F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-sm font-bold text-[#B93E3A]">
                        Please complete the required clinical fields ({errors.length})
                      </h2>
                      <ul className="mt-2 space-y-1 text-xs text-[#B93E3A] list-disc pl-4">
                        {errors.map((err) => (
                          <li key={err}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 1: PATIENT DETAILS */}
              <fieldset className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="pb-4 mb-6 border-b border-[#E2E8F0] flex items-baseline justify-between gap-4">
                  <div>
                    <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                      Section 01 of 05
                    </p>
                    <legend className="text-lg font-bold text-[#0B2545] mt-0.5">
                      Patient Details
                    </legend>
                  </div>
                  <span className="text-xs text-[#475569]">
                    Use initials only for privacy
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label
                      htmlFor="adr-initials"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Patient Initials <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-initials"
                      type="text"
                      maxLength={8}
                      value={form.patientInitials}
                      onChange={(e) =>
                        updateField('patientInitials', e.target.value)
                      }
                      placeholder="e.g., R.K."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-age"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Age / DOB <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-age"
                      type="text"
                      value={form.ageOrDob}
                      onChange={(e) => updateField('ageOrDob', e.target.value)}
                      placeholder="e.g., 54 yrs or 1972-04-12"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-sex"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Sex <span className="text-[#D9534F]">*</span>
                    </label>
                    <select
                      id="adr-sex"
                      value={form.sex}
                      onChange={(e) => updateField('sex', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                    >
                      <option value="">Select sex</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other / Intersex">Other / Intersex</option>
                      <option value="Prefer not to disclose">
                        Prefer not to disclose
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="adr-weight"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Weight (kg)
                    </label>
                    <input
                      id="adr-weight"
                      type="number"
                      min="1"
                      max="300"
                      value={form.weightKg}
                      onChange={(e) => updateField('weightKg', e.target.value)}
                      placeholder="e.g., 68"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm tabular-nums-mono focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="adr-history"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Relevant Medical History (allergies, renal/hepatic status,
                    chronic conditions)
                  </label>
                  <textarea
                    id="adr-history"
                    rows={2}
                    value={form.medicalHistory}
                    onChange={(e) =>
                      updateField('medicalHistory', e.target.value)
                    }
                    placeholder="e.g., Stage 2 hypertension, known penicillin hypersensitivity, no hepatic impairment..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none resize-none"
                  />
                </div>
              </fieldset>

              {/* SECTION 2: SUSPECTED DRUG(S) */}
              <fieldset className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="pb-4 mb-6 border-b border-[#E2E8F0]">
                  <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                    Section 02 of 05
                  </p>
                  <legend className="text-lg font-bold text-[#0B2545] mt-0.5">
                    Suspected Drug(s)
                  </legend>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adr-drug"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Brand / Generic Name{' '}
                      <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-drug"
                      type="text"
                      value={form.drugName}
                      onChange={(e) => updateField('drugName', e.target.value)}
                      placeholder="e.g., Telsart-AM 40/5 (Telmisartan + Amlodipine)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-batch"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Batch / Lot Number
                    </label>
                    <input
                      id="adr-batch"
                      type="text"
                      value={form.batchNumber}
                      onChange={(e) =>
                        updateField('batchNumber', e.target.value)
                      }
                      placeholder="e.g., TT26B048"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm tabular-nums-mono focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-dosage"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Dosage &amp; Frequency{' '}
                      <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-dosage"
                      type="text"
                      value={form.dosageFrequency}
                      onChange={(e) =>
                        updateField('dosageFrequency', e.target.value)
                      }
                      placeholder="e.g., 1 tablet once daily"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-route"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Route of Administration
                    </label>
                    <select
                      id="adr-route"
                      value={form.route}
                      onChange={(e) => updateField('route', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                    >
                      <option>Oral</option>
                      <option>Intravenous (IV)</option>
                      <option>Intramuscular (IM)</option>
                      <option>Subcutaneous (SC)</option>
                      <option>Topical</option>
                      <option>Other / Unknown</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                  <div>
                    <label
                      htmlFor="adr-start"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Therapy Start Date
                    </label>
                    <input
                      id="adr-start"
                      type="date"
                      value={form.startDate}
                      onChange={(e) => updateField('startDate', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-stop"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Therapy Stop Date
                    </label>
                    <input
                      id="adr-stop"
                      type="date"
                      value={form.stopDate}
                      onChange={(e) => updateField('stopDate', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-indication"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Therapeutic Indication
                    </label>
                    <input
                      id="adr-indication"
                      type="text"
                      value={form.indication}
                      onChange={(e) =>
                        updateField('indication', e.target.value)
                      }
                      placeholder="e.g., Essential Hypertension"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                </div>
              </fieldset>

              {/* SECTION 3: CONCOMITANT MEDICATIONS */}
              <fieldset className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="pb-4 mb-5 border-b border-[#E2E8F0]">
                  <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                    Section 03 of 05
                  </p>
                  <legend className="text-lg font-bold text-[#0B2545] mt-0.5">
                    Concomitant Medications
                  </legend>
                </div>

                <label
                  htmlFor="adr-concomitant"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Other prescription, OTC, or herbal medicines taken concurrently
                </label>
                <textarea
                  id="adr-concomitant"
                  rows={2}
                  value={form.concomitantMeds}
                  onChange={(e) =>
                    updateField('concomitantMeds', e.target.value)
                  }
                  placeholder="List drug name, dose, and approximate start dates (or write 'None')..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none resize-none"
                />
              </fieldset>

              {/* SECTION 4: ADVERSE REACTION DESCRIPTION */}
              <fieldset className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="pb-4 mb-6 border-b border-[#E2E8F0]">
                  <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                    Section 04 of 05
                  </p>
                  <legend className="text-lg font-bold text-[#0B2545] mt-0.5">
                    Adverse Reaction Description
                  </legend>
                </div>

                <div>
                  <label
                    htmlFor="adr-reaction"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Reaction Details &amp; Clinical Course{' '}
                    <span className="text-[#D9534F]">*</span>
                  </label>
                  <textarea
                    id="adr-reaction"
                    rows={4}
                    value={form.reactionDetails}
                    onChange={(e) =>
                      updateField('reactionDetails', e.target.value)
                    }
                    placeholder="Describe symptoms, timing relative to administration, laboratory findings, and whether symptoms improved after stopping the medicine..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                  <div>
                    <label
                      htmlFor="adr-onset"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Reaction Onset Date{' '}
                      <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-onset"
                      type="date"
                      value={form.onsetDate}
                      onChange={(e) => updateField('onsetDate', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      Severity <span className="text-[#D9534F]">*</span>
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F3F8FA] border border-[#E2E8F0]">
                      {(['Mild', 'Moderate', 'Severe'] as Severity[]).map(
                        (sev) => {
                          const active = form.severity === sev;
                          return (
                            <button
                              key={sev}
                              type="button"
                              onClick={() => updateField('severity', sev)}
                              className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? sev === 'Severe'
                                    ? 'bg-[#D9534F] text-white'
                                    : 'bg-[#0E6B74] text-white'
                                  : 'text-[#475569] hover:text-[#0B2545]'
                              }`}
                            >
                              {sev}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="adr-outcome"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Outcome <span className="text-[#D9534F]">*</span>
                    </label>
                    <select
                      id="adr-outcome"
                      value={form.outcome}
                      onChange={(e) =>
                        updateField('outcome', e.target.value as Outcome)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                    >
                      <option value="Recovered">Recovered</option>
                      <option value="Recovering">Recovering</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* SECTION 5: REPORTER INFORMATION */}
              <fieldset className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="pb-4 mb-6 border-b border-[#E2E8F0]">
                  <p className="tabular-nums-mono text-xs font-semibold text-[#0E6B74]">
                    Section 05 of 05
                  </p>
                  <legend className="text-lg font-bold text-[#0B2545] mt-0.5">
                    Reporter Information
                  </legend>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adr-rep-name"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Full Name <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-rep-name"
                      type="text"
                      value={form.reporterName}
                      onChange={(e) =>
                        updateField('reporterName', e.target.value)
                      }
                      placeholder="Dr. Meenakshi Deshmukh"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-rep-role"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Reporter Role <span className="text-[#D9534F]">*</span>
                    </label>
                    <select
                      id="adr-rep-role"
                      value={form.reporterRole}
                      onChange={(e) =>
                        updateField(
                          'reporterRole',
                          e.target.value as ReporterRole
                        )
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                    >
                      <option value="Physician">Physician</option>
                      <option value="Pharmacist">Pharmacist</option>
                      <option value="Nurse">Nurse</option>
                      <option value="Patient">Patient</option>
                      <option value="Caregiver">Caregiver</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="adr-rep-email"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Email Address <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-rep-email"
                      type="email"
                      value={form.reporterEmail}
                      onChange={(e) =>
                        updateField('reporterEmail', e.target.value)
                      }
                      placeholder="clinician@hospital.org"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adr-rep-phone"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Phone Number <span className="text-[#D9534F]">*</span>
                    </label>
                    <input
                      id="adr-rep-phone"
                      type="tel"
                      value={form.reporterPhone}
                      onChange={(e) =>
                        updateField('reporterPhone', e.target.value)
                      }
                      placeholder="+91 98490 55412"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Consent & Confidentiality */}
                <label className="mt-6 p-4 rounded-xl bg-[#F3F8FA] border border-[#E2E8F0] flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => updateField('consent', e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#0E6B74] rounded cursor-pointer shrink-0"
                  />
                  <span className="text-xs leading-relaxed text-[#475569]">
                    <strong className="text-[#0F172A]">
                      Consent &amp; Confidentiality Acknowledgment:
                    </strong>{' '}
                    I confirm that the clinical details submitted above are
                    accurate to the best of my knowledge and authorize
                    TRUSTHERA Pharmaceuticals&apos; Pharmacovigilance team to
                    record this safety report and contact me if medical
                    follow-up is required by health authorities.
                  </span>
                </label>
              </fieldset>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#475569]">
                  Fields marked with <span className="text-[#D9534F]">*</span>{' '}
                  are required for minimum valid ICSR triage.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#D9534F] text-white text-sm font-semibold hover:bg-[#B93E3A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Confidential ADR Report</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
