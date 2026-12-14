import { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  Filter,
  Package,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  DOSAGE_FORMS,
  PRODUCTS_CATALOG,
  THERAPEUTIC_CATEGORIES,
} from '../data/pharmaData';
import { DosageForm, Product, TherapeuticCategory } from '../types';

interface ProductsPageProps {
  initialCategory?: TherapeuticCategory;
  onRequestDossier: (product: Product) => void;
}

export function ProductsPage({
  initialCategory = 'All',
  onRequestDossier,
}: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<TherapeuticCategory>(initialCategory);
  const [selectedDosage, setSelectedDosage] = useState<DosageForm>('All');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS_CATALOG.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.therapeuticClass === selectedCategory;
      const matchesDosage =
        selectedDosage === 'All' || item.dosageForm === selectedDosage;
      const matchesQuery =
        !query ||
        item.brandName.toLowerCase().includes(query) ||
        item.genericComposition.toLowerCase().includes(query) ||
        item.therapeuticClass.toLowerCase().includes(query);
      return matchesCategory && matchesDosage && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedDosage]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedDosage !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDosage('All');
  };

  return (
    <div>
      {/* HERO */}
      <section className="bg-[#F3F8FA] border-b border-[#E2E8F0] py-14 lg:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#0E6B74] mb-2">
                Therapeutic Portfolio &amp; Dossier Index
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2545] leading-tight">
                Products &amp; Therapeutic Formulations
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Explore TRUSTHERA&apos;s WHO-GMP manufactured formulations
                available for domestic distribution, institutional tenders,
                out-licensing, and international CTD/ACTD registration.
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E2E8F0]">
              <div>
                <p className="tabular-nums-mono text-2xl font-bold text-[#0B2545]">
                  {PRODUCTS_CATALOG.length}
                </p>
                <p className="text-xs text-[#475569]">Featured Core SKUs</p>
              </div>
              <div className="h-9 w-px bg-[#E2E8F0]" aria-hidden="true" />
              <div>
                <p className="tabular-nums-mono text-2xl font-bold text-[#0E6B74]">
                  CTD / ACTD
                </p>
                <p className="text-xs text-[#475569]">Dossier Packages Ready</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR & CATALOG */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Search & Filter Controls */}
          <div className="rounded-2xl bg-[#F3F8FA] border border-[#E2E8F0] p-5 lg:p-6 space-y-5 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Search by Molecule / Brand */}
              <div className="lg:col-span-6 relative">
                <Search
                  className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by brand name or generic molecule (e.g., Telmisartan, Meropenem)..."
                  aria-label="Search products by brand or molecule"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#0F172A] placeholder:text-[#475569]/70 focus:border-[#0E6B74] focus:outline-none"
                />
              </div>

              {/* Dosage Form Selector */}
              <div className="lg:col-span-6 flex flex-wrap items-center gap-2 lg:justify-end">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] mr-1">
                  <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dosage Form:</span>
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#E2E8F0]">
                  {DOSAGE_FORMS.map((form) => {
                    const active = selectedDosage === form;
                    return (
                      <button
                        key={form}
                        type="button"
                        onClick={() => setSelectedDosage(form)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#0E6B74] text-white'
                            : 'text-[#475569] hover:text-[#0B2545] hover:bg-[#F3F8FA]'
                        }`}
                      >
                        {form}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Therapeutic Category Tabs */}
            <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Therapeutic Category Filter"
                className="flex flex-wrap items-center gap-1.5"
              >
                {THERAPEUTIC_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#0E6B74]/40 hover:text-[#0B2545]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="tabular-nums-mono text-xs text-[#475569]">
                  Showing {filteredProducts.length} of {PRODUCTS_CATALOG.length}{' '}
                  formulations
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E6B74] hover:text-[#0B2545] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F3F8FA]/60 py-16 px-6 text-center">
              <p className="text-base font-bold text-[#0B2545]">
                No formulations matched your current filters
              </p>
              <p className="text-sm text-[#475569] mt-1.5 max-w-md mx-auto">
                Try clearing your molecule search or selecting &ldquo;All&rdquo;
                under Therapeutic Category and Dosage Form.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E6B74] text-white text-sm font-semibold hover:bg-[#0A535A] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col justify-between transition-all duration-150 hover:border-[#0E6B74]/50 hover:shadow-sm"
                >
                  <div>
                    {/* Quiet Unboxed Clinical Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#475569] mb-3">
                      <span className="font-semibold text-[#0E6B74]">
                        {product.therapeuticClass}{' '}
                        <span aria-hidden="true" className="text-[#CBD5E1]">
                          /
                        </span>{' '}
                        {product.dosageForm}
                      </span>
                      <span className="tabular-nums-mono text-[11px] text-[#475569]">
                        {product.dossierFormat}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-[#0B2545]">
                      {product.brandName}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#0E6B74]">
                      {product.genericComposition}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {product.clinicalSummary}
                    </p>

                    {/* Technical Spec Matrix */}
                    <dl className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-2 text-xs">
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-[#475569] inline-flex items-center gap-1.5 shrink-0">
                          <Package
                            className="w-3.5 h-3.5 text-[#0E6B74]"
                            aria-hidden="true"
                          />
                          <span>Packaging</span>
                        </dt>
                        <dd className="tabular-nums-mono font-medium text-[#0F172A] text-right">
                          {product.packaging}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-[#475569] inline-flex items-center gap-1.5 shrink-0">
                          <ShieldCheck
                            className="w-3.5 h-3.5 text-[#0E6B74]"
                            aria-hidden="true"
                          />
                          <span>Shelf Life</span>
                        </dt>
                        <dd className="tabular-nums-mono font-medium text-[#0F172A] text-right">
                          {product.shelfLife}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => onRequestDossier(product)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#F3F8FA] text-[#0E6B74] border border-[#0E6B74]/25 hover:bg-[#0E6B74] hover:text-white hover:border-[#0E6B74] transition-colors duration-150 cursor-pointer"
                    >
                      <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Request Product Dossier / Quote</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Prescribing Notice */}
          <p className="mt-10 text-xs text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-6">
            Note: The therapeutic portfolio above represents core commercialized
            formulations. Additional strengths, custom co-developed molecules,
            and region-specific pack configurations are available upon inquiry
            with our Regulatory &amp; Commercial Desk.
          </p>
        </div>
      </section>
    </div>
  );
}
