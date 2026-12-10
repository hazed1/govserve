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
  const nestedVal = (obj: any, key: string, fallback: string) => {
    const raw = obj?.[key];
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : fallback;
  };

  switch (input.permitKey) {
    case 'new_business': {
      const appInfo = fd.applicantInfo || {};
      const busInfo = fd.businessInfo || {};
      const opInfo = fd.operationInfo || {};
      const actInfo = fd.activityInfo || {};
      const othInfo = fd.otherInfo || {};
      const tenureRaw = fd.propertyTenure || 'LEASED';
      const tenureLabel =
        tenureRaw === 'OWNED'
          ? 'Owned Property'
          : tenureRaw === 'GOVERNMENT_PROPERTY'
            ? 'Government / Public Market Property'
            : tenureRaw === 'OTHER'
              ? 'Other Property Arrangement'
              : 'Leased / Rented Space';

      return [
        {
          title: 'STEP 1: GENERAL & APPLICANT INFORMATION',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'NEW — New Business Permit', highlight: true },
            {
              label: 'Applicant Role',
              value: fd.applicantType === 'REPRESENTATIVE' ? 'Authorized Representative' : 'Registered Business Owner',
            },
            { label: 'Applicant Full Name', value: nestedVal(appInfo, 'fullName', input.applicantName.split('(')[0].trim()), highlight: true },
            { label: 'Mobile Number', value: nestedVal(appInfo, 'mobile', input.contact || '09175550192') },
            { label: 'Email Address', value: nestedVal(appInfo, 'email', 'juan.delacruz@apexinnovations.ph') },
            { label: 'Guidelines & Certification', value: 'Agreed & Sworn Truth Declaration Signed' },
          ],
        },
        {
          title: 'STEP 2: BASIC DOCUMENTARY REQUIREMENTS (UPLOADED)',
          tone: 'emerald',
          fields: [
            { label: 'Valid Government ID', value: 'Uploaded & OCR Verified (PhilID_Juan_Dela_Cruz.jpg)' },
            { label: 'Business Registration (DTI / SEC / CDA)', value: 'Uploaded & Verified (DTI_Business_Name_Cert_2026.pdf)' },
            { label: 'Proof of Right to Use Business Location', value: 'Uploaded & Verified (Notarized_Contract_of_Lease.pdf)' },
            { label: 'Business Location Photo (Storefront)', value: 'Uploaded & Verified (Storefront_Signage_Entrance.jpg)' },
            { label: 'Other Supporting Documents (Optional)', value: 'Uploaded (Barangay_Business_Clearance_2026.pdf)' },
          ],
        },
        {
          title: 'STEP 3: BUSINESS INFORMATION',
          tone: 'blue',
          fields: [
            { label: 'Registered Business Name', value: nestedVal(busInfo, 'businessName', input.businessName), highlight: true },
            { label: 'Business Type / Organization', value: nestedVal(busInfo, 'businessType', 'Sole Proprietorship') },
            { label: 'Nature of Business', value: nestedVal(busInfo, 'natureOfBusiness', 'Commercial Retail & IT After-Sales Services') },
            { label: 'Business Address', value: nestedVal(busInfo, 'businessAddress', input.address || 'Unit 402, 4th Floor, 123 Quezon Avenue') },
            { label: 'Barangay (Quezon City)', value: nestedVal(busInfo, 'businessBarangay', input.barangay) },
            { label: 'Business Contact Number', value: nestedVal(busInfo, 'businessContact', input.contact || '09175550192') },
            { label: 'Property Tenure / Right to Use', value: tenureLabel },
          ],
        },
        {
          title: 'STEP 4: BUSINESS OPERATION',
          tone: 'slate',
          fields: [
            { label: 'Capital Investment', value: `₱${nestedVal(opInfo, 'capitalInvestment', '1,500,000.00')}`, highlight: true },
            { label: 'Business Floor Area (sq.m.)', value: `${nestedVal(opInfo, 'floorAreaSqm', '120.5')} sq.m.` },
            { label: 'Total Employees', value: `${nestedVal(opInfo, 'totalEmployees', '8')} Personnel` },
            {
              label: 'Employee Breakdown (Male / Female / PWD)',
              value: `Male: ${nestedVal(opInfo, 'maleEmployees', '4')} · Female: ${nestedVal(opInfo, 'femaleEmployees', '3')} · PWD: ${nestedVal(opInfo, 'pwdEmployees', '1')}`,
            },
            { label: 'Delivery Vehicles', value: `${nestedVal(opInfo, 'deliveryVehicles', '2')} Units` },
            { label: 'Monthly Rental', value: `₱${nestedVal(opInfo, 'monthlyRental', '45,000.00')}` },
            { label: 'Lessor Name', value: nestedVal(opInfo, 'lessorName', 'Ayala Commercial Land Corp.') },
            { label: 'Lessor Contact Number', value: nestedVal(opInfo, 'lessorContact', '+63 917 123 4567') },
          ],
        },
        {
          title: 'STEP 5: BUSINESS ACTIVITY',
          tone: 'cyan',
          fields: [
            { label: 'PSIC Code', value: nestedVal(actInfo, 'psicCode', '4741 — Retail sale of ICT equipment') },
            { label: 'Line of Business', value: nestedVal(actInfo, 'lineOfBusiness', 'Retail of Consumer Electronics & Accessories') },
            { label: 'Products & Services Offered', value: nestedVal(actInfo, 'productsServices', 'Computers, Mobile Accessories, Hardware Diagnostics & Repair') },
            { label: 'Operating Hours', value: nestedVal(actInfo, 'operatingHours', '09:00 AM – 08:00 PM') },
            { label: 'Days Open', value: nestedVal(actInfo, 'daysOpen', 'Monday to Saturday (6 Days/Week)') },
          ],
        },
        {
          title: 'STEP 6: OTHER REQUIRED INFORMATION',
          tone: 'slate',
          fields: [
            { label: 'Emergency Contact Name', value: nestedVal(othInfo, 'emergencyContactName', 'Maria Santos') },
            { label: 'Emergency Contact Number', value: nestedVal(othInfo, 'emergencyContactNumber', '+63 918 987 6543') },
            { label: 'Relationship to Owner', value: nestedVal(othInfo, 'emergencyContactRelation', 'Operations Manager / Spouse') },
            { label: 'Sanitary Permit Status', value: othInfo.hasSanitaryPermit === false ? 'Pending Inspection' : 'Compliant / On-File' },
            { label: 'Fire Safety Clearance (FSIC)', value: othInfo.hasFireSafetyClearance === false ? 'Pending Inspection' : 'Compliant / On-File' },
            { label: 'Zoning / Locational Clearance', value: othInfo.hasZoningClearance === false ? 'Pending Verification' : 'Compliant / On-File' },
          ],
        },
      ];
    }

    case 'renewal_business':
      return [
        {
          title: 'SECTION 1: OLD BUSINESS PERMIT RECORD (PREVIOUS PERMIT)',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'RENEWAL — Annual Business Permit Renewal (CY 2026)', highlight: true },
            { label: 'Renewal Tracking No.', value: val('trackingNo', 'RNW-QC-2026-094182') },
            { label: 'Registered Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Owner / Taxpayer', value: val('owner', input.applicantName.split('(')[0].trim()) },
            { label: "Mayor's Permit Ref No.", value: val('permitNo', 'BP-2025-00123') },
            { label: 'Business ID Number (BIN)', value: val('bin', 'BIN-QC-2025-008921') },
            { label: 'Registered Location / Address', value: val('address', input.address || '88 Commonwealth Ave., Brgy. Diliman, Quezon City') },
            { label: 'Prior Official Receipt (O.R.)', value: val('orNo', 'OR-2025-88191') },
            { label: 'Line of Business (PSIC)', value: val('lineOfBusiness', 'PSIC 4711 — Retail Groceries & General Merchandise') },
          ],
        },
        {
          title: 'SECTION 2: GROSS SALES DECLARATION & TAX SCHEDULE',
          tone: 'cyan',
          fields: [
            { label: 'Declared Prior Year Gross Sales', value: `₱${val('grossSales', '2,850,000.00')}`, highlight: true },
            { label: 'Tax Payment Plan', value: val('paymentPlan', 'Annual Full Payment (10% Prompt Payment Discount)') },
            { label: 'Sworn Undertaking', value: 'Signed & Certified Accurate by Taxpayer' },
          ],
        },
        {
          title: 'SECTION 3: MANDATORY RENEWAL DOCUMENTS (UPLOADED)',
          tone: 'emerald',
          fields: [
            { label: '1. BIR ITR / Certified Gross Receipts', value: 'Uploaded & Verified (BIR_ITR_Gross_Receipts_CY2025.pdf)' },
            { label: '2. Barangay Business Clearance (CY 2026)', value: 'Uploaded & Verified (Brgy_Diliman_Clearance_CY2026.pdf)' },
            { label: "3. Prior Year Mayor's Permit (CY 2025)", value: 'Uploaded & Verified (Mayors_Permit_CY2025.pdf)' },
          ],
        },
      ];

    case 'amendment_business':
      return [
        {
          title: 'SECTION 1: EXISTING BUSINESS RECORD',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'AMENDMENT — Business Permit Amendment', highlight: true },
            { label: 'Amendment Reference No.', value: val('amendRefNo', 'AMD-QC-2026-008194') },
            { label: "Active Mayor's Permit No.", value: val('permitNo', 'BP-2026-003410') },
            { label: 'Registered Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Registered Owner / Officer', value: input.applicantName.split('(')[0].trim() },
            { label: 'Concerned Quezon City Barangay', value: val('amendBarangay', input.barangay) },
          ],
        },
        {
          title: 'SECTION 2: AMENDMENT CLASSIFICATION & AMENDED PARTICULARS',
          tone: 'cyan',
          fields: [
            { label: 'Classification / Amendment Type', value: val('amendmentType', 'Change of Address / Relocation'), highlight: true },
            { label: 'New Complete Physical Address (QC)', value: val('amendedValue', 'Unit 1205, Cyberpark Tower 2, Araneta City, Brgy. Socorro, QC') },
            { label: 'Tenancy / Property Status', value: val('tenancyStatus', 'Commercial Leased / Rented Space') },
            { label: 'Operational Reason / Justification', value: val('amendReason', 'Relocation to larger commercial office floor area inside Araneta City Cyberpark to accommodate expanded IT operations.') },
            { label: 'Sworn Declaration', value: 'Confirmed & Digitally Signed' },
          ],
        },
        {
          title: 'SECTION 3: QC BPLO DOCUMENTARY REQUIREMENTS CHECKLIST',
          tone: 'emerald',
          fields: [
            { label: '1. Primary Registration (DTI / SEC / CDA)', value: 'Uploaded & Verified (SEC_Amended_Articles_2026.pdf)' },
            { label: '2. Updated Barangay Clearance', value: 'Uploaded & Verified (Brgy_Socorro_Clearance_2026.pdf)' },
            { label: '3. Notarized Legal Instrument / Board Res.', value: 'Uploaded & Verified (Notarized_Board_Resolution_Relocation.pdf)' },
          ],
        },
      ];

    case 'special_permit':
      return [
        {
          title: 'STEP 2: BASIC DOCUMENTARY REQUIREMENTS (UPLOADED)',
          tone: 'emerald',
          fields: [
            { label: 'Request Letter to BPLD Head (Required)', value: 'Uploaded & Verified (BPLD_Event_Request_Letter.pdf)' },
            { label: 'Proof of Business Registration (DTI/SEC/CDA) + TCT/Tax Dec (Required)', value: 'Uploaded & Verified (SEC_Cert_and_TaxDec.pdf)' },
            { label: 'Contract of Lease / Tax Declaration (Required)', value: 'Uploaded & Verified (Venue_Lease_Authorization.pdf)' },
            { label: 'Special Working Permit (SWP) — If Foreigner', value: 'Not Applicable (Local Entity)' },
            { label: 'Special Permit from City Councilor (Seasonal)', value: 'Not Applicable' },
            { label: 'Occupancy Permit (When Applicable)', value: 'Uploaded & Verified (Venue_Occupancy_Permit.pdf)' },
            { label: 'Sketch and Photos of Location of Business', value: 'Uploaded & Verified (Tomas_Morato_Site_Layout_Photos.jpg)' },
            { label: 'Other Documentary File/s (Optional)', value: 'Uploaded (Barangay_Event_Endorsement_and_Safety_Plan.pdf)' },
          ],
        },
        {
          title: 'STEP 3: BUSINESS & EVENT ORGANIZER INFORMATION',
          tone: 'blue',
          fields: [
            { label: 'Application Type', value: 'SPECIAL PERMIT — Short-Term Commercial / Event', highlight: true },
            { label: 'Special Permit Ref. No.', value: val('specialRefNumber', 'SP-QC-2026-004921') },
            { label: 'Business Name / Organizing Entity', value: val('businessName', input.businessName), highlight: true },
            { label: 'Taxpayer Identification Number (TIN)', value: val('tin', '412-880-319-000') },
            { label: 'DTI / SEC / CDA Registration No.', value: val('dtiSecNumber', 'CS202408912') },
            { label: 'Registered Business Address (QC Jurisdiction)', value: val('registeredAddress', '104 Scout Borromeo St., Brgy. South Triangle, Quezon City') },
            { label: 'Authorized Representative / Event Promoter', value: val('organizerName', 'Patricia Lim') },
            { label: 'Contact Mobile Number (11 digits)', value: val('organizerContact', '09178429910') },
            { label: 'Official Email Address', value: val('organizerEmail', 'events@qcnightmarket.ph') },
          ],
        },
        {
          title: 'STEP 4: BUSINESS OPERATION & SHORT-TERM CATEGORY',
          tone: 'slate',
          fields: [
            { label: 'Nature / Category of Short-Term Special Operation', value: val('operationType', 'Bazaar, Temporary Flea Market & Food Festival'), highlight: true },
            { label: 'Daily Operating Hours', value: `${val('operatingHours', '7')} Hours / Day (04:00 PM – 11:00 PM)` },
            { label: 'Estimated Daily Foot Traffic / Expected Attendees', value: `${val('expectedAttendees', '1200')} Attendees / Day` },
            { label: 'Total Venue Area (sq. meters)', value: `${val('venueArea', '1800')} sq. meters` },
            { label: 'Sound Amplification / Loudspeakers Used', value: fd.soundAmplification === false ? 'No' : 'Yes (Subject to QC Noise Ordinance)' },
          ],
        },
        {
          title: 'STEP 5: BUSINESS ACTIVITY & ANCILLARY COMMERCIAL LINES',
          tone: 'cyan',
          fields: [
            { label: 'Specific Commercial Activity / Products Offered', value: val('commercialActivity', 'Artisanal Local Food Stalls, Crafts, Apparel & Live Acoustic Stage') },
            { label: 'Number of Temporary Commercial Booths / Stalls', value: `${val('boothCount', '36')} Booths / Stalls` },
            { label: 'Admission / Ticket Structure', value: val('admissionType', 'Free Public Admission (No Tickets)') },
            { label: 'On-site Food & Beverage Handling / Cooking', value: fd.foodSelling === false ? 'No' : 'Yes (QC Health Sanitary Clearance Included)' },
            { label: 'High-Voltage Generator Set / Auxiliary Plant', value: fd.generatorEquipment === true ? 'Yes (QC OBO Electrical Permit Included)' : 'No (Venue Grid Power Only)' },
          ],
        },
        {
          title: 'STEP 6: EVENT LOCATION, DATES & BARANGAY JURISDICTION',
          tone: 'blue',
          fields: [
            { label: 'Event Title / Exhibition Name', value: val('eventTitle', 'QC Artisanal Food & Weekend Bazaar 2026'), highlight: true },
            { label: 'Venue / Facility Name', value: val('venue', 'Tomas Morato Open Grounds') },
            { label: 'Quezon City Barangay Location', value: val('barangay', 'South Triangle / Tomas Morato') },
            { label: 'Exact Venue Address in Quezon City', value: val('venueAddress', 'Tomas Morato Ave. cor. Scout Limbaga, Brgy. South Triangle, Quezon City') },
            { label: 'Event Start Date', value: val('startDate', '2026-12-18') },
            { label: 'Event End Date', value: val('endDate', '2026-12-20') },
            { label: 'Designated Safety Marshall / Emergency Officer', value: val('safetyOfficer', 'Engr. Ricardo Castro (QC Certified Safety Officer)') },
          ],
        },
      ];

    case 'occupational_regular':
    case 'occupational_first_time': {
      const isFirstTime = input.permitKey === 'occupational_first_time';
      return [
        {
          title: '1. WORKER & EMPLOYER PROFILE',
          tone: 'blue',
          fields: [
            {
              label: 'Applicant Category',
              value: isFirstTime
                ? 'First-Time Jobseeker (RA 11261) — 100% FREE (₱0.00) with Barangay / PESO Cert'
                : 'Regular Employee Application — Standard QC BPLD Tariff: ₱170.00 (Permit + Doc Stamp)',
              highlight: true,
            },
            {
              label: 'Worker Full Legal Name',
              value: val('fullName', input.applicantName.split('(')[0].trim()),
              highlight: true,
            },
            {
              label: 'Mobile Contact Number',
              value: val('contactNumber', isFirstTime ? '09274418820' : '09176253314'),
            },
            {
              label: 'Work Position / Category',
              value: val(
                'occupationCategory',
                isFirstTime
                  ? 'Food Handler / Kitchen Staff (Requires Green Health Card)'
                  : 'Cashier / Retail Staff (Requires Yellow/Pink Health Card)'
              ),
            },
            {
              label: 'Employer / Company Establishment Name in QC',
              value: val('employerName', input.businessName),
            },
            {
              label: 'Workplace QC Address / Barangay',
              value: val(
                'employerAddress',
                isFirstTime
                  ? 'Katipunan Ave., Brgy. Loyola Heights, Quezon City'
                  : 'North Ave. cor. EDSA, Brgy. Santo Cristo, Quezon City'
              ),
            },
          ],
        },
        {
          title: '2. MANDATORY CLEARANCE & DOCUMENT UPLOADS',
          tone: 'emerald',
          fields: [
            {
              label: '1. QC Health Certificate / Sanitary Permit Card (Required)',
              value: 'Uploaded & Verified (QC_Health_Certificate_2026.pdf)',
            },
            {
              label: '2. Valid Police Clearance or NBI Clearance (Required)',
              value: 'Uploaded & Verified (PNP_Police_Clearance_QC.pdf)',
            },
            {
              label: '3. Barangay Work Clearance (Required)',
              value: `Uploaded & Verified (Barangay_Work_Clearance_${input.barangay.replace(/\s+/g, '_')}.pdf)`,
            },
            {
              label: '4. Valid Government-Issued Photo ID with Signature (Required)',
              value: 'Uploaded & Verified (QC_Citizen_ID_FrontBack.jpg)',
            },
            {
              label: isFirstTime
                ? '5. Barangay / PESO First-Time Jobseeker Certificate (RA 11261) (Required)'
                : '5. Community Tax Certificate (Cedula) / Supporting Doc (Optional)',
              value: isFirstTime
                ? 'Uploaded & Verified (RA11261_FirstTime_Jobseeker_Cert.pdf)'
                : 'Uploaded & Verified (Community_Tax_Certificate_Cedula_2026.pdf)',
            },
          ],
        },
      ];
    }

    case 'bis_ctc_request':
      return [
        {
          title: '1. VERIFIED REGISTERED BUSINESS IN QC BPLD',
          tone: 'blue',
          fields: [
            { label: 'Permit No. / Business BIN', value: val('bisSearchQuery', 'BP-2026-48190'), highlight: true },
            { label: 'Business Name', value: val('businessName', input.businessName), highlight: true },
            { label: 'Permit Reference', value: val('permitNo', 'BP-2026-48190') },
            { label: 'Registered Owner', value: val('owner', 'Juan Santos Dela Cruz') },
            { label: 'Registered Location', value: val('location', 'Brgy. San Antonio, Quezon City') },
          ],
        },
        {
          title: '2. CERTIFICATION TYPE & PURPOSE',
          tone: 'cyan',
          fields: [
            {
              label: 'Document Requested',
              value: val('bisCertType', "Certified True Copy (CTC) of Mayor's Permit"),
              highlight: true,
            },
            {
              label: 'Purpose of Request',
              value: val('bisPurpose', 'Bank Requirement / Commercial Loan Application'),
            },
          ],
        },
        {
          title: '3. MANDATORY DOCUMENT & ID UPLOADS',
          tone: 'emerald',
          fields: [
            {
              label: '1. Valid Government-Issued Photo ID of Business Owner / Signatory (Required)',
              value: 'Uploaded & Verified (QC_Citizen_ID_Juan_Dela_Cruz.jpg)',
            },
            {
              label: "2. Copy of Previous Mayor's Permit or Official Receipt (OR) (Required)",
              value: 'Uploaded & Verified (Mayors_Permit_ABC_Trading_CY2026.pdf)',
            },
            {
              label: '3. DTI Certificate of Business Name / SEC Certificate & Articles (Required)',
              value: 'Uploaded & Verified (DTI_Certificate_Of_Business_Name_Registration.pdf)',
            },
            {
              label: "4. Special Power of Attorney (SPA) or Secretary's Certificate (Optional)",
              value: 'Uploaded & Verified (Special_Power_Of_Attorney_Notarized.pdf)',
            },
            {
              label: '5. Affidavit of Loss (Optional / Conditional)',
              value: 'Not Applicable (Original Permit Intact)',
            },
          ],
        },
      ];

    case 'permit_verification_qr':
    default:
      return [
        {
          title: '1. REGISTERED BUSINESS DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Business Trade Name', value: val('businessName', input.businessName), highlight: true },
            { label: "Mayor's Permit No.", value: val('permitNo', 'MP-2026-48190'), highlight: true },
            { label: 'Business ID Number (BIN)', value: val('bin', 'BIN-QC-2026-08192') },
            { label: 'Registered Owner / Taxpayer', value: val('owner', 'Roberto Tan') },
            { label: 'Official Business Address', value: val('address', '45 Kamuning Road, Brgy. Kamuning, QC') },
            { label: 'Registration Validity', value: 'Valid until December 31, 2026', highlight: true },
            { label: 'Official Seal', value: 'QC-BPLD-AUTH-2026' },
          ],
        },
        {
          title: '2. CLEARANCES STATUS',
          tone: 'emerald',
          fields: [
            { label: 'Barangay Clearance', value: 'Cleared' },
            { label: 'Sanitary / Health', value: 'Complied' },
            { label: 'Fire Safety (FSIC)', value: 'Issued' },
            { label: 'Business Tax', value: 'Fully Paid (CY2026)', highlight: true },
          ],
        },
      ];
  }
};
