/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { DossierModal } from './components/DossierModal';
import { Footer } from './components/Footer';
import { JobModal, TalentPoolModal } from './components/JobModal';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { CsrPage } from './pages/CsrPage';
import { DirectorPage } from './pages/DirectorPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { QualityPage } from './pages/QualityPage';
import { ReportAdrPage } from './pages/ReportAdrPage';
import {
  InquiryType,
  JobListing,
  NavigateOptions,
  PageId,
  Product,
  TherapeuticCategory,
} from './types';

const HASH_TO_PAGE: Record<string, PageId> = {
  '': 'home',
  home: 'home',
  about: 'about',
  products: 'products',
  quality: 'quality',
  director: 'director',
  csr: 'csr',
  'report-adr': 'adr',
  adr: 'adr',
  careers: 'careers',
  contact: 'contact',
};

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#/home',
  about: '#/about',
  products: '#/products',
  quality: '#/quality',
  director: '#/director',
  csr: '#/csr',
  adr: '#/report-adr',
  careers: '#/careers',
  contact: '#/contact',
};

function getPageFromHash(): PageId {
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return HASH_TO_PAGE[cleaned] || 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [productCategory, setProductCategory] =
    useState<TherapeuticCategory>('All');
  const [contactInquiryType, setContactInquiryType] =
    useState<InquiryType>('General Inquiry');

  // Shared Modals
  const [selectedProductForDossier, setSelectedProductForDossier] =
    useState<Product | null>(null);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [talentPoolOpen, setTalentPoolOpen] = useState(false);

  const navigate = useCallback((page: PageId, options?: NavigateOptions) => {
    if (options?.productCategory) {
      setProductCategory(options.productCategory);
    } else if (page === 'products') {
      setProductCategory('All');
    }

    if (options?.inquiryType) {
      setContactInquiryType(options.inquiryType);
    }

    setCurrentPage(page);

    const targetHash = PAGE_TO_HASH[page];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (options?.scrollToSection) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const section = document.getElementById(options.scrollToSection!);
          if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 50);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getPageFromHash();
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'products' && (
          <ProductsPage
            initialCategory={productCategory}
            onRequestDossier={setSelectedProductForDossier}
          />
        )}
        {currentPage === 'quality' && <QualityPage onNavigate={navigate} />}
        {currentPage === 'director' && <DirectorPage onNavigate={navigate} />}
        {currentPage === 'csr' && <CsrPage onNavigate={navigate} />}
        {currentPage === 'adr' && <ReportAdrPage />}
        {currentPage === 'careers' && (
          <CareersPage
            onSelectJob={setSelectedJob}
            onOpenTalentPool={() => setTalentPoolOpen(true)}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            initialInquiryType={contactInquiryType}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Global Interactive Modals */}
      <DossierModal
        product={selectedProductForDossier}
        onClose={() => setSelectedProductForDossier(null)}
      />
      <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      <TalentPoolModal
        open={talentPoolOpen}
        onClose={() => setTalentPoolOpen(false)}
      />
    </div>
  );
}
