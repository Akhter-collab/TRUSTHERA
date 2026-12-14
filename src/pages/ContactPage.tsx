import { FormEvent, useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Download,
  Globe2,
  Mail,
  MapPin,
  Send,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import {
  downloadCorporateBrochure,
  FACILITY_MAP_NODES,
  generateReferenceId,
  saveSubmissionRecord,
} from '../data/pharmaData';
import { InquiryType, NavigateOptions, PageId } from '../types';

interface ContactPageProps {
  initialInquiryType?: InquiryType;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const INQUIRY_TYPES: InquiryType[] = [
  'Distributorship / Franchise',
  'CDMO & Contract Manufacturing',
  'International Export / Licensing',
  'Product & Pricing Inquiry',
  'General Inquiry',
];

export function ContactPage({
  initialInquiryType = 'General Inquiry',
  onNavigate,
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('India');
  const [inquiryType, setInquiryType] =
    useState<InquiryType>(initialInquiryType);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [activeNodeId, setActiveNodeId] = useState(FACILITY_MAP_NODES[0].id);
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  useEffect(() => {
    setInquiryType(initialInquiryType);
  }, [initialInquiryType]);

  const activeNode =
    FACILITY_MAP_NODES.find((node) => node.id === activeNodeId) ||
    FACILITY_MAP_NODES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError(
        'Please complete your full name, email address, phone number, and inquiry message.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const generatedTicket = generateReferenceId('INQ');
    saveSubmissionRecord({
      id: generatedTicket,
      type: 'CONTACT',
      summary: `${inquiryType} — ${organization || fullName} (${country})`,
      createdAt: new Date().toISOString(),
    });
    setError('');
    setTicketId(generatedTicket);
  };

  const handleBrochureClick = () => {
    downloadCorporateBrochure();
    setBrochureDownloaded(true);
    setTimeout(() => setBrochureDownloaded(false), 4000);
  };

  return (
    <div>
      {/* 1. HERO */}
      <section className="bg-[#F3F8FA] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0E6B74] mb-3">
              Global Contact &amp; Partner Desk
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2545] leading-tight">
              Get in Touch With TRUSTHERA
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              Whether you are a healthcare provider, global distributor, CDMO
              partner, or patient, our dedicated teams are here to help.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 4 DEPARTMENTAL QUICK-CONTACT CARDS */}
      <section className="bg-white py-12 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Card 1 */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA]/50 p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#0E6B74] flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-[#0B2545]">
                  Corporate &amp; General Inquiries
                </h2>
                <a
                  href="mailto:corporate@trusthera.com"
                  className="inline-block mt-2 text-sm font-semibold text-[#0E6B74] hover:underline"
                >
                  corporate@trusthera.com
                </a>
              </div>
              <p className="mt-3 text-xs text-[#475569]">
                Mon–Sat, 9:00 AM – 6:00 PM IST
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA]/50 p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#0E6B74] flex items-center justify-center mb-4">
                  <Globe2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-[#0B2545]">
                  B2B, Exports &amp; CDMO Desk
                </h2>
                <a
                  href="mailto:partners@trusthera.com"
                  className="inline-block mt-2 text-sm font-semibold text-[#0E6B74] hover:underline"
                >
                  partners@trusthera.com
                </a>
              </div>
              <p className="mt-3 text-xs text-[#475569]">
                Direct dossier &amp; licensing support
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA]/50 p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#0E6B74] flex items-center justify-center mb-4">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-[#0B2545]">
                  Quality &amp; Medical Information
                </h2>
                <a
                  href="mailto:medinfo@trusthera.com"
                  className="inline-block mt-2 text-sm font-semibold text-[#0E6B74] hover:underline"
                >
                  medinfo@trusthera.com
                </a>
              </div>
              <p className="mt-3 text-xs text-[#475569]">
                Technical &amp; product queries
              </p>
            </div>

            {/* Card 4: Pharmacovigilance Safety Quick Link */}
            <div className="rounded-2xl border border-[#D9534F]/35 bg-[#D9534F]/5 p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#D9534F]/25 text-[#D9534F] flex items-center justify-center mb-4">
                  <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-[#0B2545]">
                  Pharmacovigilance (Safety)
                </h2>
                <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                  Report a suspected side effect or adverse drug event
                  confidentially.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('adr')}
                className="mt-4 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D9534F] text-white text-xs font-semibold hover:bg-[#B93E3A] transition-colors cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Go to Report ADR Portal</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO-COLUMN INTERACTIVE CONTACT SECTION */}
      <section id="contact-form" className="bg-white py-16 lg:py-22">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT COLUMN: SMART INQUIRY FORM */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:p-10 shadow-xs">
                <div className="mb-7">
                  <p className="text-xs font-semibold text-[#0E6B74] mb-1">
                    Direct Inquiry Form
                  </p>
                  <h2 className="text-2xl font-bold text-[#0B2545]">
                    Send a Message to Our Team
                  </h2>
                  <p className="text-sm text-[#475569] mt-1">
                    Your inquiry is routed directly to the matching business or
                    medical affairs department.
                  </p>
                </div>

                {ticketId ? (
                  <div
                    role="status"
                    className="py-8 px-4 text-center rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0] space-y-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#0E6B74] text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B2545]">
                        Inquiry Submitted Successfully
                      </h3>
                      <p className="text-sm text-[#475569] mt-1.5 max-w-md mx-auto">
                        Thank you, <strong>{fullName}</strong>. Your{' '}
                        <strong>{inquiryType}</strong> inquiry has been routed
                        to our specialists. Expect a response within 1 business
                        day.
                      </p>
                    </div>
                    <div className="inline-block px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                      Inquiry Reference:{' '}
                      <span className="tabular-nums-mono font-semibold text-[#0B2545]">
                        {ticketId}
                      </span>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTicketId(null);
                          setFullName('');
                          setOrganization('');
                          setEmail('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="px-5 py-2.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#0A535A] transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {error && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-[#D9534F]/10 border border-[#D9534F]/30 text-xs font-medium text-[#B93E3A]"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="ct-name"
                          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                        >
                          Full Name <span className="text-[#D9534F]">*</span>
                        </label>
                        <input
                          id="ct-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Dr. Rohan Verma"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ct-company"
                          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                        >
                          Company / Hospital Name
                        </label>
                        <input
                          id="ct-company"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Apex Health Distributors Pvt. Ltd."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="ct-email"
                          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                        >
                          Email Address <span className="text-[#D9534F]">*</span>
                        </label>
                        <input
                          id="ct-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="rohan.verma@organization.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ct-phone"
                          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                        >
                          Phone Number <span className="text-[#D9534F]">*</span>
                        </label>
                        <input
                          id="ct-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98480 44120"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="ct-country"
                          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                        >
                          Country / Region
                        </label>
                        <select
                          id="ct-country"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                        >
                          <option>India</option>
                          <option>United Arab Emirates</option>
                          <option>Singapore</option>
                          <option>Philippines</option>
                          <option>Vietnam</option>
                          <option>Kenya</option>
                          <option>Nigeria</option>
                          <option>South Africa</option>
                          <option>Brazil / LATAM</option>
                          <option>United Kingdom / EU</option>
                          <option>United States / Canada</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="ct-type"
                          className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                        >
                          Inquiry Type
                        </label>
                        <select
                          id="ct-type"
                          value={inquiryType}
                          onChange={(e) =>
                            setInquiryType(e.target.value as InquiryType)
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:border-[#0E6B74] focus:outline-none"
                        >
                          {INQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ct-message"
                        className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                      >
                        Message &amp; Requirements{' '}
                        <span className="text-[#D9534F]">*</span>
                      </label>
                      <textarea
                        id="ct-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share target molecules, annual volume estimates, territory requirements, or regulatory dossier questions..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:border-[#0E6B74] focus:outline-none resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#0A535A] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Inquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: HEADQUARTERS, INTERACTIVE MAP & BROCHURE */}
            <div className="lg:col-span-5 space-y-6">
              {/* Corporate HQ Card */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA] p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#0E6B74]">
                    Corporate Headquarters &amp; Regional Presence
                  </p>
                  <h2 className="text-xl font-bold text-[#0B2545] mt-1">
                    TRUSTHERA Pharmaceuticals Pvt. Ltd.
                  </h2>
                </div>

                {/* Interactive Styled Map Preview Graphic */}
                <div className="rounded-xl bg-[#0B2545] p-4 border border-[#0B2545] overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] text-slate-300 mb-2">
                    <span className="font-medium text-white">
                      Interactive Facility &amp; Export Network
                    </span>
                    <span className="tabular-nums-mono text-[#1CA39E]">
                      Select Pin
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 360 190"
                    className="w-full h-auto rounded-lg bg-[#091D37]"
                    role="img"
                    aria-label="Interactive regional map showing TRUSTHERA Hyderabad Corporate HQ, Pashamylaram WHO-GMP Plant, Mumbai Export Desk, and APAC Liaison Hub"
                  >
                    {/* Subtle Architectural Coordinate Grid */}
                    <defs>
                      <pattern
                        id="clinicalGrid"
                        width="24"
                        height="24"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="#1E3A5F"
                          strokeWidth="0.6"
                        />
                      </pattern>
                    </defs>
                    <rect width="360" height="190" fill="url(#clinicalGrid)" />

                    {/* Stylized Continental Silhouette (India + APAC Corridor) */}
                    <path
                      d="M 70 42 L 130 34 L 184 54 L 198 92 L 154 150 L 122 158 L 96 116 L 78 86 Z"
                      fill="#12325A"
                      stroke="#1CA39E"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    <path
                      d="M 220 78 L 285 88 L 318 122 L 296 154 L 244 148 L 216 114 Z"
                      fill="#12325A"
                      stroke="#1CA39E"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                    />

                    {/* Export Trade Corridors */}
                    <path
                      d="M 158 110 Q 112 96 90 102"
                      fill="none"
                      stroke="#1CA39E"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 158 110 Q 222 104 274 131"
                      fill="none"
                      stroke="#1CA39E"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <path
                      d="M 158 110 L 136 99"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeOpacity="0.6"
                      strokeWidth="1.2"
                    />

                    {/* Interactive Facility Pins */}
                    {FACILITY_MAP_NODES.map((node) => {
                      const cx = (node.coordinates.x / 100) * 360;
                      const cy = (node.coordinates.y / 100) * 190;
                      const selected = node.id === activeNode.id;
                      return (
                        <g
                          key={node.id}
                          onClick={() => setActiveNodeId(node.id)}
                          className="cursor-pointer"
                        >
                          {selected && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r="13"
                              fill="#1CA39E"
                              fillOpacity="0.25"
                            />
                          )}
                          <circle
                            cx={cx}
                            cy={cy}
                            r={selected ? '6.5' : '5'}
                            fill={selected ? '#1CA39E' : '#FFFFFF'}
                            stroke="#0B2545"
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Node Selector Buttons */}
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    {FACILITY_MAP_NODES.map((node) => {
                      const selected = node.id === activeNode.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setActiveNodeId(node.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-medium transition-colors cursor-pointer truncate ${
                            selected
                              ? 'bg-[#0E6B74] text-white'
                              : 'bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white'
                          }`}
                        >
                          {node.badge}: {node.city.split(',')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Facility Details */}
                <div className="rounded-xl bg-white border border-[#E2E8F0] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0B2545]">
                      {activeNode.name}
                    </h3>
                    <span className="tabular-nums-mono text-[11px] font-semibold text-[#0E6B74]">
                      {activeNode.badge}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-[#475569]">
                    <p className="flex items-start gap-2">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#0E6B74] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {activeNode.address}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock
                        className="w-3.5 h-3.5 text-[#0E6B74] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{activeNode.hours}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Mail
                        className="w-3.5 h-3.5 text-[#0E6B74] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{activeNode.scope}</span>
                    </p>
                  </div>
                </div>

                {/* Download Corporate Brochure CTA */}
                <button
                  type="button"
                  onClick={handleBrochureClick}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#0E6B74] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {brochureDownloaded
                      ? 'Corporate Brochure Downloaded'
                      : 'Download Corporate Brochure'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
