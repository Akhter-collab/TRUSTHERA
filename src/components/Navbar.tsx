import { useState } from 'react';
import { Menu, ShieldAlert, X } from 'lucide-react';
import { NavigateOptions, PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'quality', label: 'Quality & R&D' },
  { id: 'director', label: "Director's Message" },
  { id: 'csr', label: 'Social (CSR)' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact Us' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId, options?: NavigateOptions) => {
    setMobileOpen(false);
    onNavigate(page, options);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 rounded-md"
          aria-label="TRUSTHERA Pharmaceuticals Home"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg overflow-hidden shrink-0 transition-transform duration-150 group-hover:scale-[1.04]">
            <img
              src="/assets/aistudio/LOGO_new_ebf734bc.png"
              alt="TRUSTHERA Logo"
              className="w-full h-full object-contain scale-[1.55] mix-blend-multiply"
            />
          </span>
          <span className="text-[19px] font-bold tracking-tight text-[#0B2545]">
            TRUST<span className="text-[#0E6B74]">HERA</span>
          </span>
        </button>

        {/* Center: Primary Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#0E6B74]'
                    : 'text-[#475569] hover:text-[#0B2545]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0E6B74] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Action Buttons + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('adr')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-semibold border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'adr'
                ? 'bg-[#D9534F] text-white border-[#D9534F]'
                : 'border-[#D9534F]/60 text-[#D9534F] hover:bg-[#D9534F] hover:text-white hover:border-[#D9534F]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Report ADR</span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleNavClick('contact', {
                inquiryType: 'CDMO & Contract Manufacturing',
                scrollToSection: 'contact-form',
              })
            }
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-xl text-[13px] font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Partner With Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E2E8F0] text-[#0B2545] hover:bg-[#F3F8FA] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-[#E2E8F0] shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F3F8FA] text-[#0E6B74] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B2545]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleNavClick('adr')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#D9534F] text-[#D9534F] hover:bg-[#D9534F] hover:text-white transition-colors cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>Report ADR</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  handleNavClick('contact', {
                    inquiryType: 'CDMO & Contract Manufacturing',
                    scrollToSection: 'contact-form',
                  })
                }
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#0E6B74] text-white hover:bg-[#0A535A] transition-colors cursor-pointer"
              >
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
