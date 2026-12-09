export interface PermitFieldEntry {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface PermitFormSection {
  title: string;
  tone?: 'blue' | 'cyan' | 'emerald' | 'slate';
  fields: PermitFieldEntry[];
}

export interface PermitSchemaSeed {
  permitKey: string;
  applicantLastName: string;
  applicantFirstName: string;
  applicantMI: string;
  applicantFullName: string;
  mobileNo: string;
  applicantAddress: string;
  applicantNo?: string;
  applicantStreet?: string;
  applicantBarangay?: string;
  applicantCity?: string;
  applicantZip?: string;
  tinNo?: string;
  lotNo: string;
  blkNo: string;
  tctNo: string;
  taxDecNo: string;
  streetNo?: string;
  street: string;
  barangay: string;
  district: string;
  cityMunicipality: string;
  rawFormData?: Record<string, any>;
}

const PERSON_MAP: Record<
  string,
  {
    lastName: string;
    firstName: string;
    mi: string;
    ownership: string;
    address: string;
    district: string;
    lotNo: string;
    blkNo: string;
    streetNo: string;
    zip: string;
  }
> = {
  building: {
    lastName: 'Alcantara',
    firstName: 'Roberto',
    mi: 'S.',
    ownership: 'Corporation',
    address: 'Unit 2401, Vertex Tower, Commonwealth Ave., Batasan Hills, Quezon City',
    district: 'District 2',
    lotNo: 'Lot 4-B',
    blkNo: 'Block 12',
    streetNo: '148',
    zip: '1126',
  },
  electrical: {
    lastName: 'Reyes',
    firstName: 'Danilo',
    mi: 'M.',
    ownership: 'Corporation',
    address: '33 East Avenue cor. V. Luna Rd., Central, Quezon City',
    district: 'District 4',
    lotNo: 'Lot 14',
    blkNo: 'Block 3',
    streetNo: '33',
    zip: '1100',
  },
  occupancy: {
    lastName: 'Santos',
    firstName: 'Ferdinand',
    mi: 'M.',
    ownership: 'Sole Proprietorship / Individual',
    address: '14 Jasmine Street, Brgy. Fairview, Quezon City',
    district: 'District 5',
    lotNo: 'Lot 14',
    blkNo: 'Block 7',
    streetNo: '14',
    zip: '1118',
  },
  telco: {
    lastName: 'Mendoza',
    firstName: 'Carlo',
    mi: 'V.',
    ownership: 'Corporation',
    address: 'PrimeTel Ops Center, Commonwealth Ave., Brgy. Holy Spirit, Quezon City',
    district: 'District 2',
    lotNo: 'Lot 21-A',
    blkNo: 'Block 9',
    streetNo: '88',
    zip: '1127',
  },
  sign: {
    lastName: 'Lim',
    firstName: 'Clarissa',
    mi: 'T.',
    ownership: 'Corporation',
    address: '8F MetroView Plaza, EDSA cor. North Ave., Brgy. Pag-asa, Quezon City',
    district: 'District 1',
    lotNo: 'Lot 2',
    blkNo: 'Block 1',
    streetNo: '502',
    zip: '1105',
  },
  demolition: {
    lastName: 'Villanueva',
    firstName: 'Antonio',
    mi: 'R.',
    ownership: 'Corporation',
    address: '112 Aurora Blvd., Brgy. Socorro, Cubao, Quezon City',
    district: 'District 3',
    lotNo: 'Lot 6',
    blkNo: 'Block 4',
    streetNo: '112',
    zip: '1109',
  },
  mechanical: {
    lastName: 'Bautista',
    firstName: 'Marco',
    mi: 'L.',
    ownership: 'Corporation',
    address: 'Vertex Prime Tower, Commonwealth Ave., Brgy. Batasan Hills, Quezon City',
    district: 'District 2',
    lotNo: 'Lot 4-B',
    blkNo: 'Block 12',
    streetNo: '148',
    zip: '1126',
  },
  electronics: {
    lastName: 'Cruz',
    firstName: 'Paolo',
    mi: 'D.',
    ownership: 'Corporation',
    address: 'Nexus Tech Hub, Katipunan Ave., Brgy. Loyola Heights, Quezon City',
    district: 'District 3',
    lotNo: 'Lot 9-C',
    blkNo: 'Block 5',
    streetNo: '215',
    zip: '1108',
  },
  fencing: {
    lastName: 'Tan',
    firstName: 'Ricardo',
    mi: 'G.',
    ownership: 'Corporation',
    address: 'Metro Freight Logistics Yard, Quirino Hwy., Brgy. San Bartolome, Quezon City',
    district: 'District 5',
    lotNo: 'Lot 18',
    blkNo: 'Block 2',
    streetNo: '405',
    zip: '1116',
  },
  sidewalk: {
    lastName: 'Soriano',
    firstName: 'Noel',
    mi: 'P.',
    ownership: 'Partnership',
    address: 'BuildPro Site Office, Quezon Ave., Brgy. South Triangle, Quezon City',
    district: 'District 4',
    lotNo: 'Lot 3',
    blkNo: 'Block 6',
    streetNo: '74',
    zip: '1103',
  },
  repair: {
    lastName: 'Dizon',
    firstName: 'Ma. Elena',
    mi: 'C.',
    ownership: 'Sole Proprietorship / Individual',
    address: 'Dizon Commercial Arcade, Timog Ave., Brgy. Sacred Heart, Quezon City',
    district: 'District 4',
    lotNo: 'Lot 11',
    blkNo: 'Block 8',
    streetNo: '62',
    zip: '1103',
  },
  excavation_ground: {
    lastName: 'Ramos',
    firstName: 'Victor',
    mi: 'A.',
    ownership: 'Corporation',
    address: 'Civic Foundations HQ, Visayas Ave., Brgy. Vasra, Quezon City',
    district: 'District 6',
    lotNo: 'Lot 5-A',
    blkNo: 'Block 10',
    streetNo: '190',
    zip: '1128',
  },
  excavation_utilities: {
    lastName: 'Pascual',
    firstName: 'Allan',
    mi: 'B.',
    ownership: 'Corporation',
    address: 'Metro Waterworks Ops, Tandang Sora Ave., Brgy. Culiat, Quezon City',
    district: 'District 6',
    lotNo: 'Lot 7',
    blkNo: 'Block 14',
    streetNo: '310',
    zip: '1128',
  },
  accelerograph: {
    lastName: 'Alcantara',
    firstName: 'Roberto',
    mi: 'S.',
    ownership: 'Corporation',
    address: 'Vertex Heights Tower, Commonwealth Ave., Brgy. Batasan Hills, Quezon City',
    district: 'District 2',
    lotNo: 'Lot 4-B',
    blkNo: 'Block 12',
    streetNo: '148',
    zip: '1126',
  },
  cert_operate_electronics: {
    lastName: 'Cruz',
    firstName: 'Paolo',
    mi: 'D.',
    ownership: 'Corporation',
    address: 'Nexus Smart Systems, Katipunan Ave., Brgy. Loyola Heights, Quezon City',
    district: 'District 3',
    lotNo: 'Lot 9-C',
    blkNo: 'Block 5',
    streetNo: '215',
    zip: '1108',
  },
  cert_use_mechanical: {
    lastName: 'Bautista',
    firstName: 'Marco',
    mi: 'L.',
    ownership: 'Corporation',
    address: 'Grand Central Mall Admin, Regalado Hwy., Brgy. Fairview, Quezon City',
    district: 'District 5',
    lotNo: 'Lot 1',
    blkNo: 'Block 1',
    streetNo: '800',
    zip: '1118',
  },
  cert_operate_accelerograph: {
    lastName: 'Alcantara',
    firstName: 'Roberto',
    mi: 'S.',
    ownership: 'Corporation',
    address: 'Vertex Heights Tower, Commonwealth Ave., Brgy. Batasan Hills, Quezon City',
    district: 'District 2',
    lotNo: 'Lot 4-B',
    blkNo: 'Block 12',
    streetNo: '148',
    zip: '1126',
  },
};

export function getSeedPersonForPermit(permitKey: string) {
  return PERSON_MAP[permitKey] || PERSON_MAP.building;
}

/**
 * Returns the EXACT form sections & required fields matching the corresponding
 * Citizen QC-DBO Application form for all 17 Building & Construction permits.
 */
export function buildExactSubmittedFormSections(seed: PermitSchemaSeed): PermitFormSection[] {
  const p = getSeedPersonForPermit(seed.permitKey);
  const fd = seed.rawFormData || {};

  const lastName = fd.applicantLastName || seed.applicantLastName || p.lastName;
  const firstName = fd.applicantFirstName || seed.applicantFirstName || p.firstName;
  const mi = fd.applicantMI || seed.applicantMI || p.mi;
  const mobile = fd.mobileNo || fd.applicantContact || seed.mobileNo || '+63 917 888 1234';
  const appAddr = fd.applicantAddress || fd.address || seed.applicantAddress || p.address;
  const ownership = fd.formOfOwnership || fd.typeOfOwnership || fd.ownershipType || p.ownership;

  const lotNo = fd.lotNo || seed.lotNo || p.lotNo;
  const blkNo = fd.blkNo || seed.blkNo || p.blkNo;
  const tctNo = fd.tctNo || seed.tctNo;
  const taxDecNo = fd.taxDecNo || seed.taxDecNo;
  const street = fd.street || fd.streetAddress || seed.street;
  const barangay = fd.barangay || seed.barangay;
  const district = fd.district || seed.district || p.district;
  const city = fd.cityMunicipality || fd.city || seed.cityMunicipality || 'Quezon City';
  const isLandOwner = fd.isLandOwner || fd.isRegisteredOwner || 'Yes';

  const standardApplicantSection = (ownershipLabel = 'Type of Ownership'): PermitFormSection => ({
    title: 'Applicant Information',
    tone: 'cyan',
    fields: [
      { label: ownershipLabel, value: ownership },
      { label: 'Last Name', value: lastName },
      { label: 'First Name', value: firstName },
      { label: 'M.I.', value: mi },
      { label: 'Mobile No.', value: mobile },
      { label: 'Applicant Address', value: appAddr },
    ],
  });

  const standardLocationSection = (includeStreetNo = false): PermitFormSection => ({
    title: 'Project Location',
    tone: 'slate',
    fields: [
      { label: 'Lot No.', value: lotNo },
      { label: 'Blk No.', value: blkNo },
      { label: 'TCT No.', value: tctNo },
      { label: 'Tax Dec. No.', value: taxDecNo },
      ...(includeStreetNo ? [{ label: 'No.', value: fd.streetNo || seed.streetNo || p.streetNo }] : []),
      { label: 'Street', value: street },
      { label: 'Barangay', value: barangay },
      { label: 'District', value: district },
      { label: 'City / Municipality', value: city },
    ],
  });

  const landOwnerSection = (): PermitFormSection => ({
    title: 'Land Ownership Declaration',
    tone: 'emerald',
    fields: [
      {
        label: 'Are you the Registered Land Owner?',
        value: isLandOwner === 'no' || isLandOwner === 'No' ? 'No (With Notarized Lessee Authorization)' : 'Yes (Registered Title Holder)',
        highlight: true,
      },
    ],
  });

  switch (seed.permitKey) {
    /* 1. BUILDING PERMIT (QC-DBO-BP) */
    case 'building':
      return [
        {
          title: 'Section 1: Ownership',
          tone: 'blue',
          fields: [
            {
              label: 'Are you the registered owner of the land?',
              value: fd.isRegisteredOwner === 'no' ? 'No' : 'Yes',
              highlight: true,
            },
            { label: 'Form of Ownership of Applicant', value: ownership },
          ],
        },
        standardLocationSection(true),
        {
          title: 'Section 2: Applicant',
          tone: 'cyan',
          fields: [
            { label: 'Last Name', value: lastName },
            { label: 'First Name', value: firstName },
            { label: 'M.I.', value: mi },
            { label: 'Applicant No.', value: fd.applicantNo || seed.applicantNo || p.streetNo },
            { label: 'Applicant Street', value: fd.applicantStreet || seed.applicantStreet || 'Commonwealth Avenue' },
            { label: 'Applicant Barangay', value: fd.applicantBarangay || seed.applicantBarangay || 'Batasan Hills' },
            { label: 'Applicant City', value: fd.applicantCity || seed.applicantCity || 'Quezon City' },
            { label: 'ZIP Code', value: fd.applicantZip || seed.applicantZip || p.zip },
            { label: 'Mobile / Contact No.', value: mobile },
            { label: 'TIN No.', value: fd.tinNo || seed.tinNo || '192-841-002-000', highlight: true },
          ],
        },
      ];

    /* 2. ELECTRICAL PERMIT (QC-DBO-EP) */
    case 'electrical':
      return [
        {
          title: 'Electrical Application Details',
          tone: 'blue',
          fields: [
            { label: 'Is Renewal?', value: fd.isRenewal === 'yes' ? 'Yes (Renewal)' : 'No (New Installation)', highlight: true },
            { label: 'Business Center', value: fd.businessCenter || 'MERALCO Kamuning Business Center', highlight: true },
            { label: 'MERALCO Case No.', value: fd.meralcoCaseNo || 'MRC-2026-8841209', highlight: true },
          ],
        },
        standardLocationSection(false),
        {
          title: 'Ownership & HCDRD Clearance',
          tone: 'emerald',
          fields: [
            { label: 'Form of Ownership', value: ownership },
            { label: 'Registered Land Owner?', value: fd.isLandOwner === 'no' ? 'No' : 'Yes' },
            { label: 'Has HCDRD Certificate?', value: fd.hasHcdrdCert === 'no' ? 'No' : 'Yes (Verified)', highlight: true },
          ],
        },
        {
          title: 'Applicant Information',
          tone: 'cyan',
          fields: [
            { label: 'Last Name', value: lastName },
            { label: 'First Name', value: firstName },
            { label: 'M.I.', value: mi },
            { label: 'Applicant No.', value: fd.applicantNo || p.streetNo },
            { label: 'Applicant Street', value: fd.applicantStreet || 'East Avenue cor. V. Luna Rd.' },
            { label: 'Applicant Barangay', value: fd.applicantBarangay || 'Central' },
            { label: 'Applicant City', value: fd.applicantCity || 'Quezon City' },
            { label: 'ZIP Code', value: fd.applicantZip || p.zip },
            { label: 'Mobile / Contact No.', value: mobile },
          ],
        },
      ];

    /* 3. OCCUPANCY PERMIT (QC-DBO-OP) */
    case 'occupancy':
      return [
        {
          title: 'Occupancy Reference Details',
          tone: 'blue',
          fields: [
            {
              label: 'Has Existing Building Permit?',
              value: fd.hasBuildingPermit === 'no' ? 'No' : 'Yes',
              highlight: true,
            },
            {
              label: 'Building Permit No.',
              value: fd.buildingPermitNo || 'BP-QC-2025-008412',
              highlight: true,
            },
            {
              label: 'Date Issued',
              value: fd.issuedDate || '2025-04-18',
              highlight: true,
            },
          ],
        },
        {
          title: 'Applicant Information',
          tone: 'cyan',
          fields: [
            { label: 'Applicant Full Name', value: fd.applicantName || seed.applicantFullName || `${firstName} ${mi} ${lastName}` },
            { label: 'Applicant Address', value: appAddr },
          ],
        },
      ];

    /* 4. TELCO / CELL TOWER PERMIT (QC-DBO-TP) */
    case 'telco':
      return [
        {
          title: 'Telco / Cell Site Specifications',
          tone: 'blue',
          fields: [
            { label: 'Telco Provider', value: fd.telcoProvider || 'Globe Telecom / PrimeTel Infra Corp.', highlight: true },
            { label: 'Construction Type', value: fd.constructionType || 'Rooftop Macro 5G Monopole Tower (18m)', highlight: true },
          ],
        },
        standardApplicantSection('Ownership Type'),
        standardLocationSection(false),
      ];

    /* 5. SIGN / BILLBOARD PERMIT (QC-DBO-SP) */
    case 'sign':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 6. DEMOLITION PERMIT (QC-DBO-DP) */
    case 'demolition':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 7. MECHANICAL PERMIT (QC-DBO-MP) */
    case 'mechanical':
      return [
        {
          title: 'Mechanical Installations & Special Equipment',
          tone: 'blue',
          fields: [
            {
              label: 'Installations List',
              value:
                Array.isArray(fd.installations) && fd.installations.length > 0
                  ? fd.installations.join(', ')
                  : 'Central Chiller Plant (450 TR), 4x Passenger Elevators, Exhaust Ventilation',
              highlight: true,
            },
            { label: 'Has Tower Cranes?', value: fd.hasTowerCranes === 'yes' ? 'Yes' : 'No' },
            { label: 'Has Heavy Machinery Suspended?', value: fd.hasHeavyMachinerySuspended === 'yes' ? 'Yes' : 'No' },
            { label: 'Has Multi-Level Car Lift?', value: fd.hasMultiLevelCarLift === 'yes' ? 'Yes' : 'No' },
          ],
        },
        standardApplicantSection(),
        standardLocationSection(false),
      ];

    /* 8. ELECTRONICS PERMIT (QC-DBO-ELP) */
    case 'electronics':
      return [
        {
          title: 'Electronics Scope of Work',
          tone: 'blue',
          fields: [
            {
              label: 'Scope of Work',
              value:
                fd.scopeOfWork ||
                'FDAS (Fire Detection & Alarm System), Structured Fiber Cabling, IP-CCTV & Access Control',
              highlight: true,
            },
          ],
        },
        standardApplicantSection(),
        standardLocationSection(false),
      ];

    /* 9. FENCING PERMIT (QC-DBO-FP) */
    case 'fencing':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 10. SIDEWALK / SCAFFOLDING PERMIT (QC-DBO-SWP) */
    case 'sidewalk':
      return [
        {
          title: 'Sidewalk & National Road Classification',
          tone: 'blue',
          fields: [
            {
              label: 'Applying For',
              value: fd.applyingFor || 'Overhead Pedestrian Protective Canopy & Scaffolding Enclosure',
              highlight: true,
            },
            {
              label: 'Is Along National Road?',
              value: fd.isAlongNationalRoad === 'no' ? 'No (City / Barangay Road)' : 'Yes (DPWH Coordination Attached)',
              highlight: true,
            },
          ],
        },
        standardApplicantSection(),
        standardLocationSection(false),
      ];

    /* 11. REPAIR PERMIT (QC-DBO-RP) */
    case 'repair':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 12. EXCAVATION & GROUND PREPARATION (QC-DBO-EXP-GP) */
    case 'excavation_ground':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 13. EXCAVATION FOR UTILITIES (QC-DBO-EXP-UT) */
    case 'excavation_utilities':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 14. ACCELEROGRAPH PERMIT (QC-DBO-ACC) */
    case 'accelerograph':
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];

    /* 15. CERTIFICATE OF COMPLETION / OPERATION — ELECTRONICS (QC-DBO-COE) */
    case 'cert_operate_electronics':
      return [standardApplicantSection(), standardLocationSection(false)];

    /* 16. CERTIFICATE OF USE — MECHANICAL (QC-DBO-CUM) */
    case 'cert_use_mechanical':
      return [
        {
          title: 'Green Building & Land Compliance',
          tone: 'emerald',
          fields: [
            {
              label: 'Is Green Building?',
              value: fd.isGreenBuilding === 'no' ? 'No' : 'Yes (QC Green Seal Compliant)',
              highlight: true,
            },
            {
              label: 'Are you the Registered Land Owner?',
              value: isLandOwner === 'no' || isLandOwner === 'No' ? 'No' : 'Yes',
              highlight: true,
            },
          ],
        },
        standardApplicantSection(),
        standardLocationSection(false),
      ];

    /* 17. CERTIFICATE TO OPERATE — ACCELEROGRAPH (QC-DBO-COA) */
    case 'cert_operate_accelerograph':
    default:
      return [standardApplicantSection(), standardLocationSection(false), landOwnerSection()];
  }
}
