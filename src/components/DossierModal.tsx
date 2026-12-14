import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download, FileText, X } from 'lucide-react';
import { Product } from '../types';
import {
  downloadTextFile,
  generateReferenceId,
  saveSubmissionRecord,
} from '../data/pharmaData';

interface DossierModalProps {
  product: Product | null;
  onClose: () => void;
}

export function DossierModal({ product, onClose }: DossierModalProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('India');
  const [requestScope, setRequestScope] = useState('CTD / ACTD Registration Dossier');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [refId, setRefId] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setError('');
      setRefId(null);
      setNotes(
        `Requesting technical dossier specifications and commercial supply terms for ${product.brandName} (${product.genericComposition}).`
      );
    }
  }, [product]);

  if (!product) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !organization.trim() || !email.trim()) {
      setError('Please complete your name, organization, and business email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid corporate or institutional email address.');
      return;
    }

    const generatedId = generateReferenceId('DOS');
    saveSubmissionRecord({
      id: generatedId,
      type: 'DOSSIER',
      summary: `${product.brandName} — ${organization} (${country})`,
      createdAt: new Date().toISOString(),
    });
    setError('');
    setRefId(generatedId);
  };

  const handleDownloadReceipt = () => {
    if (!refId) return;
    const summary = `TRUSTHERA PHARMACEUTICALS PVT. LTD.
PRODUCT DOSSIER & EXPORT QUOTE REQUEST RECEIPT
------------------------------------------------------------
Reference ID: ${refId}
Submitted: ${new Date().toLocaleString()}

FORMULATION DETAILS
Brand Name: ${product.brandName}
Generic Composition: ${product.genericComposition}
Therapeutic Class: ${product.therapeuticClass}
Dosage Form: ${product.dosageForm}
Packaging: ${product.packaging}
Regulatory Readiness: ${product.dossierFormat}

PARTNER INFORMATION
Contact Name: ${fullName}
Organization: ${organization}
Email: ${email}
Target Market: ${country}
Request Scope: ${requestScope}
Notes: ${notes}

Our Regulatory Affairs & International Business Desk (partners@trusthera.com)
responds to dossier and quotation requests within 1 business day.
`;
    downloadTextFile(`${refId}_Dossier_Request.txt`, summary);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
    >
      <div className="bg-white w-full max-w-xl rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-start justify-between gap-4 bg-[#F3F8FA]">
          <div>
            <p className="text-xs font-semibold text-[#0E6B74]">
              Regulatory &amp; Commercial Desk
            </p>
            <h2
              id="dossier-modal-title"
              className="text-lg font-bold text-[#0B2545] mt-0.5"
            >
              Request Product Dossier / Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#475569] hover:bg-white hover:text-[#0B2545] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {/* Selected Formulation Context */}
          <div className="p-4 rounded-xl bg-[#F3F8FA] border border-[#E2E8F0] mb-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#0B2545]">
                  {product.brandName}
                </h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  {product.genericComposition}
                </p>
              </div>
              <span className="tabular-nums-mono text-[11px] font-medium text-[#0E6B74] shrink-0">
                {product.dossierFormat}
              </span>
            </div>
            <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span>{product.therapeuticClass}</span>
              <span aria-hidden="true">·</span>
              <span>{product.dosageForm}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums-mono">{product.packaging}</span>
            </div>
          </div>

          {refId ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0E6B74]/10 text-[#0E6B74] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0B2545]">
                  Dossier Request Logged
                </h3>
                <p className="text-sm text-[#475569] mt-1 max-w-md mx-auto">
                  Your request for <strong>{product.brandName}</strong> has been
                  routed to our Regulatory Affairs &amp; Export Licensing Desk.
                </p>
              </div>
              <div className="inline-block px-4 py-2 rounded-xl bg-[#F3F8FA] border border-[#E2E8F0]">
                <span className="text-xs text-[#475569]">Reference ID: </span>
                <span className="tabular-nums-mono text-sm font-semibold text-[#0B2545]">
                  {refId}
                </span>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#0E6B74] text-[#0E6B74] hover:bg-[#F3F8FA] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Summary</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dos-name"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Full Name <span className="text-[#D9534F]">*</span>
                  </label>
                  <input
                    id="dos-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dos-org"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Company / Hospital <span className="text-[#D9534F]">*</span>
                  </label>
                  <input
                    id="dos-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="MedBridge Distribution Ltd."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dos-email"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Business Email <span className="text-[#D9534F]">*</span>
                  </label>
                  <input
                    id="dos-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="regulatory@partner.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:border-[#0E6B74] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dos-country"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Target Market / Country
                  </label>
                  <select
                    id="dos-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:border-[#0E6B74] focus:outline-none"
                  >
                    <option>India</option>
                    <option>United Arab Emirates (GCC / MENA)</option>
                    <option>Singapore &amp; ASEAN Markets</option>
                    <option>Kenya / East Africa (EAC)</option>
                    <option>South Africa / SADC</option>
                    <option>Latin America (LATAM)</option>
                    <option>European Union / UK</option>
                    <option>Other International Market</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="dos-scope"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Request Scope
                </label>
                <select
                  id="dos-scope"
                  value={requestScope}
                  onChange={(e) => setRequestScope(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:border-[#0E6B74] focus:outline-none"
                >
                  <option>CTD / ACTD Registration Dossier</option>
                  <option>Commercial Export Quote (FOB / CIF)</option>
                  <option>Out-Licensing &amp; Marketing Authorization</option>
                  <option>Institutional Hospital Tender Pricing</option>
                  <option>CDMO Co-Development Specification</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="dos-notes"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Regulatory or Volume Requirements
                </label>
                <textarea
                  id="dos-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:border-[#0E6B74] focus:outline-none resize-none"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
