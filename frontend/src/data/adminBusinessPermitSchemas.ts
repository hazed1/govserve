export interface BusinessFieldEntry {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface BusinessFormSection {
  title: string;
  tone?: 'blue' | 'cyan' | 'emerald' | 'slate';
  fields: BusinessFieldEntry[];
}

export type BusinessServiceCardKey =
  | 'mayors_permit'
  | 'occupational_permit'
  | 'bis_ctc'
  | 'permit_verification';

export interface BusinessCatalogDef {
  key: string;
  code: string;
  serviceCard: BusinessServiceCardKey;
  serviceCardLabel: string;
  displayName: string;
  processingDays: string;
  defaultApplicant: string;
  defaultBusinessName: string;
  defaultBarangay: string;
}

export const BUSINESS_SERVICE_CARDS: { key: BusinessServiceCardKey; label: string }[] = [
  { key: 'mayors_permit', label: "Apply for Mayor's Permit (Business)" },
  { key: 'occupational_permit', label: 'Apply for Occupational / Work Permit' },
  { key: 'bis_ctc', label: 'Business Information System (CTC)' },
  { key: 'permit_verification', label: "Mayor's Permit Verification" },
];

export const ORDERED_BUSINESS_PERMITS: BusinessCatalogDef[] = [
  // Card 1: Apply for Mayor's Permit (Business) — 4 Application Types
  {
    key: 'new_business',
    code: 'QC-BPLD-NEW',
    serviceCard: 'mayors_permit',
    serviceCardLabel: "Mayor's Permit (Business)",
    displayName: "Mayor's Permit — New Application",
    processingDays: '3 Working Days',
    defaultApplicant: 'Juan Dela Cruz (Apex Innovations Retail Hub)',
    defaultBusinessName: 'Apex Innovations Retail Hub',
    defaultBarangay: 'Barangay San Antonio',
  },
  {
    key: 'renewal_business',
    code: 'QC-BPLD-REN',
    serviceCard: 'mayors_permit',
    serviceCardLabel: "Mayor's Permit (Business)",
    displayName: "Mayor's Permit — Annual Renewal",
    processingDays: '1–2 Working Days',
    defaultApplicant: 'Maria Elena Santos (MetroFresh Grocer & Trading)',
    defaultBusinessName: 'MetroFresh Grocer & Trading',
    defaultBarangay: 'Barangay Diliman',
  },
  {
    key: 'amendment_business',
    code: 'QC-BPLD-AMD',
    serviceCard: 'mayors_permit',
    serviceCardLabel: "Mayor's Permit (Business)",
    displayName: "Mayor's Permit — Business Amendment",
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Carlos M. Mendoza (PrimeTech Solutions Corp.)',
    defaultBusinessName: 'PrimeTech Solutions Corp.',
    defaultBarangay: 'Barangay Socorro',
  },
  {
    key: 'special_permit',
    code: 'QC-BPLD-SPL',
    serviceCard: 'mayors_permit',
    serviceCardLabel: "Mayor's Permit (Business)",
    displayName: "Mayor's Permit — Special Permit",
    processingDays: '2 Working Days',
    defaultApplicant: 'Patricia Lim (QC Night Market & Food Expo)',
    defaultBusinessName: 'QC Night Market & Food Expo',
    defaultBarangay: 'Barangay South Triangle',
  },
  // Card 2: Apply for Occupational / Work Permit
  {
    key: 'occupational_regular',
    code: 'QC-BPLD-OCC',
    serviceCard: 'occupational_permit',
    serviceCardLabel: 'Occupational / Work Permit',
    displayName: 'Occupational / Work Permit (Regular)',
    processingDays: '1–2 Working Days',
    defaultApplicant: 'Mark Anthony Reyes (SM North Annex — Cashier)',
    defaultBusinessName: 'SM North EDSA Commercial Center',
    defaultBarangay: 'Barangay Santo Cristo',
  },
  {
    key: 'occupational_first_time',
    code: 'QC-BPLD-OCC-FT',
    serviceCard: 'occupational_permit',
    serviceCardLabel: 'Occupational / Work Permit',
    displayName: 'Occupational / Work Permit (First-Time Jobseeker)',
    processingDays: '1 Working Day',
    defaultApplicant: 'Angela Grace Villanueva (BeanCraft Cafe — Barista)',
    defaultBusinessName: 'BeanCraft Specialty Coffee Inc.',
    defaultBarangay: 'Barangay Loyola Heights',
  },
  // Card 3: Business Information System (CTC Request)
  {
    key: 'bis_ctc_request',
    code: 'QC-BPLD-CTC',
    serviceCard: 'bis_ctc',
    serviceCardLabel: 'Business Information System (CTC)',
    displayName: 'Certified True Copy (CTC) — Business Certification',
    processingDays: '1–2 Working Days',
    defaultApplicant: 'Juan Santos Dela Cruz (ABC Computer Shop & Trading)',
    defaultBusinessName: 'ABC Computer Shop & Trading',
    defaultBarangay: 'Barangay San Antonio',
  },
  // Card 4: Mayor's Permit Verification
  {
    key: 'permit_verification_qr',
    code: 'QC-BPLD-VER',
    serviceCard: 'permit_verification',
    serviceCardLabel: "Mayor's Permit Verification",
    displayName: "Mayor's Permit Verification & QR Registry Check",
    processingDays: 'Real-Time Validation',
    defaultApplicant: 'Roberto Tan (Golden Harvest Pharmacy — MP-2026-48190)',
    defaultBusinessName: 'Golden Harvest Pharmacy & Diagnostics',
    defaultBarangay: 'Barangay Kamuning',
  },
];

export interface BusinessSchemaInput {
  permitKey: string;
  applicantName: string;
  businessName: string;
  barangay: string;
  address?: string;
  contact?: string;
  rawFormData?: Record<string, any>;
}

export const buildBusinessSubmittedFormSections = (
  input: BusinessSchemaInput
): BusinessFormSection[] => {
  const fd = input.rawFormData || {};
  const val = (key: string, fallback: string) => {
    const raw = fd[key];
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : fallback;
  };

  switch (input.permitKey) {
    case 'new_business':
      return [
        {
          title: 'SECTION 1: BUSINESS REGISTRATION & ENTITY DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'New Business Permit (eBOSS)', highlight: true },
            { label: 'DTI / SEC / CDA Reg. No.', value: val('dtiSecNo', 'DTI-NCR-2026-99214') },
            { label: 'Tax Identification No. (TIN)', value: val('tin', '123-456-789-000') },
            { label: 'Registered Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Trade Name', value: val('tradeName', 'Apex Innovations') },
            { label: 'Organization Type', value: val('orgType', 'Sole Proprietorship') },
          ],
        },
        {
          title: 'SECTION 2: BUSINESS LOCATION & OPERATIONS',
          tone: 'slate',
          fields: [
            { label: 'Unit / Floor / Building', value: val('unitNo', 'Unit 402, 4th Floor') },
            { label: 'Street Address', value: val('street', input.address || '123 Quezon Avenue') },
            { label: 'Barangay', value: val('barangay', input.barangay) },
            { label: 'City / Province / ZIP', value: 'Quezon City, Metro Manila 1105' },
            { label: 'Floor Area (sq.m.)', value: `${val('floorArea', '120.5')} sq.m.` },
            { label: 'Property Ownership', value: val('ownershipType', 'Rented') },
            { label: 'Lessor Name', value: val('lessorName', 'Ayala Commercial Land Corp.') },
            { label: 'Lessor Contact', value: val('lessorContact', '+63 917 123 4567') },
            { label: 'Total Employees', value: `${val('employeeCount', '8')} Personnel` },
            { label: 'Delivery Vehicles', value: `${val('deliveryVehicles', '2')} Units` },
          ],
        },
        {
          title: 'SECTION 3: LINE OF BUSINESS & CAPITALIZATION',
          tone: 'cyan',
          fields: [
            { label: 'Line of Business', value: val('lineOfBusiness', 'Retail of Consumer Electronics & Accessories') },
            { label: 'PSIC Code', value: val('psicCode', '4741 — Retail sale of ICT equipment') },
            { label: 'Capital Investment', value: `₱${val('capitalInvestment', '1,500,000.00')}`, highlight: true },
            { label: 'Nature of Activity', value: val('natureOfActivity', 'Commercial Retail & After-sales Service') },
            { label: 'Emergency Contact', value: `${val('emergencyContactName', 'Maria Santos')} (${val('emergencyContactPhone', '+63 918 987 6543')})` },
            { label: 'Environmental Cert. No.', value: val('environmentalCertNo', 'ECC-NCR-2026-8841') },
          ],
        },
        {
          title: 'SECTION 4: UPLOADED DOCUMENTARY REQUIREMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Valid Government ID', value: 'Uploaded & OCR Verified (PhilID_Owner.jpg)' },
            { label: 'DTI / SEC / CDA Certificate', value: 'Uploaded & Verified (DTI_Registration_2026.pdf)' },
            { label: 'Location Proof / Lease Contract', value: 'Uploaded & Verified (Notarized_Contract_of_Lease.pdf)' },
            { label: 'Storefront Photo', value: 'Uploaded & Verified (Storefront_Facade_QC.jpg)' },
          ],
        },
      ];

    case 'renewal_business':
      return [
        {
          title: 'SECTION 1: PRIOR MAYOR’S PERMIT & BIN RECORD',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'Annual Business Permit Renewal (CY 2026)', highlight: true },
            { label: 'Renewal Tracking No.', value: val('trackingNo', 'RNW-QC-2026-094182') },
            { label: 'Prior Permit No.', value: val('permitNo', 'BP-2025-00123') },
            { label: 'Business Identification No. (BIN)', value: val('bin', 'BIN-QC-2025-008921') },
            { label: 'Prior Official Receipt No.', value: val('orNo', 'OR-2025-88191') },
            { label: 'Registered Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Registered Owner', value: val('owner', input.applicantName) },
            { label: 'Business Address', value: val('address', input.address || '88 Commonwealth Ave., Brgy. Diliman, Quezon City') },
          ],
        },
        {
          title: 'SECTION 2: GROSS SALES DECLARATION & TAX SCHEDULE',
          tone: 'cyan',
          fields: [
            { label: 'Line of Business', value: val('lineOfBusiness', 'Supermarket, Retail Groceries & General Merchandise') },
            { label: 'Declared Prior Year Gross Sales', value: `₱${val('grossSales', '2,850,000.00')}`, highlight: true },
            { label: 'Tax Payment Plan', value: val('paymentPlan', 'Annual Full Payment (5% Prompt Discount)') },
            { label: 'Sworn Undertaking', value: 'Signed & Certified Accurate by Proprietor' },
          ],
        },
        {
          title: 'SECTION 3: UPLOADED RENEWAL CLEARANCES',
          tone: 'emerald',
          fields: [
            { label: 'Audited Gross Sales Statement', value: 'Uploaded & Verified (Gross_Sales_CY2025.pdf)' },
            { label: 'Barangay Business Clearance (2026)', value: 'Uploaded & Verified (Brgy_Diliman_Clearance_2026.pdf)' },
            { label: 'Copy of Prior Year Mayor’s Permit', value: 'Uploaded & Verified (Mayors_Permit_CY2025.pdf)' },
          ],
        },
      ];

    case 'amendment_business':
      return [
        {
          title: 'SECTION 1: EXISTING BUSINESS RECORD',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'Business Permit Amendment', highlight: true },
            { label: 'Amendment Reference No.', value: val('amendRefNo', 'AMD-QC-2026-008194') },
            { label: 'Active Mayor’s Permit No.', value: val('permitNo', 'BP-2026-003410') },
            { label: 'Registered Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Registered Owner / Officer', value: input.applicantName },
            { label: 'Barangay', value: val('barangay', input.barangay) },
          ],
        },
        {
          title: 'SECTION 2: REQUESTED AMENDMENT DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Amendment Category', value: val('amendmentType', 'Change of Business Address & Additional Line of Business'), highlight: true },
            { label: 'New / Amended Information', value: val('amendedValue', 'Unit 1205, Cyberpark Tower 2, Araneta City, Brgy. Socorro, QC') },
            { label: 'Reason for Amendment', value: val('amendReason', 'Expansion of operations to larger commercial floor area and addition of IT cloud consultancy services.') },
            { label: 'Sworn Declaration', value: 'Confirmed & Digitally Signed' },
          ],
        },
        {
          title: 'SECTION 3: UPLOADED SUPPORTING DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Amended DTI / SEC / CDA Registration', value: 'Uploaded & Verified (SEC_Amended_Articles_2026.pdf)' },
            { label: 'Updated Barangay Clearance', value: 'Uploaded & Verified (Brgy_Socorro_Clearance_2026.pdf)' },
            { label: 'Notarized Legal Instrument / Board Res.', value: 'Uploaded & Verified (Board_Resolution_Relocation.pdf)' },
          ],
        },
      ];

    case 'special_permit':
      return [
        {
          title: 'SECTION 1: ORGANIZER & ENTITY DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'Special Permit (Short-Term Commercial / Event)', highlight: true },
            { label: 'Special Permit Ref. No.', value: val('specialRefNumber', 'SP-QC-2026-004921') },
            { label: 'Business / Organization Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Entity Classification', value: val('entityClassification', 'Corporation') },
            { label: 'TIN', value: val('tin', '412-880-319-000') },
            { label: 'DTI / SEC Number', value: val('dtiSecNumber', 'CS202408912') },
            { label: 'Organizer / Representative', value: val('organizerName', 'Patricia Lim') },
            { label: 'Contact & Email', value: `${val('organizerContact', '+63 917 842 9910')} · events@qcnightmarket.ph` },
          ],
        },
        {
          title: 'SECTION 2: EVENT & VENUE SPECIFICATIONS',
          tone: 'cyan',
          fields: [
            { label: 'Event / Activity Title', value: val('eventTitle', 'QC Artisanal Food & Weekend Bazaar 2026'), highlight: true },
            { label: 'Operation Type', value: val('operationType', 'Trade Fair / Food Bazaar / Pop-Up Expo') },
            { label: 'Venue & Address', value: val('venueAddress', 'Tomas Morato Open Grounds, Brgy. South Triangle, Quezon City') },
            { label: 'Event Dates (Start – End)', value: 'Dec 18, 2026 – Dec 20, 2026 (04:00 PM – 11:00 PM)' },
            { label: 'Ingress / Egress Schedule', value: 'Ingress: Dec 17, 2026 · Egress: Dec 21, 2026' },
            { label: 'Expected Attendees & Booths', value: '1,200 Attendees · 36 Concessionaire Booths' },
            { label: 'Venue Area & Admission', value: '1,800 sq.m. · Free Public Admission' },
            { label: 'Safety Officer & Provisions', value: 'Engr. R. Castro · Food Selling, Sound Amplification, Waste Plan Included' },
          ],
        },
        {
          title: 'SECTION 3: BASIC DOCUMENTARY REQUIREMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Request Letter to BPLD Head', value: 'Uploaded & Verified (BPLD_Event_Request_Letter.pdf)' },
            { label: 'Barangay Event Clearance', value: 'Uploaded & Verified (Brgy_South_Triangle_Endorsement.pdf)' },
            { label: 'Venue Owner Consent / Contract', value: 'Uploaded & Verified (Venue_Authorization_Signed.pdf)' },
            { label: 'Health, Security & Waste Plan', value: 'Uploaded & Verified (Event_Safety_Sanitation_Plan.pdf)' },
          ],
        },
      ];

    case 'occupational_regular':
    case 'occupational_first_time': {
      const isFirstTime = input.permitKey === 'occupational_first_time';
      return [
        {
          title: 'SECTION 1: WORKER & APPLICATION PROFILE',
          tone: 'blue',
          fields: [
            {
              label: 'Application Classification',
              value: isFirstTime
                ? 'First-Time Jobseeker (RA 11261 Exempt)'
                : 'Regular Commercial / Service Employee',
              highlight: true,
            },
            {
              label: 'Standard Tariff / Fee',
              value: isFirstTime ? '₱0.00 (Free — First-Time Jobseeker)' : '₱170.00 Standard QC Tariff',
              highlight: true,
            },
            { label: 'Occupational Permit Ref. No.', value: isFirstTime ? 'QC-OCC-2026-091402' : 'QC-OCC-2026-084921' },
            { label: 'Worker Full Name', value: input.applicantName.split('(')[0].trim() },
            { label: 'Contact Number', value: val('contactNumber', isFirstTime ? '+63 927 441 8820' : '+63 917 625 3314') },
            { label: 'Email Address', value: val('email', isFirstTime ? 'angela.villanueva@gmail.com' : 'mark.reyes.qc@gmail.com') },
            { label: 'Occupation Category', value: val('occupationCategory', isFirstTime ? 'Food & Beverage Staff / Barista' : 'Retail Cashier & Customer Service') },
          ],
        },
        {
          title: 'SECTION 2: EMPLOYER & PAYMENT CHANNEL',
          tone: 'slate',
          fields: [
            { label: 'Employer / Business Name', value: input.businessName },
            { label: 'Employer Address', value: isFirstTime ? 'Katipunan Ave., Brgy. Loyola Heights, Quezon City' : 'North Ave. cor. EDSA, Brgy. Santo Cristo, Quezon City' },
            { label: 'Payment Method', value: isFirstTime ? 'Exempted (₱0.00)' : 'QC Pay Easy — GCash (Paid)' },
          ],
        },
        {
          title: 'SECTION 3: UPLOADED CLEARANCES',
          tone: 'emerald',
          fields: [
            { label: 'QC Health Certificate / Card', value: 'Uploaded & Verified (QC_Health_Certificate_2026.pdf)' },
            { label: 'Police / NBI Clearance', value: 'Uploaded & Verified (PNP_Police_Clearance_QC.pdf)' },
            { label: 'Barangay Work Clearance', value: `Uploaded & Verified (Barangay_Clearance_${input.barangay.replace(/\s+/g, '_')}.pdf)` },
            { label: 'Valid Government Photo ID', value: 'Uploaded & Verified (QCitizen_ID_FrontBack.jpg)' },
            {
              label: isFirstTime ? 'Barangay First-Time Jobseeker Cert.' : 'Community Tax Certificate (Cedula)',
              value: isFirstTime ? 'Uploaded & Verified (RA11261_FirstTime_Cert.pdf)' : 'Uploaded & Verified (Cedula_CTC_2026.pdf)',
            },
          ],
        },
      ];
    }

    case 'bis_ctc_request':
      return [
        {
          title: 'SECTION 1: BUSINESS REGISTRY RECORD',
          tone: 'blue',
          fields: [
            { label: 'Service Request', value: 'Certified True Copy (CTC) of Mayor’s Permit', highlight: true },
            { label: 'CTC Tracking No.', value: val('bisTrackingNumber', 'CTC-QC-2026-094182') },
            { label: 'Registered Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Mayor’s Permit Reference No.', value: val('permitNo', 'MP-2026-48190') },
            { label: 'Registered Proprietor', value: 'Juan Santos Dela Cruz' },
            { label: 'Official Business Address', value: 'Unit 402, 123 Quezon Avenue, Brgy. San Antonio, Quezon City' },
          ],
        },
        {
          title: 'SECTION 2: CERTIFICATION & TARIFF DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Certification Type', value: 'Certified True Copy — Active Mayor’s Business Permit' },
            { label: 'Requested Purpose', value: val('bisPurpose', 'Bank Requirement / Commercial Loan Application') },
            { label: 'Official QC BPLD Tariff', value: '₱220.00 (CTC Fee + Legal Doc Stamp — Paid via Maya)', highlight: true },
            { label: 'Electronic Dry-Seal Format', value: 'QR-Secured Digital CTC (BPLD Records & Statistics Div.)' },
          ],
        },
        {
          title: 'SECTION 3: UPLOADED VERIFICATION DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'Owner Valid Government ID', value: 'Uploaded & Verified (QC_Citizen_ID_Juan_Dela_Cruz.jpg)' },
            { label: 'Copy of Mayor’s Permit / OR', value: 'Uploaded & Verified (Mayors_Permit_ABC_Trading_CY2026.pdf)' },
            { label: 'DTI / SEC Certificate', value: 'Uploaded & Verified (DTI_Business_Name_Cert.pdf)' },
            { label: 'Notarized SPA / Secretary’s Cert.', value: 'Uploaded & Verified (SPA_Authorized_Rep.pdf)' },
          ],
        },
      ];

    case 'permit_verification_qr':
    default:
      return [
        {
          title: 'SECTION 1: MAYOR’S PERMIT VERIFICATION & QR LOOKUP',
          tone: 'blue',
          fields: [
            { label: 'Verification Service', value: 'Mayor’s Business Permit & QR Authenticity Check', highlight: true },
            { label: 'Mayor’s Permit Number', value: val('permitNo', 'MP-2026-48190'), highlight: true },
            { label: 'Business Identification No. (BIN)', value: val('bin', 'BIN-QC-2026-004819') },
            { label: 'Registered Trade Name', value: input.businessName },
            { label: 'Registered Proprietor', value: 'Roberto Tan' },
            { label: 'Business Location', value: '45 Kamuning Road, Brgy. Kamuning, Quezon City' },
            { label: 'Verification Method', value: 'QR Code Image Scan + Live Registry Cross-Check' },
          ],
        },
        {
          title: 'SECTION 2: LIVE CLEARANCE & REGISTRY VALIDATION',
          tone: 'emerald',
          fields: [
            { label: 'Permit Registry Status', value: 'ACTIVE — Valid for Calendar Year 2026', highlight: true },
            { label: 'Validity Period', value: 'Jan 15, 2026 – Dec 31, 2026' },
            { label: 'Sanitary Permit Clearance', value: 'Compliant & Active (QC Health Dept.)' },
            { label: 'Fire Safety Inspection (FSIC)', value: 'Valid — BFP Quezon City Fire District' },
            { label: 'QR Cryptographic Signature', value: 'Verified Authentic (SHA-256 Registry Match)' },
          ],
        },
      ];
  }
};
