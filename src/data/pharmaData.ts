import {
  DosageForm,
  JobDepartment,
  JobListing,
  Product,
  SubmissionRecord,
  TherapeuticCategory,
} from '../types';

export const ASSETS = {
  heroMolecular: '/src/assets/images/hero_molecular_helix_1796757309086.jpg',
  labFormulation: '/src/assets/images/lab_formulation_rd_1796757310061.jpg',
  gmpFacility: '/src/assets/images/pharma_gmp_facility_1796757307174.jpg',
  qcTesting: '/src/assets/images/clinical_quality_testing_1796757308738.jpg',
  directorPortrait: '/src/assets/images/executive_director_portrait_1796757314212.jpg',
  csrCommunity: '/src/assets/images/csr_community_healthcare_1796757310078.jpg',
} as const;

export const THERAPEUTIC_CATEGORIES: TherapeuticCategory[] = [
  'All',
  'General Care',
  'Cardiology',
  'Diabetology',
  'Anti-Infectives',
  'Gastroenterology',
];

export const DOSAGE_FORMS: DosageForm[] = [
  'All',
  'Tablets',
  'Capsules',
  'Oral Liquids',
  'Injectables',
];

export const HOME_THERAPEUTIC_DIVISIONS = [
  {
    id: 'general-care',
    title: 'General Care & Wellness',
    targetCategory: 'General Care' as TherapeuticCategory,
    description:
      'Evidence-backed antipyretics, analgesics, and respiratory therapies formulated for consistent bioavailability in primary clinical practice.',
    countLabel: '24+ Formulations',
    keyFormats: 'Tablets · Oral Liquids',
  },
  {
    id: 'cardio-metabolic',
    title: 'Cardiovascular & Metabolic',
    targetCategory: 'Cardiology' as TherapeuticCategory,
    description:
      'Precision fixed-dose combinations for hypertension, dyslipidemia, and glycemic control designed for long-term patient adherence.',
    countLabel: '32+ Formulations',
    keyFormats: 'Sustained-Release Tablets',
  },
  {
    id: 'anti-infectives',
    title: 'Anti-Infectives & Critical Care',
    targetCategory: 'Anti-Infectives' as TherapeuticCategory,
    description:
      'Broad-spectrum oral antimicrobials and sterile hospital injectables manufactured under rigorous contamination-control protocols.',
    countLabel: '28+ Formulations',
    keyFormats: 'Tablets · Sterile Vials',
  },
  {
    id: 'nutra-specialty',
    title: 'Nutraceuticals & Specialty Formulations',
    targetCategory: 'Gastroenterology' as TherapeuticCategory,
    description:
      'Targeted gastro-protective proton pump inhibitors, enteric-coated micro-pellets, and bioavailable micronutrient complexes.',
    countLabel: '18+ Formulations',
    keyFormats: 'Enteric Capsules · Suspensions',
  },
];

export const PRODUCTS_CATALOG: Product[] = [
  {
    id: 'tt-card-01',
    brandName: 'Telsart-AM 40/5',
    genericComposition: 'Telmisartan 40 mg + Amlodipine 5 mg',
    dosageForm: 'Tablets',
    therapeuticClass: 'Cardiology',
    packaging: '10×10 Alu-Alu Blister',
    shelfLife: '36 Months',
    dossierFormat: 'CTD / ACTD Ready',
    clinicalSummary:
      'Dual-mechanism antihypertensive film-coated tablet providing 24-hour systolic and diastolic blood pressure control.',
    storageCondition: 'Store below 30°C, protected from moisture.',
  },
  {
    id: 'tt-card-02',
    brandName: 'RosuThera 10',
    genericComposition: 'Rosuvastatin Calcium IP eq. to Rosuvastatin 10 mg',
    dosageForm: 'Tablets',
    therapeuticClass: 'Cardiology',
    packaging: '10×15 Alu-Alu Strip',
    shelfLife: '24 Months',
    dossierFormat: 'CTD Module 1–5',
    clinicalSummary:
      'High-potency HMG-CoA reductase inhibitor indicated for primary hypercholesterolemia and cardiovascular risk reduction.',
    storageCondition: 'Store in a cool, dry place below 25°C.',
  },
  {
    id: 'tt-diab-01',
    brandName: 'GlycoTrust-M SR',
    genericComposition: 'Sitagliptin 50 mg + Metformin HCl 500 mg (Sustained Release)',
    dosageForm: 'Tablets',
    therapeuticClass: 'Diabetology',
    packaging: '10×10 Alu-Alu Blister',
    shelfLife: '24 Months',
    dossierFormat: 'CTD / ACTD Ready',
    clinicalSummary:
      'DPP-4 inhibitor paired with extended-release biguanide for improved postprandial glycemic stability with reduced GI irritation.',
    storageCondition: 'Store below 30°C in original moisture-barrier pack.',
  },
  {
    id: 'tt-diab-02',
    brandName: 'DapaThera 10',
    genericComposition: 'Dapagliflozin Propanediol Monohydrate eq. to 10 mg',
    dosageForm: 'Tablets',
    therapeuticClass: 'Diabetology',
    packaging: '10×14 PVC/PVDC Blister',
    shelfLife: '36 Months',
    dossierFormat: 'CTD Ready',
    clinicalSummary:
      'Selective SGLT2 inhibitor offering insulin-independent glycemic reduction alongside cardio-renal protective benefits.',
    storageCondition: 'Store below 30°C.',
  },
  {
    id: 'tt-anti-01',
    brandName: 'CefuThera-SB 1.5g',
    genericComposition: 'Cefoperazone 1000 mg + Sulbactam 500 mg (Sterile Powder)',
    dosageForm: 'Injectables',
    therapeuticClass: 'Anti-Infectives',
    packaging: 'Single 20 mL USP Type-I Glass Vial + WFI',
    shelfLife: '24 Months',
    dossierFormat: 'CTD / COPP Available',
    clinicalSummary:
      'Beta-lactamase-stable broad-spectrum injectable cephalosporin designed for critical hospital respiratory and intra-abdominal infections.',
    storageCondition: 'Store below 25°C; protect from light.',
  },
  {
    id: 'tt-anti-02',
    brandName: 'ClavTrust 625',
    genericComposition: 'Amoxicillin Trihydrate 500 mg + Potassium Clavulanate 125 mg',
    dosageForm: 'Tablets',
    therapeuticClass: 'Anti-Infectives',
    packaging: '10×6 Alu-Alu Desiccant Strip',
    shelfLife: '24 Months',
    dossierFormat: 'CTD / ACTD Ready',
    clinicalSummary:
      'Moisture-shielded beta-lactam/beta-lactamase inhibitor combination engineered for reliable dissolution and stability in Zone IVb climates.',
    storageCondition: 'Store strictly below 25°C in dry conditions.',
  },
  {
    id: 'tt-anti-03',
    brandName: 'MeroTrust 1g IV',
    genericComposition: 'Meropenem Trihydrate eq. to Anhydrous Meropenem 1000 mg',
    dosageForm: 'Injectables',
    therapeuticClass: 'Anti-Infectives',
    packaging: '30 mL Clear Glass Vial with Flip-Off Seal',
    shelfLife: '36 Months',
    dossierFormat: 'CTD Module 1–5',
    clinicalSummary:
      'Carbapenem sterile intravenous formulation manufactured in dedicated ISO Class 5 aseptic filling suites for intensive care settings.',
    storageCondition: 'Store below 30°C; reconstitute before IV infusion.',
  },
  {
    id: 'tt-gast-01',
    brandName: 'PantoThera-DSR',
    genericComposition: 'Pantoprazole Sodium 40 mg (EC) + Domperidone 30 mg (SR)',
    dosageForm: 'Capsules',
    therapeuticClass: 'Gastroenterology',
    packaging: '10×10 Alu-Alu Blister',
    shelfLife: '24 Months',
    dossierFormat: 'CTD / ACTD Ready',
    clinicalSummary:
      'Biphasic multi-unit pellet capsule combining enteric-coated acid suppression with sustained-release prokinetic relief for GERD.',
    storageCondition: 'Store below 25°C, away from direct sunlight.',
  },
  {
    id: 'tt-gast-02',
    brandName: 'SucraCalm-O',
    genericComposition: 'Sucralfate 1000 mg + Oxetacaine 20 mg per 10 mL',
    dosageForm: 'Oral Liquids',
    therapeuticClass: 'Gastroenterology',
    packaging: '200 mL Amber PET Bottle with Measuring Cap',
    shelfLife: '24 Months',
    dossierFormat: 'ACTD / Export Ready',
    clinicalSummary:
      'Mucosal-protective suspension with rapid topical soothing action for erosive gastritis, peptic ulcers, and reflux esophagitis.',
    storageCondition: 'Store below 30°C; shake well prior to administration.',
  },
  {
    id: 'tt-gen-01',
    brandName: 'TheraMox-PD Oral',
    genericComposition: 'Paracetamol 250 mg + Phenylephrine 5 mg + Chlorpheniramine 2 mg / 5 mL',
    dosageForm: 'Oral Liquids',
    therapeuticClass: 'General Care',
    packaging: '60 mL Amber Glass Bottle with Dropper',
    shelfLife: '24 Months',
    dossierFormat: 'ACTD Ready',
    clinicalSummary:
      'Pediatric-calibrated sugar-free symptomatic relief suspension formulated for predictable fever reduction and upper respiratory comfort.',
    storageCondition: 'Store below 30°C; keep tightly closed.',
  },
  {
    id: 'tt-gen-02',
    brandName: 'NeuroThera-D3 Forte',
    genericComposition: 'Methylcobalamin 1500 mcg + Alpha Lipoic Acid 100 mg + Vitamin D3 1000 IU',
    dosageForm: 'Capsules',
    therapeuticClass: 'General Care',
    packaging: '10×10 Alu-Alu Soft/Hard Cap Strip',
    shelfLife: '24 Months',
    dossierFormat: 'Export Dossier Ready',
    clinicalSummary:
      'High-bioavailability neurotropic and micronutrient formulation supporting peripheral nerve recovery and metabolic wellness.',
    storageCondition: 'Store below 25°C, protected from light and humidity.',
  },
];

export const HOME_FAQS = [
  {
    id: 'faq-1',
    question: 'What is TRUSTHERA Pharmaceuticals?',
    answer:
      'TRUSTHERA Pharmaceuticals Pvt. Ltd. is an integrated pharmaceutical and life-sciences company headquartered in Genome Valley, Hyderabad, India. We develop, manufacture, and export high-efficacy finished dosage formulations across cardiovascular, metabolic, anti-infective, gastroenterology, and general care therapies—combining WHO-GMP manufacturing rigor with accessible pricing for global healthcare systems.',
  },
  {
    id: 'faq-2',
    question: 'Who can partner with TRUSTHERA (Distributors, Hospitals, CDMO Clients)?',
    answer:
      'We collaborate with domestic pharmaceutical distributors, institutional hospital procurement networks, international importers, regional marketing authorization holders (MAHs), and global pharma companies seeking out-licensing or end-to-end CDMO and co-development services from pilot batches to commercial scale.',
  },
  {
    id: 'faq-3',
    question: 'What quality standards and certifications do your manufacturing facilities follow?',
    answer:
      'All TRUSTHERA manufacturing lines operate under WHO-GMP (World Health Organization Good Manufacturing Practice) guidelines and an ISO 9001:2015 certified Quality Management System. Our analytical laboratories adhere to Good Laboratory Practices (GLP), ICH Q1A(R2) Zone IVb stability protocols, and full 21 CFR Part 11-aligned electronic batch documentation.',
  },
  {
    id: 'faq-4',
    question: 'How can international partners request product dossiers (CTD/ACTD) or export quotes?',
    answer:
      'International partners can browse our Therapeutic Portfolio and click "Request Product Dossier / Quote" on any formulation, or contact our B2B & Exports Desk directly at partners@trusthera.com. Our Regulatory Affairs team provides complete CTD and ACTD Module 1–5 documentation, COPP/FSC support, and Zone IVa/IVb stability packages.',
  },
  {
    id: 'faq-5',
    question: 'How do patients or healthcare professionals report an Adverse Drug Reaction (ADR)?',
    answer:
      'Patient safety is our highest institutional responsibility. Healthcare professionals, patients, or caregivers can submit a confidential report immediately through our dedicated Report ADR Pharmacovigilance Portal on this website, email pv@trusthera.com, or call our 24/7 Pharmacovigilance Helpline at +91-40-2348-9900.',
  },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity & Ethics',
    description:
      'Unwavering adherence to clinical transparency, ethical marketing practices, and honest scientific data across every stakeholder relationship.',
  },
  {
    number: '02',
    title: 'Patient-Centricity',
    description:
      'Every formulation decision—from excipient selection to blister stability—begins with the patient’s safety, comfort, and therapeutic outcome.',
  },
  {
    number: '03',
    title: 'Quality Excellence',
    description:
      'Building quality into the product by design (QbD), validated through multi-stage in-process controls and zero-defect release standards.',
  },
  {
    number: '04',
    title: 'Innovation & Collaboration',
    description:
      'Advancing modified-release platforms and co-development partnerships with clinicians, researchers, and global distribution leaders.',
  },
  {
    number: '05',
    title: 'Regulatory Compliance',
    description:
      'Audit-ready operations aligned with WHO-GMP, ICH guidelines, and national pharmacovigilance frameworks across all export territories.',
  },
  {
    number: '06',
    title: 'Sustainable Growth',
    description:
      'Responsible solvent recovery, zero-liquid-discharge water stewardship, and recyclable secondary packaging across manufacturing units.',
  },
  {
    number: '07',
    title: 'Global Accessibility',
    description:
      'Bridging affordability gaps so essential chronic and acute therapies reach both metropolitan hospitals and underserved communities.',
  },
];

export const QUALITY_PILLARS = [
  {
    id: 'who-gmp',
    code: 'QA-01',
    title: 'WHO-GMP Standards',
    metric: '100% Audit-Ready',
    description:
      'Unidirectional material and personnel flow, ISO Class 8 cleanroom suites, HEPA-filtered HVAC zoning, and validated sanitization cycles across oral solid and sterile lines.',
    highlights: [
      'Segregated beta-lactam and non-beta-lactam manufacturing blocks',
      'Validated automated HVAC differential pressure monitoring',
      'Periodic mock audits aligned with WHO TRS 986 & PIC/S expectations',
    ],
  },
  {
    id: 'iso-9001',
    code: 'QA-02',
    title: 'ISO 9001:2015 Quality Management',
    metric: 'QMS Certified',
    description:
      'Structured Quality Management System governing supplier qualification, CAPA closure timelines, change control governance, and management quality reviews.',
    highlights: [
      'Risk-based vendor auditing for all APIs and primary packaging',
      'Digital Document Management System (DMS) with version control',
      'Annual Product Quality Reviews (APQR) for every commercial SKU',
    ],
  },
  {
    id: 'glp',
    code: 'QA-03',
    title: 'Good Laboratory Practices (GLP)',
    metric: 'ALCOA+ Data Integrity',
    description:
      'Dedicated Chemical, Instrumental, and Microbiology QC labs equipped with validated HPLC, UPLC, UV-Vis spectrophotometers, and dissolution apparatus.',
    highlights: [
      'Audit-trailed chromatography software with strict role permissions',
      'Endotoxin (LAL), sterility, and bioburden testing in Grade A isolators',
      'Method transfer and full analytical method validation per ICH Q2(R1)',
    ],
  },
  {
    id: 'stability',
    code: 'QA-04',
    title: 'Stability & Analytical Testing',
    metric: 'ICH Zone IVa & IVb',
    description:
      'Walk-in precision stability chambers supporting real-time, intermediate, and accelerated photostability studies for tropical and temperate export markets.',
    highlights: [
      '30°C / 75% RH long-term Zone IVb studies for emerging markets',
      '40°C / 75% RH accelerated impurity profiling and assay tracking',
      'Dissolution profile comparison (f1/f2 similarity) against innovator references',
    ],
  },
  {
    id: 'traceability',
    code: 'QA-05',
    title: 'End-to-End Batch Traceability',
    metric: 'GS1 2D Serialization',
    description:
      'Complete genealogy from incoming API lot release through granulation, compression, blister sealing, and secondary aggregation with rapid recall readiness.',
    highlights: [
      'Unique batch-to-carton 2D DataMatrix serialization for export compliance',
      'Retained control samples archived for shelf-life + 12 months',
      '24-hour mock-recall verification drills conducted semi-annually',
    ],
  },
];

export const CTD_MODULES = [
  {
    module: 'Module 1',
    name: 'Administrative & Regional Information',
    details:
      'Region-specific application forms, Certificate of Pharmaceutical Product (COPP), Free Sale Certificates, SmPC/PIL artwork, and GMP manufacturing licenses.',
  },
  {
    module: 'Module 2',
    name: 'Common Technical Document Summaries',
    details:
      'Quality Overall Summary (QOS), Non-Clinical Overview, and Clinical Overview authored by experienced medical writers and regulatory pharmacists.',
  },
  {
    module: 'Module 3',
    name: 'Quality (CMC Documentation)',
    details:
      'Complete Drug Substance (DMF/CEP cross-reference) and Drug Product development pharmaceutics, batch manufacturing formula, process validation, and Zone IVb stability data.',
  },
  {
    module: 'Module 4',
    name: 'Non-Clinical Study Reports',
    details:
      'Literature-backed pharmacology, pharmacokinetics, and toxicology dossiers aligned with national regulatory agency bibliographic requirements.',
  },
  {
    module: 'Module 5',
    name: 'Clinical & Bioequivalence Reports',
    details:
      'Biowaiver justifications (BCS Class I/III) and accredited CRO bioequivalence (BE) study reports demonstrating therapeutic equivalence.',
  },
];

export const JOB_DEPARTMENTS: JobDepartment[] = [
  'All Roles',
  'R&D & Formulation',
  'Quality Assurance & QC',
  'Regulatory Affairs',
  'Sales & Business Development',
  'Manufacturing',
];

export const JOB_OPENINGS: JobListing[] = [
  {
    id: 'job-01',
    code: 'TT-RD-204',
    title: 'Senior Formulation Scientist – NDDS',
    department: 'R&D & Formulation',
    location: 'Genome Valley, Hyderabad',
    experience: '5–8 Years',
    employmentType: 'Full-Time · On-Site',
    summary:
      'Lead formulation design and technology transfer of modified-release oral solid dosages, bilayer tablets, and multi-unit pellet systems (MUPS) for regulated and semi-regulated markets.',
    responsibilities: [
      'Design Quality-by-Design (QbD) formulation experiments for sustained-release tablets and enteric-coated capsules.',
      'Conduct excipient compatibility, prototype optimization, and comparative dissolution profiling against Reference Listed Drugs (RLDs).',
      'Prepare Product Development Reports (PDR) and oversee scale-up and exhibit batch execution at our WHO-GMP manufacturing plant.',
      'Collaborate with Analytical R&D and Regulatory Affairs to address technical deficiency queries from international agencies.',
    ],
    qualifications: [
      'M.Pharm (Pharmaceutics) or Ph.D. in Pharmaceutical Sciences from a recognized institution.',
      'Minimum 5 years of hands-on formulation experience with NDDS, bilayer tablets, or pelletization technologies.',
      'Strong command of ICH Q8/Q9/Q10 principles, DoE statistical software, and CTD Module 3.2.P.2 authoring.',
    ],
  },
  {
    id: 'job-02',
    code: 'TT-QA-118',
    title: 'Quality Assurance Manager (WHO-GMP)',
    department: 'Quality Assurance & QC',
    location: 'Pashamylaram Plant, Hyderabad',
    experience: '7–10 Years',
    employmentType: 'Full-Time · On-Site',
    summary:
      'Oversee plant-wide Quality Management Systems, batch release compliance, regulatory audit readiness, and continuous GMP improvement across oral solid and sterile packaging suites.',
    responsibilities: [
      'Manage QMS workflows including deviations, OOS/OOT investigations, CAPA effectiveness verification, and change controls.',
      'Lead internal self-inspections and host external audits from WHO-GMP, national regulators, and CDMO partner QA teams.',
      'Review and approve Master Batch Manufacturing Records (BMR/BPR), validation protocols (IQ/OQ/PQ), and Annual Product Quality Reviews.',
      'Mentor IPQA officers and enforce ALCOA+ data integrity practices across manufacturing and warehousing.',
    ],
    qualifications: [
      'B.Pharm or M.Pharm with 7+ years of progressive Quality Assurance leadership in WHO-GMP certified facilities.',
      'Demonstrated track record of successfully facing international regulatory inspections (WHO, PIC/S, EU-GMP, or RoW MOH).',
      'Deep fluency in ISO 9001:2015, EU Annex 11 / 21 CFR Part 11 compliance, and root-cause analysis methodologies.',
    ],
  },
  {
    id: 'job-03',
    code: 'TT-RA-309',
    title: 'Regulatory Affairs Executive – Export Dossiers',
    department: 'Regulatory Affairs',
    location: 'Genome Valley, Hyderabad',
    experience: '3–6 Years',
    employmentType: 'Full-Time · Hybrid',
    summary:
      'Compile, review, and manage CTD and ACTD product registration dossiers for Southeast Asia, Africa, MENA, and Latin American health authorities.',
    responsibilities: [
      'Prepare and submit high-quality CTD/ACTD dossiers (Modules 1–5) for new marketing authorizations, variations, and renewals.',
      'Coordinate with R&D, QC, and Production to collate stability reports, validation batches, and DMF open parts.',
      'Track regulatory query timelines and draft clear, scientifically defensible technical responses for MOH reviewers.',
      'Maintain up-to-date country-specific labeling, SmPC, artwork, and COPP/FSC legalizations.',
    ],
    qualifications: [
      'B.Pharm / M.Pharm (Regulatory Affairs preferred) with 3–6 years of international export dossier experience.',
      'Working knowledge of ASEAN ACTD, East African Community (EAC), and GCC/MENA registration pathways.',
      'Meticulous attention to technical detail and proficiency with eCTD publishing tools.',
    ],
  },
  {
    id: 'job-04',
    code: 'TT-BD-412',
    title: 'Area Business Manager – Pharma Sales',
    department: 'Sales & Business Development',
    location: 'Mumbai / Bengaluru / Delhi NCR',
    experience: '4–7 Years',
    employmentType: 'Full-Time · Field & Regional',
    summary:
      'Drive ethical prescription growth and institutional hospital partnerships for TRUSTHERA’s Cardiovascular, Diabetology, and Critical Care portfolios across assigned territories.',
    responsibilities: [
      'Build trusted scientific engagement with cardiologists, diabetologists, physicians, and hospital pharmacy committees.',
      'Lead and coach a team of Territory Business Executives to achieve monthly primary and secondary sales objectives.',
      'Manage regional stockist relationships, hospital rate-contract participation, and CME scientific symposiums.',
      'Provide structured market intelligence on competitor launches, prescriber feedback, and formulary opportunities.',
    ],
    qualifications: [
      'B.Pharm or B.Sc. (Life Sciences); MBA in Pharmaceutical Management is an added advantage.',
      '4+ years of pharmaceutical sales experience with at least 2 years managing chronic therapy territories.',
      'Strong clinical product articulation, ethical selling standards, and proven territory expansion record.',
    ],
  },
  {
    id: 'job-05',
    code: 'TT-AR-215',
    title: 'Analytical R&D Chemist',
    department: 'R&D & Formulation',
    location: 'Genome Valley, Hyderabad',
    experience: '2–5 Years',
    employmentType: 'Full-Time · On-Site',
    summary:
      'Develop and validate stability-indicating chromatographic methods (HPLC/UPLC) and dissolution testing protocols supporting new generic and NDDS formulation pipelines.',
    responsibilities: [
      'Develop stability-indicating assay, related substances, and residual solvent methods using HPLC, UPLC, and GC.',
      'Execute forced degradation studies, method validation per ICH Q2(R1), and analytical method transfer to plant QC.',
      'Perform routine stability sample analysis and comparative dissolution testing across multimedia pH buffers.',
      'Maintain calibrated analytical instruments and contemporaneous electronic laboratory documentation.',
    ],
    qualifications: [
      'M.Sc. (Analytical Chemistry / Organic Chemistry) or M.Pharm (Pharmaceutical Analysis).',
      '2–5 years of hands-on operation of Empower / Chromeleon chromatography data systems.',
      'Solid understanding of USP/BP/IP pharmacopoeial monographs and impurity qualification thresholds.',
    ],
  },
  {
    id: 'job-06',
    code: 'TT-PV-105',
    title: 'Pharmacovigilance Associate',
    department: 'Manufacturing',
    location: 'Genome Valley, Hyderabad',
    experience: '2–4 Years',
    employmentType: 'Full-Time · On-Site',
    summary:
      'Support global drug safety monitoring, Individual Case Safety Report (ICSR) processing, MedDRA coding, and aggregate safety reporting aligned with PvPI and GVP guidelines.',
    responsibilities: [
      'Perform intake, triage, medical coding (MedDRA / WHO-DD), and seriousness assessment for spontaneous ADR reports.',
      'Draft clinical narratives and coordinate follow-up outreach with reporting healthcare professionals and patients.',
      'Assist the QPPV in preparing Periodic Safety Update Reports (PSURs/PBRERs) and weekly medical literature screening.',
      'Maintain strict regulatory submission timelines and audit-ready Pharmacovigilance System Master File (PSMF) logs.',
    ],
    qualifications: [
      'Pharm.D, B.Pharm, M.Pharm, or Life Sciences graduate with formal training in Pharmacovigilance.',
      '2+ years of hands-on ICSR case processing experience using safety databases and E2B(R3) standards.',
      'High clinical empathy, precision writing skills, and strict adherence to patient data confidentiality.',
    ],
  },
];

export const FACILITY_MAP_NODES = [
  {
    id: 'hq-hyderabad',
    name: 'Corporate HQ & R&D Center',
    city: 'Genome Valley, Hyderabad',
    coordinates: { x: 44, y: 58 },
    address: 'Plot 14B, Biotech Park Phase II, Genome Valley, Hyderabad, Telangana 500078, India',
    hours: 'Mon–Sat, 9:00 AM – 6:00 PM IST',
    scope: 'Executive Leadership, NDDS Formulation Labs, Analytical R&D, Regulatory Affairs & Pharmacovigilance Center',
    badge: 'Headquarters',
  },
  {
    id: 'mfg-pashamylaram',
    name: 'WHO-GMP Manufacturing Unit I',
    city: 'Pashamylaram, Telangana',
    coordinates: { x: 38, y: 52 },
    address: 'Survey No. 88, Industrial Pharma Park, Pashamylaram, Sangareddy 502307, India',
    hours: '24/7 Validated Production Shifts',
    scope: 'Oral Solid Dosages (Tablets, MUPS Capsules), Oral Liquids & Dedicated Sterile Injectable Suites',
    badge: 'WHO-GMP Plant',
  },
  {
    id: 'export-mumbai',
    name: 'International Export & Port Desk',
    city: 'Mumbai, Maharashtra',
    coordinates: { x: 25, y: 54 },
    address: 'Suite 604, Trade Center BKC, Bandra East, Mumbai 400051, India',
    hours: 'Mon–Fri, 9:30 AM – 6:30 PM IST',
    scope: 'Cold-Chain & Sea/Air Freight Logistics, Out-Licensing Coordination & Export Documentation',
    badge: 'Export Desk',
  },
  {
    id: 'apac-hub',
    name: 'ASEAN & RoW Liaison Corridor',
    city: 'Singapore / Global Export Network',
    coordinates: { x: 76, y: 69 },
    address: 'Regional Regulatory & Distribution Partner Network serving 28+ Countries across Asia, MENA, Africa & LATAM',
    hours: 'Global Partner Desk · 24h SLA',
    scope: 'ACTD/CTD Market Authorizations, Regional Distributors & Institutional Tender Supply',
    badge: 'Global Network',
  },
];

export function generateReferenceId(prefix: string): string {
  const year = new Date().getFullYear();
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `TT-${prefix}-${year}-${randomPart}`;
}

export function saveSubmissionRecord(record: SubmissionRecord): void {
  try {
    const existingRaw = localStorage.getItem('trusthera_submissions');
    const existing: SubmissionRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    const updated = [record, ...existing].slice(0, 20);
    localStorage.setItem('trusthera_submissions', JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCorporateBrochure(): void {
  const brochure = `================================================================================
TRUSTHERA PHARMACEUTICALS PVT. LTD.
CORPORATE PROFILE & THERAPEUTIC CAPABILITIES BROCHURE (2026 EDITION)
================================================================================

Brand Tagline: Innovation. Quality. Accessibility.
Corporate Headquarters: Plot 14B, Biotech Park Phase II, Genome Valley,
                        Hyderabad, Telangana 500078, India
Website: https://trusthera.com
General Contact: corporate@trusthera.com | info@trusthera.com
B2B & Exports Desk: partners@trusthera.com
Medical Information: medinfo@trusthera.com
24/7 Pharmacovigilance Helpline: +91-40-2348-9900 | pv@trusthera.com

--------------------------------------------------------------------------------
1. ABOUT TRUSTHERA PHARMACEUTICALS
--------------------------------------------------------------------------------
TRUSTHERA Pharmaceuticals Pvt. Ltd. is an integrated pharmaceutical and
life-sciences enterprise committed to bridging advanced formulation science
with everyday patient accessibility. Operating from our WHO-GMP compliant
facilities and dedicated R&D laboratories in Hyderabad's Genome Valley, we
serve healthcare institutions, domestic networks, and international partners
across 28+ emerging and regulated markets.

--------------------------------------------------------------------------------
2. CORE BUSINESS MODELS
--------------------------------------------------------------------------------
• Out-Licensing & Strategic Partnerships:
  Ready-to-register CTD and ACTD dossiers backed by ICH Zone IVb stability
  data, COPP/FSC certification, and reliable commercial supply.

• CDMO & Co-Development:
  End-to-end formulation development (NDDS, bilayer tablets, MUPS pellets,
  sterile injectables), analytical method validation, exhibit batches, and
  commercial-scale manufacturing.

• Direct Exporting & Domestic Generics:
  High-efficacy branded generics across Cardiovascular, Diabetology,
  Anti-Infectives, Gastroenterology, and General Care therapies.

--------------------------------------------------------------------------------
3. QUALITY ASSURANCE & REGULATORY INFRASTRUCTURE
--------------------------------------------------------------------------------
• WHO-GMP Compliant Manufacturing Suites (Oral Solids, Liquids & Injectables)
• ISO 9001:2015 Certified Quality Management System
• GLP-Compliant Analytical & Microbiology Testing Laboratories
• ICH Q1A(R2) Real-Time & Accelerated Stability Chambers (Zone IVa / IVb)
• GS1 2D DataMatrix Batch Traceability & Serialization
• Full CTD / ACTD Regulatory Dossier Support (Modules 1 to 5)

--------------------------------------------------------------------------------
4. FLAGSHIP THERAPEUTIC FORMULATIONS (SAMPLE PORTFOLIO)
--------------------------------------------------------------------------------
${PRODUCTS_CATALOG.map(
  (p, idx) =>
    `${String(idx + 1).padStart(2, '0')}. ${p.brandName} — ${p.genericComposition}
    Class: ${p.therapeuticClass} | Format: ${p.dosageForm} | Pack: ${p.packaging}
    Regulatory Status: ${p.dossierFormat}`
).join('\n\n')}

--------------------------------------------------------------------------------
MEDICAL DISCLAIMER
--------------------------------------------------------------------------------
Product information contained in this corporate profile is intended strictly
for healthcare professionals, regulatory authorities, and pharmaceutical
business partners. Always consult a qualified physician before using any
medication.

Copyright © 2026 TRUSTHERA Pharmaceuticals Pvt. Ltd. All Rights Reserved.
================================================================================
`;
  downloadTextFile('TRUSTHERA_Pharmaceuticals_Corporate_Brochure_2026.txt', brochure);
}
