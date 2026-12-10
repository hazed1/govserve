export interface TransportFieldEntry {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface TransportFormSection {
  title: string;
  tone?: 'blue' | 'cyan' | 'emerald' | 'slate';
  fields: TransportFieldEntry[];
}

export type TransportServiceCardKey =
  | 'transport_vehicle_permit'
  | 'franchise_renewal'
  | 'amendment_substitution'
  | 'special_trip_clearance';

export interface TransportCatalogDef {
  key: string;
  code: string;
  serviceCard: TransportServiceCardKey;
  serviceCardLabel: string;
  displayName: string;
  processingDays: string;
  defaultApplicant: string;
  defaultUnitSummary: string;
  defaultBarangay: string;
}

export const TRANSPORT_SERVICE_CARDS: { key: TransportServiceCardKey; label: string }[] = [
  { key: 'transport_vehicle_permit', label: 'Apply for Transport & Vehicle Permit' },
  { key: 'franchise_renewal', label: 'Franchise Renewal' },
  { key: 'amendment_substitution', label: 'Amendment & Substitution' },
  { key: 'special_trip_clearance', label: 'Special Trip Clearance' },
];

export const ORDERED_TRANSPORT_PERMITS: TransportCatalogDef[] = [
  // Card 1: Apply for Transport & Vehicle Permit (3 Presets / Vehicle Categories)
  {
    key: 'new_mtop_tricycle',
    code: 'QC-TRB-MTOP',
    serviceCard: 'transport_vehicle_permit',
    serviceCardLabel: 'Transport & Vehicle Permit',
    displayName: 'Transport & Vehicle Permit — Motorized Tricycle (MTOP)',
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Ramon S. Dela Cruz (Fairview-Regalado TODA — 4829-QC)',
    defaultUnitSummary: 'Kawasaki Barako II 175cc (4829-QC)',
    defaultBarangay: 'Barangay Fairview',
  },
  {
    key: 'new_puj_modern',
    code: 'QC-TRB-PUJ',
    serviceCard: 'transport_vehicle_permit',
    serviceCardLabel: 'Transport & Vehicle Permit',
    displayName: 'Transport & Vehicle Permit — Public Utility Jeepney (PUJ Modern)',
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Mateo G. Reyes (Commonwealth-Cubao Coop — NBE-8821)',
    defaultUnitSummary: 'Isuzu QKR Class 2 Modern PUJ (NBE-8821)',
    defaultBarangay: 'Barangay Holy Spirit',
  },
  {
    key: 'new_uv_express',
    code: 'QC-TRB-UV',
    serviceCard: 'transport_vehicle_permit',
    serviceCardLabel: 'Transport & Vehicle Permit',
    displayName: 'Transport & Vehicle Permit — UV Express / Van-for-Hire',
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Danilo E. Bautista (Project 8 UV Operators — NBP-5510)',
    defaultUnitSummary: 'Toyota HiAce Commuter 15-Seater (NBP-5510)',
    defaultBarangay: 'Barangay Project 8',
  },
  // Card 2: Franchise Renewal
  {
    key: 'franchise_renewal',
    code: 'QC-TRB-REN',
    serviceCard: 'franchise_renewal',
    serviceCardLabel: 'Franchise Renewal',
    displayName: 'Franchise Renewal — Annual MTOP Renewal',
    processingDays: '1–2 Business Days',
    defaultApplicant: 'Rodrigo M. Alcantara (Novaliches Bayan TODA — MTOP-2024-0099)',
    defaultUnitSummary: 'Tricycle MTOP (QC-44109)',
    defaultBarangay: 'Barangay Novaliches Proper',
  },
  // Card 3: Amendment & Substitution (3 Amendment Types)
  {
    key: 'amend_vehicle_substitution',
    code: 'QC-TRB-SUB',
    serviceCard: 'amendment_substitution',
    serviceCardLabel: 'Amendment & Substitution',
    displayName: 'Amendment & Substitution — Vehicle Unit Substitution',
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Juan Dela Cruz (MTOP-2025-0412)',
    defaultUnitSummary: 'Vehicle Unit Substitution (MTOP-2025-0412)',
    defaultBarangay: 'Barangay Batasan Hills',
  },
  {
    key: 'amend_plate_change',
    code: 'QC-TRB-PLT',
    serviceCard: 'amendment_substitution',
    serviceCardLabel: 'Amendment & Substitution',
    displayName: 'Amendment & Substitution — Plate Number Change',
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Ramon S. Bautista (MTOP-2024-0319)',
    defaultUnitSummary: 'Plate Number Update (MTOP-2024-0319)',
    defaultBarangay: 'Barangay Commonwealth',
  },
  {
    key: 'amend_ownership_transfer',
    code: 'QC-TRB-TRF',
    serviceCard: 'amendment_substitution',
    serviceCardLabel: 'Amendment & Substitution',
    displayName: 'Amendment & Substitution — Transfer of Ownership',
    processingDays: '2–3 Working Days',
    defaultApplicant: 'Ernesto V. Navarro (MTOP-2023-0745)',
    defaultUnitSummary: 'Franchise Ownership Transfer (MTOP-2023-0745)',
    defaultBarangay: 'Barangay Cubao',
  },
  // Card 4: Special Trip Clearance
  {
    key: 'special_trip_clearance',
    code: 'QC-TRB-STP',
    serviceCard: 'special_trip_clearance',
    serviceCardLabel: 'Special Trip Clearance',
    displayName: 'Special Trip Clearance — Out-of-Zone Transit Pass',
    processingDays: 'Same-Day / 24 Hours',
    defaultApplicant: 'Eduardo L. Soriano (Batasan Hills TODA — MTOP-2026-0184)',
    defaultUnitSummary: 'Special Trip Pass (STP-2026-0391)',
    defaultBarangay: 'Barangay Batasan Hills',
  },
];

export interface TransportSchemaInput {
  permitKey: string;
  applicantName: string;
  barangay: string;
  contact?: string;
  rawFormData?: Record<string, any>;
}

export const buildTransportSubmittedFormSections = (
  input: TransportSchemaInput
): TransportFormSection[] => {
  const fd = input.rawFormData || {};
  const val = (key: string, fallback: string) => {
    const raw = fd[key];
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : fallback;
  };

  switch (input.permitKey) {
    case 'new_mtop_tricycle':
      return [
        {
          title: '1. OPERATOR & DRIVER ID PROFILE',
          tone: 'blue',
          fields: [
            { label: 'Operator Name', value: val('operatorName', 'Ramon S. Dela Cruz'), highlight: true },
            { label: 'Operator Contact', value: val('operatorContact', '+63 917 444 8899') },
            { label: 'Operator Address', value: val('operatorAddress', 'Block 14, Lot 22, Dahlia St., Brgy. Fairview, Quezon City') },
            { label: "Driver's License No.", value: val('driverLicenseNo', 'N02-14-884920') },
            { label: "Driver's License Expiry", value: val('driverLicenseExpiry', '2028-11-15') },
            { label: 'Valid ID Type', value: val('idType', "Professional Driver's License (LTO Philippines)") },
            { label: 'Valid ID Number', value: val('idNumber', 'N02-14-884920') },
            { label: 'Date of Birth', value: val('dateOfBirth', '1984-06-22') },
          ],
        },
        {
          title: '2. VEHICLE & ROUTE DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Vehicle Category', value: val('vehicleCategory', 'Motorized Tricycle-for-Hire (MTOP)'), highlight: true },
            { label: 'Plate Number', value: val('plateNumber', '4829-QC'), highlight: true },
            { label: 'Engine Number', value: val('engineNumber', 'KB4-992140') },
            { label: 'Chassis Number', value: val('chassisNumber', 'CH-2023-QC-88192') },
            { label: 'Make & Model', value: val('makeModel', 'Kawasaki Barako II 175cc with Sidecar') },
            { label: 'Year Model', value: val('yearModel', '2023') },
            { label: 'Fuel Type', value: val('fuelType', 'Gasoline (Euro 4 Compliant)') },
            { label: 'TODA / Association', value: val('todaAssociation', 'Fairview-Regalado TODA Federation Inc.') },
            { label: 'TODA Body Number', value: val('todaBodyNumber', 'BODY-FRV-042') },
            { label: 'Route Designation', value: val('routeDesignation', 'Route Zone 2: Fairview Terraces to Dahlia Wet Market via Regalado Highway') },
          ],
        },
        {
          title: '3. UPLOADED DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'LTO Official Receipt / Certificate of Registration (OR/CR)', value: 'Uploaded & Verified (LTO_ORCR_4829QC.png)' },
            { label: 'TODA / Route Endorsement', value: 'Uploaded & Verified (TODA_Barangay_Endorsement_FRV042.png)' },
            { label: "Operator Valid ID / Driver's License", value: 'Uploaded & Verified (LTO_Professional_License_RamonDelaCruz.png)' },
          ],
        },
      ];

    case 'new_puj_modern':
      return [
        {
          title: '1. OPERATOR & DRIVER ID PROFILE',
          tone: 'blue',
          fields: [
            { label: 'Operator Name', value: val('operatorName', 'Mateo G. Reyes'), highlight: true },
            { label: 'Operator Contact', value: val('operatorContact', '+63 920 888 1122') },
            { label: 'Operator Address', value: val('operatorAddress', '88 Commonwealth Avenue, Brgy. Holy Spirit, Quezon City') },
            { label: "Driver's License No.", value: val('driverLicenseNo', 'N01-08-339182') },
            { label: "Driver's License Expiry", value: val('driverLicenseExpiry', '2029-03-20') },
            { label: 'Valid ID Type', value: val('idType', 'Unified Multi-Purpose ID (UMID)') },
            { label: 'Valid ID Number', value: val('idNumber', 'CRN-0033-991204-1') },
            { label: 'Date of Birth', value: val('dateOfBirth', '1979-04-12') },
          ],
        },
        {
          title: '2. VEHICLE & ROUTE DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Vehicle Category', value: val('vehicleCategory', 'Public Utility Jeepney (PUJ Modern)'), highlight: true },
            { label: 'Plate Number', value: val('plateNumber', 'NBE-8821'), highlight: true },
            { label: 'Engine Number', value: val('engineNumber', '4JB1-T-889021') },
            { label: 'Chassis Number', value: val('chassisNumber', 'CH-ISZ-2024-55102') },
            { label: 'Make & Model', value: val('makeModel', 'Isuzu QKR Class 2 Euro 4 Modern PUJ') },
            { label: 'Year Model', value: val('yearModel', '2024') },
            { label: 'Fuel Type', value: val('fuelType', 'Clean Diesel (Euro 4)') },
            { label: 'TODA / Transport Cooperative', value: val('todaAssociation', 'Commonwealth-Cubao Transport Cooperative') },
            { label: 'Body Number', value: val('todaBodyNumber', 'COOP-QC-118') },
            { label: 'Route Designation', value: val('routeDesignation', 'Route 10: Fairview to Cubao Gateway via Quezon Avenue & EDSA') },
          ],
        },
        {
          title: '3. UPLOADED DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'LTO Official Receipt / Certificate of Registration (OR/CR)', value: 'Uploaded & Verified (LTO_ORCR_Modern_PUJ_NBE8821.png)' },
            { label: 'LTFRB Route / Cooperative Endorsement', value: 'Uploaded & Verified (LTFRB_Route_CPC_Endorsement.png)' },
            { label: "Operator Valid ID / Driver's License", value: 'Uploaded & Verified (Operator_License_MateoReyes.png)' },
          ],
        },
      ];

    case 'new_uv_express':
      return [
        {
          title: '1. OPERATOR & DRIVER ID PROFILE',
          tone: 'blue',
          fields: [
            { label: 'Operator Name', value: val('operatorName', 'Danilo E. Bautista'), highlight: true },
            { label: 'Operator Contact', value: val('operatorContact', '+63 918 222 3456') },
            { label: 'Operator Address', value: val('operatorAddress', '15 Mindanao Ave., Project 8, Quezon City') },
            { label: "Driver's License No.", value: val('driverLicenseNo', 'N04-11-662019') },
            { label: "Driver's License Expiry", value: val('driverLicenseExpiry', '2028-08-30') },
            { label: 'Valid ID Type', value: val('idType', "Professional Driver's License (LTO Philippines)") },
            { label: 'Valid ID Number', value: val('idNumber', 'N04-11-662019') },
            { label: 'Date of Birth', value: val('dateOfBirth', '1981-09-14') },
          ],
        },
        {
          title: '2. VEHICLE & ROUTE DETAILS',
          tone: 'cyan',
          fields: [
            { label: 'Vehicle Category', value: val('vehicleCategory', 'UV Express / Van-for-Hire'), highlight: true },
            { label: 'Plate Number', value: val('plateNumber', 'NBP-5510'), highlight: true },
            { label: 'Engine Number', value: val('engineNumber', '2KD-FTV-771239') },
            { label: 'Chassis Number', value: val('chassisNumber', 'KDH200-0099412') },
            { label: 'Make & Model', value: val('makeModel', 'Toyota HiAce Commuter 15-Seater') },
            { label: 'Year Model', value: val('yearModel', '2022') },
            { label: 'Fuel Type', value: val('fuelType', 'Diesel (Euro 4 Compliant)') },
            { label: 'Transport Cooperative', value: val('todaAssociation', 'Project 8 – Trinoma UV Express Transport Corp.') },
            { label: 'Body Number', value: val('todaBodyNumber', 'UVX-QC-209') },
            { label: 'Route Designation', value: val('routeDesignation', 'SM North EDSA / Trinoma to Buendia via Mindanao Ave. & EDSA') },
          ],
        },
        {
          title: '3. UPLOADED DOCUMENTS',
          tone: 'emerald',
          fields: [
            { label: 'LTO Official Receipt / Certificate of Registration (OR/CR)', value: 'Uploaded & Verified (LTO_ORCR_UVExpress_NBP5510.png)' },
            { label: 'LTFRB UV Route Certificate', value: 'Uploaded & Verified (LTFRB_UV_Route_Certificate.png)' },
            { label: "Operator Valid ID / Driver's License", value: 'Uploaded & Verified (Drivers_License_DaniloBautista.png)' },
          ],
        },
      ];

    case 'franchise_renewal':
      return [
        {
          title: '1. FRANCHISE & OPERATOR INFORMATION',
          tone: 'blue',
          fields: [
            { label: 'Franchise No. (MTOP)', value: val('franchiseNo', 'MTOP-2024-0099'), highlight: true },
            { label: 'Owner Name', value: val('ownerName', 'Rodrigo M. Alcantara'), highlight: true },
            { label: 'Contact No.', value: val('contactNo', '+63 919 777 3344') },
            { label: 'Email Address', value: val('email', 'rodrigo.alcantara@example.com') },
            { label: 'Vehicle Type', value: val('vehicleType', 'Tricycle (MTOP)') },
            { label: 'Plate No.', value: val('plateNo', 'QC-44109') },
            { label: 'TODA Association', value: val('todaAssociation', 'Novaliches Bayan TODA (NBTODA)') },
          ],
        },
        {
          title: '2. MANDATORY RENEWAL DOCUMENTS (UPLOADED)',
          tone: 'emerald',
          fields: [
            { label: '1. Previous Franchise Permit (Required)', value: 'Uploaded & Verified (MTOP_Certificate_2025.jpg)' },
            { label: '2. Valid Government ID (Required)', value: 'Uploaded & Verified (Drivers_License_Alcantara.jpg)' },
            { label: '3. Official Receipt / Payment Proof (Required)', value: 'Uploaded & Verified (City_Treasurer_OR_1250.pdf)' },
            { label: '4. Vehicle Documents — LTO OR / CR (Required)', value: 'Uploaded & Verified (LTO_ORCR_QC44109_2026.pdf)' },
          ],
        },
      ];

    case 'amend_vehicle_substitution':
      return [
        {
          title: '1. FRANCHISE & AMENDMENT DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Amendment Type', value: 'Vehicle Unit Substitution', highlight: true },
            { label: 'Franchise No.', value: val('franchiseNo', 'MTOP-2025-0412'), highlight: true },
            { label: 'Owner Name', value: val('ownerName', 'Juan Dela Cruz') },
            { label: 'Contact No.', value: val('contactNo', '+63 917 888 2941') },
            { label: 'Email Address', value: val('email', 'citizen@govserve.ph') },
          ],
        },
        {
          title: '2. REQUIRED DOCUMENTS — VEHICLE UNIT SUBSTITUTION',
          tone: 'emerald',
          fields: [
            { label: 'Deed of Sale (Required)', value: 'Uploaded & Verified (Notarized_Deed_of_Sale_NewUnit.pdf)' },
            { label: 'New Engine LTO Certificate (Required)', value: 'Uploaded & Verified (LTO_CR_OR_NewEngine_2026.pdf)' },
            { label: 'Vehicle Inspection Photo (Required)', value: 'Uploaded & Verified (Physical_Inspection_FrontSide_BodyNo.jpg)' },
            { label: 'Route / Coop Endorsement (Required)', value: 'Uploaded & Verified (TODA_Board_Resolution_Substitution.pdf)' },
            { label: 'Other Supporting Document (Optional)', value: 'Uploaded (Affidavit_of_Unit_Replacement.pdf)' },
          ],
        },
      ];

    case 'amend_plate_change':
      return [
        {
          title: '1. FRANCHISE & AMENDMENT DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Amendment Type', value: 'Plate Number Change', highlight: true },
            { label: 'Franchise No.', value: val('franchiseNo', 'MTOP-2024-0319'), highlight: true },
            { label: 'Owner Name', value: val('ownerName', 'Ramon S. Bautista') },
            { label: 'Contact No.', value: val('contactNo', '+63 918 222 3344') },
            { label: 'Email Address', value: val('email', 'ramon.bautista@example.com') },
          ],
        },
        {
          title: '2. REQUIRED DOCUMENTS — PLATE NUMBER CHANGE',
          tone: 'emerald',
          fields: [
            { label: 'LTO Plate Authorization (Required)', value: 'Uploaded & Verified (LTO_New_Plate_Issuance_Receipt.pdf)' },
            { label: 'Affidavit of Loss / Surrender (Required)', value: 'Uploaded & Verified (Notarized_Affidavit_Plate_Replacement.pdf)' },
            { label: 'Vehicle Photo with New Plate (Required)', value: 'Uploaded & Verified (Front_Rear_NewPlate_Photo.jpg)' },
            { label: 'Route / Coop Endorsement (Required)', value: 'Uploaded & Verified (Commonwealth_TODA_Plate_Endorsement.pdf)' },
          ],
        },
      ];

    case 'amend_ownership_transfer':
      return [
        {
          title: '1. FRANCHISE & AMENDMENT DETAILS',
          tone: 'blue',
          fields: [
            { label: 'Amendment Type', value: 'Transfer of Ownership', highlight: true },
            { label: 'Franchise No.', value: val('franchiseNo', 'MTOP-2023-0745'), highlight: true },
            { label: 'Owner Name', value: val('ownerName', 'Ernesto V. Navarro') },
            { label: 'Contact No.', value: val('contactNo', '+63 917 509 4412') },
            { label: 'Email Address', value: val('email', 'ernesto.navarro@example.com') },
          ],
        },
        {
          title: '2. REQUIRED DOCUMENTS — TRANSFER OF OWNERSHIP',
          tone: 'emerald',
          fields: [
            { label: 'Notarized Deed of Absolute Sale (Required)', value: 'Uploaded & Verified (Deed_of_Absolute_Sale_Franchise.pdf)' },
            { label: 'Valid Government IDs — Buyer & Seller (Required)', value: 'Uploaded & Verified (Buyer_Seller_IDs_3Signatures.pdf)' },
            { label: 'LTO OR / CR Transfer Clearance (Required)', value: 'Uploaded & Verified (LTO_Transfer_Confirmation_ORCR.pdf)' },
            { label: 'Board Resolution of Transfer (Required)', value: 'Uploaded & Verified (Cubao_TODA_Board_Resolution_Transfer.pdf)' },
          ],
        },
      ];

    case 'special_trip_clearance':
    default:
      return [
        {
          title: '1. OPERATOR & UNIT INFORMATION',
          tone: 'blue',
          fields: [
            { label: 'Operator Name', value: val('operatorName', 'Eduardo L. Soriano'), highlight: true },
            { label: 'MTOP No.', value: val('mtopNo', 'MTOP-2026-0184'), highlight: true },
            { label: 'Unit Plate & TODA', value: val('unitPlateToda', 'QC-78321 · Batasan Hills TODA (BHTODA)') },
          ],
        },
        {
          title: '2. SPECIAL TRIP CONFIGURATION & ITINERARY',
          tone: 'cyan',
          fields: [
            { label: 'Trip Purpose', value: val('tripPurpose', 'Barangay Fiesta / Festival Shuttle'), highlight: true },
            { label: 'Point of Origin', value: val('pointOfOrigin', 'Batasan Hills Terminal, Quezon City') },
            { label: 'Selected Route', value: val('selectedRoute', 'Batasan Hills ↔ Quezon Memorial Circle / QC City Hall') },
            { label: 'Duration & Regulatory Fee', value: val('durationTier', '3 Days (₱350.00 Standard Pass Fee)'), highlight: true },
            { label: 'Start Date', value: val('startDate', '2026-12-12') },
            { label: 'End Date', value: val('endDate', '2026-12-14') },
          ],
        },
        {
          title: '3. MANDATORY DOCUMENTS (UPLOADED)',
          tone: 'emerald',
          fields: [
            { label: 'Special Trip Request Letter / Barangay Indorsement (Required)', value: 'Uploaded & Verified (Brgy_Batasan_Indorsement_Letter.pdf)' },
            { label: "Driver's Professional License (Required)", value: 'Uploaded & Verified (Drivers_License_Soriano.jpg)' },
            { label: 'Vehicle Official Receipt & Certificate of Registration (OR/CR) (Required)', value: 'Uploaded & Verified (LTO_ORCR_QC78321.pdf)' },
            { label: 'Vehicle Unit Photo with Visible Plate & Body Number (Required)', value: 'Uploaded & Verified (Tricycle_Unit_Plate_BodyNo.jpg)' },
          ],
        },
      ];
  }
};
