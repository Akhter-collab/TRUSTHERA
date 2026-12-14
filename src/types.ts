export type PageId =
  | 'home'
  | 'about'
  | 'products'
  | 'quality'
  | 'director'
  | 'csr'
  | 'adr'
  | 'careers'
  | 'contact';

export type TherapeuticCategory =
  | 'All'
  | 'General Care'
  | 'Cardiology'
  | 'Diabetology'
  | 'Anti-Infectives'
  | 'Gastroenterology';

export type DosageForm =
  | 'All'
  | 'Tablets'
  | 'Capsules'
  | 'Oral Liquids'
  | 'Injectables';

export interface Product {
  id: string;
  brandName: string;
  genericComposition: string;
  dosageForm: Exclude<DosageForm, 'All'>;
  therapeuticClass: Exclude<TherapeuticCategory, 'All'>;
  packaging: string;
  shelfLife: string;
  dossierFormat: string;
  clinicalSummary: string;
  storageCondition: string;
}

export type JobDepartment =
  | 'All Roles'
  | 'R&D & Formulation'
  | 'Quality Assurance & QC'
  | 'Regulatory Affairs'
  | 'Sales & Business Development'
  | 'Manufacturing';

export interface JobListing {
  id: string;
  title: string;
  department: Exclude<JobDepartment, 'All Roles'>;
  location: string;
  experience: string;
  employmentType: string;
  code: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
}

export type InquiryType =
  | 'Distributorship / Franchise'
  | 'CDMO & Contract Manufacturing'
  | 'International Export / Licensing'
  | 'Product & Pricing Inquiry'
  | 'General Inquiry';

export interface NavigateOptions {
  productCategory?: TherapeuticCategory;
  inquiryType?: InquiryType;
  scrollToSection?: string;
}

export interface SubmissionRecord {
  id: string;
  type: 'ADR' | 'DOSSIER' | 'CAREER' | 'CONTACT' | 'TALENT';
  summary: string;
  createdAt: string;
}
