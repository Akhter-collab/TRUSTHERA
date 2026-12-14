import { Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { NavigateOptions, PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B2545] text-slate-200 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white overflow-hidden shrink-0">
                <img
                  src="/assets/aistudio/LOGO_new_ebf734bc.png"
                  alt="TRUSTHERA Logo"
                  className="w-full h-full object-contain scale-[1.45]"
                />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                TRUST<span className="text-[#1CA39E]">HERA</span>
              </span>
            </button>

            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              TRUSTHERA Pharmaceuticals Pvt. Ltd. — Advancing global healthcare
              through innovation, stringent quality assurance, and accessible
              medicines.
            </p>

            <div className="pt-1 text-xs text-slate-400 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>WHO-GMP Compliant</span>
              <span aria-hidden="true">·</span>
              <span>ISO 9001:2015 QMS</span>
              <span aria-hidden="true">·</span>
              <span>GLP Certified Labs</span>
            </div>
          </div>

          {/* Column 1: Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Company Info
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('director')}
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Director&apos;s Message
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quality')}
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Quality Policy &amp; Assurance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('csr')}
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  CSR &amp; ESG
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Careers
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Products & Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Products &amp; Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { productCategory: 'All' })}
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Therapeutic Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('home', { scrollToSection: 'business-model' })
                  }
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Business Model
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'CDMO & Contract Manufacturing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  CDMO &amp; Co-Development
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'International Export / Licensing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  In-Licensing &amp; Out-Licensing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      inquiryType: 'International Export / Licensing',
                      scrollToSection: 'contact-form',
                    })
                  }
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Direct Exporting
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('products', { productCategory: 'General Care' })
                  }
                  className="hover:text-[#1CA39E] transition-colors cursor-pointer text-left"
                >
                  Domestic Generics
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Compliance & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Compliance &amp; Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <button
                type="button"
                onClick={() => onNavigate('adr')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#D9534F]/70 bg-[#D9534F]/10 text-[#F8B4B2] hover:bg-[#D9534F] hover:text-white transition-colors text-xs font-semibold cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Report Adverse Drug Reaction (ADR)</span>
              </button>

              <div className="flex items-start gap-2.5 pt-1">
                <Phone
                  className="w-4 h-4 text-[#1CA39E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-slate-400">
                    24/7 Pharmacovigilance Helpline
                  </p>
                  <p className="text-slate-100 tabular-nums-mono text-xs mt-0.5">
                    +91-40-2348-9900
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#1CA39E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-slate-300">
                  Plot 14B, Biotech Park Phase II, Genome Valley, Hyderabad,
                  Telangana 500078, India
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#1CA39E] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@trusthera.com"
                  className="text-xs text-slate-200 hover:text-[#1CA39E] transition-colors"
                >
                  info@trusthera.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Medical Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 space-y-4">
          <p className="text-xs leading-relaxed text-slate-400 max-w-4xl">
            <span className="font-semibold text-slate-200">
              Medical Disclaimer:
            </span>{' '}
            Product information on this website is intended for healthcare
            professionals and business partners. Always consult a qualified
            physician before using any medication.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>
              Copyright &copy; 2026 TRUSTHERA Pharmaceuticals Pvt. Ltd. All
              Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('quality')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Quality Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('adr')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Pharmacovigilance Notice
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Corporate Desk
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
