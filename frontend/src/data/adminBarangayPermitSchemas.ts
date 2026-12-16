export interface BarangayFieldEntry {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface BarangayFormSection {
  title: string;
  tone?: 'blue' | 'cyan' | 'emerald' | 'slate';
  fields: BarangayFieldEntry[];
}

export type BarangayServiceCardKey =
  | 'barangay_permit_integration'
  | 'construction_endorsement'
  | 'cedula_ctc'
  | 'residency_clearance';

export interface BarangayCatalogDef {
  key: string;
  code: string;
  serviceCard: BarangayServiceCardKey;
  serviceCardLabel: string;
  displayName: string;
  processingDays: string;
  defaultApplicant: string;
  defaultSummary: string;
  defaultBarangay: string;
}

export const BARANGAY_SERVICE_CARDS: { key: BarangayServiceCardKey; label: string }[] = [
  { key: 'barangay_permit_integration', label: 'Barangay Permit Integration' },
  { key: 'construction_endorsement', label: 'Barangay Construction Endorsement' },
  { key: 'cedula_ctc', label: 'Community Tax Certificate (Cedula CTC)' },
  { key: 'residency_clearance', label: 'Barangay Residency Clearance' },
];

export const ORDERED_BARANGAY_PERMITS: BarangayCatalogDef[] = [
  // Card 1: Barangay Permit Integration (3 Presets)
  {
    key: 'brgy_clearance_retail',
    code: 'QC-BRGY-CLR',
    serviceCard: 'barangay_permit_integration',
    serviceCardLabel: 'Barangay Permit Integration',
    displayName: 'Barangay Business Clearance — General Merchandise / Retail',
    processingDays: 'Instant – 24 Hours',
    defaultApplicant: 'Teresa Santos Alcantara (Batasan Supermart & Convenience Corp.)',
    defaultSummary: 'Batasan Supermart & Convenience Corp.',
    defaultBarangay: 'Barangay Batasan Hills',
  },
  {
    key: 'brgy_clearance_cafe',
    code: 'QC-BRGY-FNB',
    serviceCard: 'barangay_permit_integration',
    serviceCardLabel: 'Barangay Permit Integration',
    displayName: 'Barangay Business Clearance — Food & Beverage / Cafe',
    processingDays: 'Instant – 24 Hours',
    defaultApplicant: 'Gabriel S. Navarro (Fairview Artisan Coffee & Bakery)',
    defaultSummary: 'Fairview Artisan Coffee & Bakery',
    defaultBarangay: 'Barangay Fairview',
  },
  {
    key: 'brgy_clearance_services',
    code: 'QC-BRGY-SVC',
    serviceCard: 'barangay_permit_integration',
    serviceCardLabel: 'Barangay Permit Integration',
    displayName: 'Barangay Business Clearance — Logistics & Support Services',
    processingDays: 'Instant – 24 Hours',
    defaultApplicant: 'Corazon M. Reyes (QC Prime Logistics & Forwarding)',
    defaultSummary: 'QC Prime Logistics & Forwarding',
    defaultBarangay: 'Barangay Central',
  },
  // Card 2: Barangay Construction Endorsement
  {
    key: 'brgy_construction_endorsement',
    code: 'QC-BRGY-CON',
    serviceCard: 'construction_endorsement',
    serviceCardLabel: 'Barangay Construction Endorsement',
    displayName: 'Barangay Construction Endorsement — 2-Storey Residential',
    processingDays: '1–2 Working Days',
    defaultApplicant: 'Engr. Jason Taccad (Lot 14 Blk 8, Brgy. San Isidro)',
    defaultSummary: '2-Storey Residential Construction',
    defaultBarangay: 'Barangay San Isidro',
  },
  // Card 3: Community Tax Certificate (Cedula CTC)
  {
    key: 'brgy_cedula_ctc',
    code: 'QC-BRGY-CTC',
    serviceCard: 'cedula_ctc',
    serviceCardLabel: 'Community Tax Certificate (Cedula CTC)',
    displayName: 'Community Tax Certificate (Cedula CTC) — Individual',
    processingDays: 'Instant Digital Issuance',
    defaultApplicant: 'Jason Taccad (Barangay San Isidro, Quezon City)',
    defaultSummary: 'Instant Cedula CTC Assessment (₱55.00)',
    defaultBarangay: 'Barangay San Isidro',
  },
  // Card 4: Barangay Residency Clearance (2 Clearance Types)
  {
    key: 'brgy_residency_cert',
    code: 'QC-BRGY-RES',
    serviceCard: 'residency_clearance',
    serviceCardLabel: 'Barangay Residency Clearance',
    displayName: 'Barangay Residency Clearance — Certificate of Residency',
    processingDays: 'Same-Day Release',
    defaultApplicant: 'Marianne L. Castillo (Block 5 Lot 12, Brgy. San Isidro)',
    defaultSummary: 'Certificate of Residency',
    defaultBarangay: 'Barangay San Isidro',
  },
  {
    key: 'brgy_special_event_pass',
    code: 'QC-BRGY-EVT',
    serviceCard: 'residency_clearance',
    serviceCardLabel: 'Barangay Residency Clearance',
    displayName: 'Barangay Residency Clearance — Special Event / Community Pass',
    processingDays: 'Same-Day Release',
    defaultApplicant: 'Noel R. Pascual (Brgy. Loyola Heights Community Council)',
    defaultSummary: 'Special Event / Community Pass',
    defaultBarangay: 'Barangay Loyola Heights',
  },
];

export interface BarangaySchemaInput {
  permitKey: string;
  applicantName: string;
  barangay: string;
  contact?: string;
  rawFormData?: Record<string, any>;
}

export const buildBarangaySubmittedFormSections = (
  input: BarangaySchemaInput
): BarangayFormSection[] => {
  const fd = input.rawFormData || {};
  const val = (key: string, fallback: string) => {
    const raw = fd[key];
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : fallback;
  };

  switch (input.permitKey) {
    case 'brgy_clearance_retail':
      return [
        {
          title: '1. APPLICANT & VALID ID PROFILE',
          tone: 'blue',
          fields: [
            { label: 'Applicant Name', value: val('applicantName', 'Teresa Santos Alcantara'), highlight: true },
            { label: 'Contact Number', value: val('contactNumber', '+63 917 555 3321') },
            { label: 'Valid ID Type', value: val('idType', 'Philippine National ID (PhilSys)') },
            { label: 'Valid ID Number', value: val('idNumber', '8821-4901-3310-8841') },
            { label: 'Date of Birth', value: val('dateOfBirth', '1987-03-18') },
            { label: 'Address', value: val('address', '142 Batasan-San Mateo Road, Brgy. Batasan Hills, Quezon City') },
          ],
        },
        {
          title: '2. BUSINESS & BARANGAY CLEARANCE DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Business Name', value: val('businessName', 'Batasan Supermart & Convenience Corp.'), highlight: true },
            { label: 'Nature of Business', value: val('businessNature', 'General Merchandise / Grocery Retail') },
            { label: 'Barangay', value: val('barangay', 'Barangay Batasan Hills') },
            { label: 'Sitio / Zone', value: val('sitioZone', 'Zone 4, Sitio San Roque') },
            { label: 'Business Address', value: val('businessAddress', '142 Batasan-San Mateo Road, Brgy. Batasan Hills, Quezon City') },
            { label: 'Cedula CTC Number', value: val('cedulaNumber', 'CC2024-8841029') },
            { label: 'Cedula Date Issued', value: val('cedulaDateIssued', '2026-01-14') },
            { label: 'Cedula Place Issued', value: val('cedulaPlaceIssued', 'Quezon City Hall Treasury Annex') },
            { label: 'Lupon Tagapamayapa Status', value: 'Clean Record (No pending dispute)' },
            { label: '24-Barangay Grid Sync Status', value: 'Connected to 24-Barangay Automated Integration Network' },
          ],
        },
        {
          title: '3. UPLOADED DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Community Tax Certificate (Cedula CTC)', value: 'Uploaded & Verified (Cedula_CTC_Batasan_CC20248841029.pdf)' },
            { label: 'Business Registration / DTI Certificate', value: 'Uploaded & Verified (DTI_Certificate_BatasanSupermart.pdf)' },
            { label: 'Applicant Valid Government ID', value: 'Uploaded & Verified (PhilID_TeresaAlcantara.jpg)' },
          ],
        },
      ];

    case 'brgy_clearance_cafe':
      return [
        {
          title: '1. APPLICANT & VALID ID PROFILE',
          tone: 'blue',
          fields: [
            { label: 'Applicant Name', value: val('applicantName', 'Gabriel S. Navarro'), highlight: true },
            { label: 'Contact Number', value: val('contactNumber', '+63 918 333 7788') },
            { label: 'Valid ID Type', value: val('idType', 'Philippine Passport (DFA)') },
            { label: 'Valid ID Number', value: val('idNumber', 'P9920145B') },
            { label: 'Date of Birth', value: val('dateOfBirth', '1990-08-11') },
            { label: 'Address', value: val('address', '28 Dahlia Avenue, Brgy. Fairview, Quezon City') },
          ],
        },
        {
          title: '2. BUSINESS & BARANGAY CLEARANCE DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Business Name', value: val('businessName', 'Fairview Artisan Coffee & Bakery'), highlight: true },
            { label: 'Nature of Business', value: val('businessNature', 'Food & Beverage / Specialty Cafe') },
            { label: 'Barangay', value: val('barangay', 'Barangay Fairview') },
            { label: 'Sitio / Zone', value: val('sitioZone', 'Dahlia Commercial Center') },
            { label: 'Business Address', value: val('businessAddress', '28 Dahlia Avenue, Brgy. Fairview, Quezon City') },
            { label: 'Cedula CTC Number', value: val('cedulaNumber', 'CC2024-1192084') },
            { label: 'Cedula Date Issued', value: val('cedulaDateIssued', '2026-01-20') },
            { label: 'Cedula Place Issued', value: val('cedulaPlaceIssued', 'Brgy. Fairview Satellite Sub-Treasury') },
            { label: 'Lupon Tagapamayapa Status', value: 'Clean Record (No pending dispute)' },
            { label: '24-Barangay Grid Sync Status', value: 'Connected to 24-Barangay Automated Integration Network' },
          ],
        },
        {
          title: '3. UPLOADED DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Community Tax Certificate (Cedula CTC)', value: 'Uploaded & Verified (Cedula_CTC_Fairview_CC20241192084.pdf)' },
            { label: 'SEC Registration Certificate', value: 'Uploaded & Verified (SEC_Registration_FairviewBeans.pdf)' },
            { label: 'Applicant Valid Government ID', value: 'Uploaded & Verified (Passport_GabrielNavarro.jpg)' },
          ],
        },
      ];

    case 'brgy_clearance_services':
      return [
        {
          title: '1. APPLICANT & VALID ID PROFILE',
          tone: 'blue',
          fields: [
            { label: 'Applicant Name', value: val('applicantName', 'Corazon M. Reyes'), highlight: true },
            { label: 'Contact Number', value: val('contactNumber', '+63 920 111 9900') },
            { label: 'Valid ID Type', value: val('idType', 'Unified Multi-Purpose ID (UMID)') },
            { label: 'Valid ID Number', value: val('idNumber', 'CRN-0012-990145-8') },
            { label: 'Date of Birth', value: val('dateOfBirth', '1982-11-29') },
            { label: 'Address', value: val('address', 'Suite 302, 77 East Avenue, Brgy. Central, Quezon City') },
          ],
        },
        {
          title: '2. BUSINESS & BARANGAY CLEARANCE DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Business Name', value: val('businessName', 'QC Prime Logistics & Forwarding'), highlight: true },
            { label: 'Nature of Business', value: val('businessNature', 'Freight Logistics & Support Services') },
            { label: 'Barangay', value: val('barangay', 'Barangay Central') },
            { label: 'Sitio / Zone', value: val('sitioZone', 'Elliptical Commercial Arcade') },
            { label: 'Business Address', value: val('businessAddress', 'Suite 302, 77 East Avenue, Brgy. Central, Quezon City') },
            { label: 'Cedula CTC Number', value: val('cedulaNumber', 'CC2024-5501923') },
            { label: 'Cedula Date Issued', value: val('cedulaDateIssued', '2026-01-25') },
            { label: 'Cedula Place Issued', value: val('cedulaPlaceIssued', 'City Treasurer Cashier Central') },
            { label: 'Lupon Tagapamayapa Status', value: 'Clean Record (No pending dispute)' },
            { label: '24-Barangay Grid Sync Status', value: 'Connected to 24-Barangay Automated Integration Network' },
          ],
        },
        {
          title: '3. UPLOADED DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Community Tax Certificate (Cedula CTC)', value: 'Uploaded & Verified (Cedula_CTC_Central_CC20245501923.pdf)' },
            { label: 'Notarized Contract of Lease', value: 'Uploaded & Verified (Contract_Of_Lease_QCPrime.pdf)' },
            { label: 'Applicant Valid Government ID', value: 'Uploaded & Verified (UMID_Card_CorazonReyes.jpg)' },
          ],
        },
      ];

    case 'brgy_construction_endorsement':
      return [
        {
          title: '1. APPLICANT & PROJECT SITE DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Applicant Name', value: val('applicantName', 'Engr. Jason Taccad'), highlight: true },
            { label: 'Project Type', value: val('projectType', '2-Storey Residential Construction'), highlight: true },
            { label: 'Project Site Address', value: val('projectSite', 'Lot 14 Blk 8, Acacia St., Brgy. San Isidro, Quezon City') },
            { label: 'Regulatory Fee', value: '₱800.00 Barangay Construction Regulatory Fee' },
          ],
        },
        {
          title: '2. 4 MANDATORY PHOTO UPLOADS',
          tone: 'emerald',
          fields: [
            { label: '1. Site Sketch / Architectural Plan (Required)', value: 'Uploaded & Verified (Site_Sketch_Architectural_Plan.jpg)' },
            { label: '2. Lot Title / Transfer Certificate of Title (TCT) (Required)', value: 'Uploaded & Verified (Transfer_Certificate_Title_TCT_88192.jpg)' },
            { label: '3. Neighbor Concurrence / Consent (Signed) (Required)', value: 'Uploaded & Verified (Neighbor_Concurrence_Consent_Signed.jpg)' },
            { label: '4. Contractor PRC License / Valid ID (Required)', value: 'Uploaded & Verified (Contractor_PRC_License_ID.jpg)' },
          ],
        },
      ];

    case 'brgy_cedula_ctc':
      return [
        {
          title: '1. TAXPAYER PROFILE & INSTANT TAX COMPUTATION',
          tone: 'blue',
          fields: [
            { label: 'Taxpayer Name', value: val('taxpayerName', 'Jason Taccad'), highlight: true },
            { label: 'Taxpayer Address', value: val('taxpayerAddress', 'Barangay San Isidro, Quezon City') },
            { label: 'Declared Income Level', value: val('incomeLevel', '₱350,000.00 Annual Compensation') },
            { label: 'Basic Community Tax', value: '₱5.00' },
            { label: 'Additional Gross Income Tax (₱1 per ₱1,000)', value: '₱50.00' },
            { label: 'Total Cedula Assessment', value: '₱55.00', highlight: true },
          ],
        },
        {
          title: '2. 2 MANDATORY PHOTO UPLOADS',
          tone: 'emerald',
          fields: [
            { label: '1. Valid Government ID (Required)', value: 'Uploaded & Verified (Philippine_National_ID_PhilID.jpg)' },
            { label: '2. Proof of Income — BIR Form 2316 / Payslip (Required)', value: 'Uploaded & Verified (BIR_Form_2316_Income_Proof.jpg)' },
          ],
        },
      ];

    case 'brgy_residency_cert':
      return [
        {
          title: '1. RESIDENT & CLEARANCE DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Clearance Type', value: 'Certificate of Residency', highlight: true },
            { label: 'Applicant Name', value: val('applicantName', 'Marianne L. Castillo'), highlight: true },
            { label: 'Residential Address', value: val('residentialAddress', 'Block 5 Lot 12, Katipunan Ave., Brgy. San Isidro, Quezon City') },
            { label: 'Indigent / RA 11261 Fee Waiver', value: fd.isIndigent === true ? 'Yes — Free under RA 11261' : 'No (₱150.00 Standard Fee)' },
          ],
        },
        {
          title: '2. 3 MANDATORY PHOTO UPLOADS',
          tone: 'emerald',
          fields: [
            { label: '1. Valid Government ID (Required)', value: 'Uploaded & Verified (Philippine_Postal_ID_Card.jpg)' },
            { label: '2. Proof of Address — Utility Bill / Lease (Required)', value: 'Uploaded & Verified (Meralco_Electricity_Bill_Latest.jpg)' },
            { label: '3. Purpose / Residency Affirmation Document (Required)', value: 'Uploaded & Verified (Residency_Purpose_Request_Form.jpg)' },
          ],
        },
      ];

    case 'brgy_special_event_pass':
    default:
      return [
        {
          title: '1. RESIDENT & SPECIAL EVENT PASS DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Clearance Type', value: 'Special Event Pass', highlight: true },
            { label: 'Applicant Name', value: val('applicantName', 'Noel R. Pascual'), highlight: true },
            { label: 'Residential / Event Address', value: val('residentialAddress', 'Katipunan Extension, Brgy. Loyola Heights, Quezon City') },
            { label: 'Indigent / RA 11261 Fee Waiver', value: 'No (₱150.00 Standard Fee)' },
          ],
        },
        {
          title: '2. 3 MANDATORY PHOTO UPLOADS',
          tone: 'emerald',
          fields: [
            { label: '1. Valid Government ID (Required)', value: 'Uploaded & Verified (QCitizen_ID_NoelPascual.jpg)' },
            { label: '2. Proof of Address — Utility Bill / Lease (Required)', value: 'Uploaded & Verified (Maynilad_Water_Bill_Latest.jpg)' },
            { label: '3. Event Itinerary / Purpose Document (Required)', value: 'Uploaded & Verified (Activity_Itinerary_Community_Pass.jpg)' },
          ],
        },
      ];
  }
};
