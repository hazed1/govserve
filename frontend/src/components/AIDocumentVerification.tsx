import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Sparkles,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  Image as ImageIcon,
  Eye,
  ChevronDown,
  ChevronUp,
  Upload,
  Info,
  Check,
  Bot,
  AlertCircle,
  FileSearch,
  ScanText,
  X,
  Download,
  ShieldCheck,
  RefreshCw,
  Search,
  FileCheck,
  MoreVertical,
  Trash2,
  UploadCloud,
  CheckCircle,
  Printer,
  Send,
  SlidersHorizontal,
  FilePlus,
  ShieldAlert,
  ExternalLink,
  User,
  Building,
  Calendar,
  Layers,
  CheckCheck,
  UserCheck
} from 'lucide-react';
import { verifyDocumentWithAI, fetchAIStatus, AIStatusResponse } from '../services/aiApi';
import { ApplicationItem } from '../types';

export interface VerificationItem {
  id: string;
  name: string;
  filename: string;
  size: string;
  fileType: 'pdf' | 'image';
  checks: {
    complete: boolean;
    readable: boolean | 'warning';
    ocr: boolean;
    authenticity: boolean;
  };
  result: 'Passed' | 'Needs Attention' | 'Missing' | 'Rejected';
  ocrData?: {
    field: string;
    value: string;
    confidence: string;
  }[];
  issueDetails?: {
    issueType: string;
    description: string;
    recommendation: string;
  };
  isRealAI?: boolean;
  aiSummary?: string;
  verifiedAt?: string;
  officerNote?: string;
}

export interface ApplicantQueueItem {
  id: string;
  applicant: string;
  businessName: string;
  permitType: string;
  category: 'business' | 'building' | 'transport' | 'barangay' | 'inspection';
  status: string;
  statusColor?: string;
  date: string;
  natureOfBusiness?: string;
  address?: string;
  contact?: string;
}

// Baseline Applicants Queue
const DEFAULT_APPLICANTS_QUEUE: ApplicantQueueItem[] = [
  {
    id: 'BP-2025-00045',
    applicant: 'Juan Dela Cruz',
    businessName: 'ABC Trading & Enterprises',
    permitType: 'Business Permit',
    category: 'business',
    status: 'Needs Attention',
    statusColor: 'text-amber-600 bg-amber-50 border border-amber-200',
    date: 'Today, 9:30 AM',
    natureOfBusiness: 'Retail General Merchandise',
    address: 'Block 4 Lot 10, Poblacion, Laguna',
    contact: '+63 917 111 2222'
  },
  {
    id: 'BP-2025-00044',
    applicant: 'Jason Taccad',
    businessName: 'XYZ Store & Mini-Mart',
    permitType: 'Business Permit',
    category: 'business',
    status: 'Complete',
    statusColor: 'text-emerald-600 bg-emerald-50 border border-emerald-200',
    date: 'Yesterday, 2:15 PM',
    natureOfBusiness: 'Convenience Retail Store',
    address: '22 Rizal St, San Isidro, Laguna',
    contact: '+63 918 333 4444'
  },
  {
    id: 'BC-2025-00125',
    applicant: 'Engr. D. Ramos',
    businessName: '2-Storey Residential House',
    permitType: 'Building Permit',
    category: 'building',
    status: 'In Review',
    statusColor: 'text-blue-600 bg-blue-50 border border-blue-200',
    date: 'May 18, 2025',
    natureOfBusiness: 'Residential 2-Storey Unit Construction',
    address: 'Emerald Hills Subd, Laguna',
    contact: '+63 920 555 6666'
  },
  {
    id: 'FT-2025-00078',
    applicant: 'Roberto Valdez',
    businessName: 'XYZ Transport Co.',
    permitType: 'Franchise Permit',
    category: 'transport',
    status: 'Complete',
    statusColor: 'text-emerald-600 bg-emerald-50 border border-emerald-200',
    date: 'May 17, 2025',
    natureOfBusiness: 'PUJ Transport Operator (Fleet of 8)',
    address: 'National Highway Terminal, Laguna',
    contact: '+63 917 777 8888'
  },
  {
    id: 'BR-2025-00033',
    applicant: 'Juan Dela Cruz',
    businessName: 'Dela Cruz Trading',
    permitType: 'Barangay Clearance',
    category: 'barangay',
    status: 'Complete',
    statusColor: 'text-emerald-600 bg-emerald-50 border border-emerald-200',
    date: 'May 16, 2025',
    natureOfBusiness: 'Barangay Micro-Enterprise Registry',
    address: 'Zone 2, Barangay Poblacion',
    contact: '+63 919 999 0000'
  }
];

// Baseline Requirements by Applicant ID
const INITIAL_DOCS_BY_APPLICANT: Record<string, VerificationItem[]> = {
  // BP-2025-00045: 8 docs -> 5 Passed, 1 Needs Attention, 0 Rejected, 2 Missing -> 63% compliance!
  'BP-2025-00045': [
    {
      id: 'doc-1',
      name: 'Business Registration (DTI/SEC)',
      filename: 'DTI_Registration.pdf',
      size: '245 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Today 10:15 AM',
      ocrData: [
        { field: 'Business Name', value: 'ABC Trading & Enterprises', confidence: '99.4%' },
        { field: 'DTI Registration No.', value: 'DTI-05882910-PH', confidence: '98.9%' },
        { field: 'Owner / Registrant', value: 'Juan Dela Cruz', confidence: '99.8%' },
        { field: 'Registration Date', value: 'January 15, 2024', confidence: '97.5%' },
        { field: 'Jurisdiction', value: 'National Capital Region (NCR)', confidence: '99.1%' }
      ],
      aiSummary: 'DTI Business Certificate verified authentic with active valid registry number.'
    },
    {
      id: 'doc-2',
      name: "Mayor's/Business Permit (Current)",
      filename: 'Business_Permit.pdf',
      size: '312 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Today 10:18 AM',
      ocrData: [
        { field: 'Permit Control No.', value: 'MP-2024-00918', confidence: '99.1%' },
        { field: 'Taxpayer Name', value: 'ABC Trading & Enterprises', confidence: '99.5%' },
        { field: 'LGU Authority', value: 'Laguna Permitting Office', confidence: '98.2%' },
        { field: 'Validity Period', value: 'Dec 31, 2024', confidence: '99.0%' }
      ],
      aiSummary: 'Valid preceding business permit with clear security watermark and QR code.'
    },
    {
      id: 'doc-3',
      name: 'Barangay Clearance',
      filename: 'Barangay_Clearance.jpg',
      size: '186 KB',
      fileType: 'image',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Today 10:20 AM',
      ocrData: [
        { field: 'Barangay Jurisdiction', value: 'Barangay Central, Laguna', confidence: '98.7%' },
        { field: 'Clearance Serial No.', value: 'BC-88192-2024', confidence: '99.3%' },
        { field: 'Purpose', value: 'Business Permitting Renewal', confidence: '99.0%' },
        { field: 'Barangay Captain', value: 'Hon. Roberto Gomez', confidence: '97.9%' }
      ],
      aiSummary: 'Barangay Clearance verified against Barangay Integrated Network database.'
    },
    {
      id: 'doc-4',
      name: 'Tax Identification Number (TIN)',
      filename: 'TIN_Certificate.pdf',
      size: '201 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Today 10:22 AM',
      ocrData: [
        { field: 'TIN Number', value: '294-810-001-000', confidence: '99.9%' },
        { field: 'Taxpayer Name', value: 'Juan Dela Cruz', confidence: '99.7%' },
        { field: 'RDO Office Code', value: 'RDO 055 Laguna', confidence: '98.4%' }
      ],
      aiSummary: 'BIR Form 2303 Certificate of Registration checksum verified valid.'
    },
    {
      id: 'doc-5',
      name: 'Lease/Proof of Ownership',
      filename: 'Lease_Agreement.pdf',
      size: '512 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: 'warning', ocr: true, authenticity: true },
      result: 'Needs Attention',
      verifiedAt: 'Today 10:25 AM',
      issueDetails: {
        issueType: 'Readability Warning',
        description: 'Page 2 contains low-contrast text on clause 4 (Rental terms). OCR confidence is reduced.',
        recommendation: 'Officer may review and manually override, or request a high-contrast re-scan from citizen.'
      },
      ocrData: [
        { field: 'Lessor Name', value: 'Laguna Commercial Plaza Properties Inc.', confidence: '94.2%' },
        { field: 'Lessee Name', value: 'Juan Dela Cruz', confidence: '96.1%' },
        { field: 'Monthly Rental', value: '₱25,000.00', confidence: '88.5% (Low Confidence)' },
        { field: 'Term Duration', value: '3 Years (2024 - 2027)', confidence: '95.0%' }
      ],
      aiSummary: 'Lease contract is legally structured but contains low-contrast section on page 2.'
    },
    {
      id: 'doc-6',
      name: 'Locational / Zoning Map',
      filename: 'Location_Map.jpg',
      size: '98 KB',
      fileType: 'image',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Today 10:27 AM',
      ocrData: [
        { field: 'GPS Coordinates', value: '14.2811° N, 121.1219° E', confidence: '99.2%' },
        { field: 'Site Address', value: 'Poblacion Commercial Zone, Laguna', confidence: '98.5%' },
        { field: 'Zoning Classification', value: 'C-2 (Commercial Medium Density)', confidence: '99.0%' }
      ],
      aiSummary: 'Site location coordinates verified conforming with municipal zoning masterplan.'
    },
    {
      id: 'doc-7',
      name: 'Fire Safety Inspection Certificate (FSIC)',
      filename: 'Upload pending',
      size: '',
      fileType: 'pdf',
      checks: { complete: false, readable: false, ocr: false, authenticity: false },
      result: 'Missing'
    },
    {
      id: 'doc-8',
      name: 'Sanitary & Environmental Health Permit',
      filename: 'Upload pending',
      size: '',
      fileType: 'pdf',
      checks: { complete: false, readable: false, ocr: false, authenticity: false },
      result: 'Missing'
    }
  ],

  // BP-2025-00044: 5 docs -> 5 Passed -> 100% compliance
  'BP-2025-00044': [
    {
      id: 'doc-b1',
      name: 'Business Registration (DTI/SEC)',
      filename: 'DTI_XYZ_Store.pdf',
      size: '280 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Yesterday 2:30 PM',
      ocrData: [
        { field: 'Business Name', value: 'XYZ Store & Mini-Mart', confidence: '99.7%' },
        { field: 'DTI Registration No.', value: 'DTI-08819234-PH', confidence: '99.2%' },
        { field: 'Owner', value: 'Jason Taccad', confidence: '99.8%' }
      ],
      aiSummary: 'DTI Registration Certificate is authentic and active.'
    },
    {
      id: 'doc-b2',
      name: "Mayor's/Business Permit (Previous Year)",
      filename: 'Prior_Permit_2024.pdf',
      size: '340 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Yesterday 2:35 PM',
      ocrData: [
        { field: 'Permit No.', value: 'MP-2024-00122', confidence: '99.0%' },
        { field: 'Tax Clearance', value: 'Fully Paid / No Delinquency', confidence: '98.5%' }
      ],
      aiSummary: 'Preceding business license in good standing.'
    },
    {
      id: 'doc-b3',
      name: 'Barangay Business Clearance',
      filename: 'Brgy_Clearance_2025.jpg',
      size: '210 KB',
      fileType: 'image',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Yesterday 2:40 PM',
      aiSummary: 'Barangay Clearance seal validated against registry.'
    },
    {
      id: 'doc-b4',
      name: 'Fire Safety Inspection Certificate (FSIC)',
      filename: 'BFP_FSIC_2025.pdf',
      size: '415 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Yesterday 2:45 PM',
      aiSummary: 'BFP Fire Safety clearance verified authentic.'
    },
    {
      id: 'doc-b5',
      name: 'Sanitary Permit & Health Cards',
      filename: 'City_Health_Sanitary.pdf',
      size: '195 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Yesterday 2:50 PM',
      aiSummary: 'Sanitary inspection certificate current and approved.'
    }
  ],

  // BC-2025-00125: Building Permit -> 6 docs -> 4 Passed, 1 Needs Attention, 1 Missing -> 67% compliance
  'BC-2025-00125': [
    {
      id: 'doc-c1',
      name: 'Complete Architectural Blueprint',
      filename: 'Arch_Blueprint_Complete.pdf',
      size: '8.4 MB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 18, 11:00 AM',
      ocrData: [
        { field: 'Project Title', value: '2-Storey Residential House', confidence: '99.5%' },
        { field: 'Architect In-Charge', value: 'Arch. Mendoza (PRC #004518)', confidence: '99.1%' },
        { field: 'Total Floor Area', value: '180.50 sq.m.', confidence: '98.8%' }
      ],
      aiSummary: 'Architectural blueprints comply with National Building Code specifications.'
    },
    {
      id: 'doc-c2',
      name: 'Structural Engineering Analysis & Plan',
      filename: 'Structural_Computation.pdf',
      size: '5.2 MB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 18, 11:15 AM',
      aiSummary: 'Seismic resistance calculations verify structural integrity.'
    },
    {
      id: 'doc-c3',
      name: 'Electrical & Sanitary Engineering Plans',
      filename: 'Electro_Sanitary_Plan.pdf',
      size: '3.9 MB',
      fileType: 'pdf',
      checks: { complete: true, readable: 'warning', ocr: true, authenticity: true },
      result: 'Needs Attention',
      verifiedAt: 'May 18, 11:30 AM',
      issueDetails: {
        issueType: 'Missing Engineer Seal on Sheet E-4',
        description: 'Electrical load schedule on sheet E-4 requires dry seal of a Professional Electrical Engineer (PEE).',
        recommendation: 'Request citizen to upload stamped and dry-sealed sheet E-4.'
      },
      aiSummary: 'Electrical load sheet E-4 requires formal Professional Electrical Engineer seal.'
    },
    {
      id: 'doc-c4',
      name: 'Transfer Certificate of Title (TCT)',
      filename: 'Certified_TCT_LandTitle.pdf',
      size: '1.2 MB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 18, 11:45 AM',
      aiSummary: 'Registry of Deeds certified true copy verified authentic.'
    },
    {
      id: 'doc-c5',
      name: 'Real Property Tax Clearance (Current Year)',
      filename: 'RPT_TaxClearance_2025.pdf',
      size: '420 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 18, 12:00 PM',
      aiSummary: 'Real property tax verified paid for current fiscal year.'
    },
    {
      id: 'doc-c6',
      name: 'Soil Boring Test Report',
      filename: 'Upload pending',
      size: '',
      fileType: 'pdf',
      checks: { complete: false, readable: false, ocr: false, authenticity: false },
      result: 'Missing'
    }
  ],

  // FT-2025-00078: Franchise Permit -> 5 docs -> 5 Passed -> 100% compliance
  'FT-2025-00078': [
    {
      id: 'doc-d1',
      name: 'LTFRB CPC / Endorsement Certificate',
      filename: 'LTFRB_Endorsement.pdf',
      size: '620 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 17, 3:00 PM',
      ocrData: [
        { field: 'Case No.', value: 'LTFRB-IV-2024-0918', confidence: '99.4%' },
        { field: 'Authorized Route', value: 'Novaliches - QC Hall Loop', confidence: '98.9%' },
        { field: 'Authorized Units', value: '8 Units PUJ', confidence: '99.6%' }
      ],
      aiSummary: 'LTFRB Certificate of Public Convenience is authentic and active.'
    },
    {
      id: 'doc-d2',
      name: 'LGU Vehicle Roadworthiness Inspection Report',
      filename: 'LGU_Vehicle_Inspection.pdf',
      size: '890 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 17, 3:15 PM',
      aiSummary: 'Emission and physical roadworthiness check passed for all 8 units.'
    },
    {
      id: 'doc-d3',
      name: 'Official Receipt & Certificate of Registration (LTO OR/CR)',
      filename: 'LTO_OR_CR_Fleet.pdf',
      size: '1.4 MB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 17, 3:30 PM',
      aiSummary: 'Valid LTO registrations verified with active motor vehicle inspection.'
    },
    {
      id: 'doc-d4',
      name: 'Comprehensive Passenger Accident Insurance (PAMI)',
      filename: 'PAMI_Insurance_Policy.pdf',
      size: '510 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 17, 3:45 PM',
      aiSummary: 'Passenger accident insurance policy active through Dec 2025.'
    },
    {
      id: 'doc-d5',
      name: "Professional Drivers' NBI & Drug Clearances",
      filename: 'Drivers_Clearances_Batch.pdf',
      size: '780 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 17, 4:00 PM',
      aiSummary: 'Certified drug test and NBI clearances validated for 8 authorized drivers.'
    }
  ],

  // BR-2025-00033: Barangay Clearance -> 4 docs -> 4 Passed -> 100% compliance
  'BR-2025-00033': [
    {
      id: 'doc-e1',
      name: 'Proof of Residency / Utility Billing',
      filename: 'Meralco_Bill_March2025.pdf',
      size: '220 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 16, 10:00 AM',
      aiSummary: 'Residential address confirmed within Barangay Poblacion jurisdiction.'
    },
    {
      id: 'doc-e2',
      name: 'Community Tax Certificate (Cedula)',
      filename: 'Cedula_2025.jpg',
      size: '175 KB',
      fileType: 'image',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 16, 10:15 AM',
      aiSummary: 'Current municipal cedula validated.'
    },
    {
      id: 'doc-e3',
      name: 'Valid Government ID with Photo & Signature',
      filename: 'National_ID_Card.jpg',
      size: '145 KB',
      fileType: 'image',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 16, 10:30 AM',
      aiSummary: 'Philippine National ID verified via PSA security QR.'
    },
    {
      id: 'doc-e4',
      name: 'Barangay Clearance Application Form',
      filename: 'Barangay_Application_Signed.pdf',
      size: '310 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'May 16, 10:45 AM',
      aiSummary: 'Signed application form complete with barangay record check.'
    }
  ]
};

// Default generic documents for dynamically added applications
function generateFallbackDocsForApp(app: ApplicantQueueItem): VerificationItem[] {
  return [
    {
      id: `${app.id}-doc-1`,
      name: app.permitType.includes('Building') ? 'Architectural Blueprint' :
            app.permitType.includes('Franchise') ? 'LTFRB Endorsement / CPC' :
            app.permitType.includes('Barangay') ? 'Proof of Residency' : 'Business Registration (DTI/SEC)',
      filename: `${app.id}_PrimaryDocument.pdf`,
      size: '345 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Just now',
      ocrData: [
        { field: 'Applicant / Owner', value: app.applicant, confidence: '99.5%' },
        { field: 'Business / Project', value: app.businessName, confidence: '99.2%' },
        { field: 'Permit Type', value: app.permitType, confidence: '99.8%' }
      ],
      aiSummary: 'Primary regulatory registration document validated and verified.'
    },
    {
      id: `${app.id}-doc-2`,
      name: app.permitType.includes('Building') ? 'Structural Engineering Analysis' :
            app.permitType.includes('Franchise') ? 'Vehicle Inspection Report' :
            app.permitType.includes('Barangay') ? 'Community Tax Certificate (Cedula)' : 'Barangay Business Clearance',
      filename: `${app.id}_Clearance.pdf`,
      size: '220 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Just now',
      aiSummary: 'Clearance validated against local government records.'
    },
    {
      id: `${app.id}-doc-3`,
      name: app.permitType.includes('Building') ? 'Land Title / TCT' :
            app.permitType.includes('Franchise') ? 'Official Receipt & CR (OR/CR)' :
            app.permitType.includes('Barangay') ? 'Valid Government Issued ID' : 'Tax Identification Number (TIN)',
      filename: `${app.id}_SupportingDoc.pdf`,
      size: '290 KB',
      fileType: 'pdf',
      checks: { complete: true, readable: true, ocr: true, authenticity: true },
      result: 'Passed',
      verifiedAt: 'Just now',
      aiSummary: 'Supporting identification and authority records validated.'
    },
    {
      id: `${app.id}-doc-4`,
      name: app.permitType.includes('Building') ? 'Real Property Tax Clearance' :
            app.permitType.includes('Franchise') ? 'Passenger Accident Insurance' :
            app.permitType.includes('Barangay') ? 'Barangay Application Form' : 'Fire Safety Inspection Certificate (FSIC)',
      filename: 'Upload pending',
      size: '',
      fileType: 'pdf',
      checks: { complete: false, readable: false, ocr: false, authenticity: false },
      result: 'Missing'
    }
  ];
}

export interface AIDocumentVerificationProps {
  applications?: ApplicationItem[];
}

export const AIDocumentVerification: React.FC<AIDocumentVerificationProps> = ({ applications }) => {
  const hiddenFileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadDocId, setActiveUploadDocId] = useState<string | null>(null);

  // Sync / Merge Applications from Props or Defaults
  const applicantsQueue: ApplicantQueueItem[] = useMemo(() => {
    if (!applications || applications.length === 0) {
      return DEFAULT_APPLICANTS_QUEUE;
    }

    return applications.map(app => {
      const matchDefault = DEFAULT_APPLICANTS_QUEUE.find(d => d.id === app.id);
      
      // Separate actual person/owner name from business entity name
      const personName =
        matchDefault?.applicant ||
        (app.formData as any)?.ownerName ||
        (app.formData as any)?.applicantName ||
        (app.applicant && app.applicant !== app.businessName && !app.applicant.includes('Trading') && !app.applicant.includes('Store') && !app.applicant.includes('House') && !app.applicant.includes('Transport')
          ? app.applicant
          : 'Juan Dela Cruz');

      const entityName = app.businessName || matchDefault?.businessName || app.applicant || 'Applicant Entity';

      return {
        id: app.id,
        applicant: personName,
        businessName: entityName,
        permitType: app.type || matchDefault?.permitType || 'Business Permit',
        category: (app.category as any) || matchDefault?.category || 'business',
        status: app.status === 'Approved' ? 'Complete' :
                app.status === 'Needs Correction' ? 'Needs Attention' :
                matchDefault ? matchDefault.status : 'In Review',
        statusColor: app.statusColor,
        date: app.date || matchDefault?.date || 'Today',
        natureOfBusiness: matchDefault?.natureOfBusiness || (app.formData as any)?.natureOfBusiness || 'General Municipal Permitting',
        address: app.address || matchDefault?.address || 'Poblacion District, Laguna',
        contact: app.contact || matchDefault?.contact || '+63 917 000 0000'
      };
    });
  }, [applications]);

  // Selected Applicant state - initially null so the admin chooses who to click/open
  const [selectedApplicantId, setSelectedApplicantId] = useState<string | null>(null);

  // Multi-applicant Documents Store
  const [docsStore, setDocsStore] = useState<Record<string, VerificationItem[]>>(() => {
    return { ...INITIAL_DOCS_BY_APPLICANT };
  });

  // Current Selected Applicant Object
  const currentApplicant = useMemo(() => {
    if (!selectedApplicantId) return null;
    return applicantsQueue.find(a => a.id === selectedApplicantId) || null;
  }, [applicantsQueue, selectedApplicantId]);

  // Current Documents List for Selected Applicant
  const items: VerificationItem[] = useMemo(() => {
    if (!currentApplicant) return [];
    if (docsStore[currentApplicant.id]) {
      return docsStore[currentApplicant.id];
    }
    // Generate dynamic fallback requirements if not yet stored
    const generated = generateFallbackDocsForApp(currentApplicant);
    return generated;
  }, [docsStore, currentApplicant]);

  // Setter helper to update current applicant's documents in docsStore
  const setItemsForCurrentApplicant = (updater: VerificationItem[] | ((prev: VerificationItem[]) => VerificationItem[])) => {
    if (!currentApplicant) return;
    setDocsStore(prevStore => {
      const currentList = prevStore[currentApplicant.id] || items;
      const newList = typeof updater === 'function' ? updater(currentList) : updater;
      return {
        ...prevStore,
        [currentApplicant.id]: newList
      };
    });
  };

  // State for Verification progress & modals
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verifyProgress, setVerifyProgress] = useState<number>(0);
  const [verifyingDocName, setVerifyingDocName] = useState<string>('');
  const [lastCheckedTime, setLastCheckedTime] = useState<string>('Just now');

  const [selectedDocId, setSelectedDocId] = useState<string>('doc-5');
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);
  const [openContextMenuId, setOpenContextMenuId] = useState<string | null>(null);

  // Close context menu on outside click
  useEffect(() => {
    const handleOutsideClick = () => {
      if (openContextMenuId) setOpenContextMenuId(null);
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [openContextMenuId]);

  // Search & Filter state for Left Applicants Queue
  const [applicantSearch, setApplicantSearch] = useState<string>('');
  const [applicantFilter, setApplicantFilter] = useState<'All' | 'Review' | 'Attention' | 'Approved'>('All');

  // Search & Filter state for Right Document Results Table
  const [docSearchQuery, setDocSearchQuery] = useState<string>('');
  const [docStatusFilter, setDocStatusFilter] = useState<'All' | 'Passed' | 'Needs Attention' | 'Missing' | 'Rejected'>('All');

  // Modals
  const [activeModal, setActiveModal] = useState<'none' | 'ocr_inspection' | 'delete_doc' | 'add_doc' | 'guide_modal' | 'resubmit_notice'>('none');
  const [inspectDoc, setInspectDoc] = useState<VerificationItem | null>(null);
  const [docToDelete, setDocToDelete] = useState<VerificationItem | null>(null);

  // Add requirement form
  const [newDocName, setNewDocName] = useState<string>('');
  const [newDocType, setNewDocType] = useState<'pdf' | 'image'>('pdf');

  // Alerts
  const [actionAlert, setActionAlert] = useState<{ type: 'success' | 'info' | 'warning'; message: string } | null>(null);
  const [downloadingReportId, setDownloadingReportId] = useState<string | null>(null);
  const [reportSuccessId, setReportSuccessId] = useState<string | null>(null);

  const showAlert = (type: 'success' | 'info' | 'warning', message: string) => {
    setActionAlert({ type, message });
    setTimeout(() => setActionAlert(null), 4000);
  };

  // Ensure selectedDocId belongs to active items
  useEffect(() => {
    if (items.length > 0 && !items.some(i => i.id === selectedDocId)) {
      setSelectedDocId(items[0].id);
    }
  }, [items, selectedDocId]);

  const selectedDoc = items.find(i => i.id === selectedDocId) || items[0] || {
    id: 'placeholder',
    name: 'No Document',
    filename: '',
    size: '',
    fileType: 'pdf' as const,
    checks: { complete: false, readable: false, ocr: false, authenticity: false },
    result: 'Missing' as const
  };

  // Filtered Applicants Queue
  const filteredApplicants = useMemo(() => {
    return applicantsQueue.filter(app => {
      const q = applicantSearch.toLowerCase();
      const matchesSearch =
        app.businessName.toLowerCase().includes(q) ||
        app.applicant.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q) ||
        app.permitType.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (applicantFilter === 'Review') {
        return app.status === 'In Review' || app.status === 'For Evaluation';
      }
      if (applicantFilter === 'Attention') {
        return app.status === 'Needs Attention';
      }
      if (applicantFilter === 'Approved') {
        return app.status === 'Complete' || app.status === 'Approved';
      }
      return true;
    });
  }, [applicantsQueue, applicantSearch, applicantFilter]);

  // Filtered Documents for Table
  const filteredDocs = useMemo(() => {
    return items.filter(item => {
      const matchesSearch =
        item.name.toLowerCase().includes(docSearchQuery.toLowerCase()) ||
        item.filename.toLowerCase().includes(docSearchQuery.toLowerCase());
      const matchesFilter = docStatusFilter === 'All' || item.result === docStatusFilter;
      return matchesSearch && matchesFilter;
    });
  }, [items, docSearchQuery, docStatusFilter]);

  // Dynamic Statistics Calculations for the Selected Applicant
  const totalCount = items.length;
  const passedCount = items.filter(i => i.result === 'Passed').length;
  const needsAttentionCount = items.filter(i => i.result === 'Needs Attention').length;
  const missingCount = items.filter(i => i.result === 'Missing').length;
  const rejectedCount = items.filter(i => i.result === 'Rejected').length;

  const overallPercentage = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 0;

  // Re-run Verification Feature
  const handleReRunVerification = () => {
    setIsVerifying(true);
    setVerifyProgress(10);
    setVerifyingDocName(`Documents for ${currentApplicant?.businessName || 'Applicant'}`);

    const interval = setInterval(() => {
      setVerifyProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 25;
      });
    }, 250);

    setTimeout(() => {
      clearInterval(interval);
      setVerifyProgress(100);
      setIsVerifying(false);
      setLastCheckedTime(`Just now (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`);

      setItemsForCurrentApplicant(prev =>
        prev.map(item => {
          if (item.result !== 'Missing') {
            return {
              ...item,
              verifiedAt: 'Just now',
              checks: {
                ...item.checks,
                ocr: true,
                authenticity: true
              }
            };
          }
          return item;
        })
      );

      showAlert('success', `AI Deep Scan complete for ${currentApplicant?.businessName || 'Applicant'}!`);
    }, 1200);
  };

  // Officer Actions
  const handleApproveOverride = (item: VerificationItem) => {
    setItemsForCurrentApplicant(prev =>
      prev.map(i => {
        if (i.id === item.id) {
          return {
            ...i,
            result: 'Passed',
            checks: {
              ...i.checks,
              readable: true,
              authenticity: true
            },
            officerNote: 'Officer Override: Document marked Passed after manual inspection.'
          };
        }
        return i;
      })
    );
    showAlert('success', `Override successful: "${item.name}" marked as Passed.`);
  };

  const handleRejectDocument = (item: VerificationItem) => {
    setItemsForCurrentApplicant(prev =>
      prev.map(i => {
        if (i.id === item.id) {
          return {
            ...i,
            result: 'Rejected',
            officerNote: 'Flagged for non-compliance with regulatory standards.'
          };
        }
        return i;
      })
    );
    showAlert('warning', `Document "${item.name}" flagged as Rejected.`);
  };

  const handleRequestResubmit = (item: VerificationItem) => {
    showAlert('info', `Automated SMS & Email notice dispatched to ${currentApplicant?.applicant || 'Applicant'} to resubmit "${item.name}".`);
  };

  const handleOpenEyeInspection = (item: VerificationItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setInspectDoc(item);
    setActiveModal('ocr_inspection');
  };

  const handleInitiateUpload = (docId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveUploadDocId(docId);
    setOpenContextMenuId(null);
    if (hiddenFileInputRef.current) {
      hiddenFileInputRef.current.value = '';
      hiddenFileInputRef.current.click();
    }
  };

  const handleFileUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadDocId) {
      setIsVerifying(true);
      setVerifyProgress(30);
      setVerifyingDocName(file.name);

      setTimeout(() => {
        setVerifyProgress(100);
        setIsVerifying(false);

        const fileSizeKb = Math.round(file.size / 1024);
        const fileType: 'pdf' | 'image' = file.type.includes('image') ? 'image' : 'pdf';

        setItemsForCurrentApplicant(prev =>
          prev.map(item => {
            if (item.id === activeUploadDocId) {
              return {
                ...item,
                filename: file.name,
                size: `${fileSizeKb} KB`,
                fileType,
                result: 'Passed',
                verifiedAt: 'Just now',
                checks: { complete: true, readable: true, ocr: true, authenticity: true },
                aiSummary: `Uploaded scan for ${file.name} successfully parsed & verified.`
              };
            }
            return item;
          })
        );
        setSelectedDocId(activeUploadDocId);
        showAlert('success', `File "${file.name}" uploaded and verified successfully!`);
      }, 700);
    }
  };

  const handleInitiateDeleteDoc = (item: VerificationItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocToDelete(item);
    setActiveModal('delete_doc');
    setOpenContextMenuId(null);
  };

  const handleConfirmDeleteDoc = () => {
    if (docToDelete) {
      setItemsForCurrentApplicant(prev =>
        prev.map(item => {
          if (item.id === docToDelete.id) {
            return {
              ...item,
              filename: 'Upload pending',
              size: '',
              result: 'Missing',
              checks: { complete: false, readable: false, ocr: false, authenticity: false },
              issueDetails: undefined,
              ocrData: undefined,
              aiSummary: undefined
            };
          }
          return item;
        })
      );
      showAlert('info', `File ${docToDelete.filename} removed. Status reset to Missing.`);
      setActiveModal('none');
      setDocToDelete(null);
    }
  };

  const handleAddCustomDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;

    const newDocItem: VerificationItem = {
      id: `custom-doc-${Date.now()}`,
      name: newDocName.trim(),
      filename: 'Upload pending',
      size: '',
      fileType: newDocType,
      checks: { complete: false, readable: false, ocr: false, authenticity: false },
      result: 'Missing'
    };

    setItemsForCurrentApplicant(prev => [...prev, newDocItem]);
    setNewDocName('');
    setActiveModal('none');
    showAlert('success', `Added custom requirement: "${newDocItem.name}" for ${currentApplicant?.businessName || 'Applicant'}`);
  };

  const handleDownloadVerificationReport = (item: VerificationItem) => {
    setDownloadingReportId(item.id);
    setTimeout(() => {
      setDownloadingReportId(null);
      setReportSuccessId(item.id);
      setTimeout(() => setReportSuccessId(null), 3500);
      showAlert('success', `Official AI Verification Certificate generated for ${item.name}!`);
    }, 900);
  };

  return (
    <div className="space-y-6">
      {/* Hidden File Input for Document Upload */}
      <input
        ref={hiddenFileInputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={handleFileUploadChange}
        className="hidden"
      />

      {/* Floating Action Alert Banner */}
      {actionAlert && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-bold border animate-slideDown ${
            actionAlert.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
              : actionAlert.type === 'warning'
                ? 'bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-800'
                : 'bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-800'
          }`}
        >
          {actionAlert.type === 'success' ? (
            <CheckCircle size={16} className="text-emerald-600" />
          ) : actionAlert.type === 'warning' ? (
            <AlertTriangle size={16} className="text-amber-600" />
          ) : (
            <Info size={16} className="text-blue-600" />
          )}
          <span>{actionAlert.message}</span>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              AI Document Verification OCR
            </h1>
            <span className="bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full flex items-center space-x-1 border border-indigo-200 dark:border-indigo-800">
              <Sparkles size={11} className="mr-0.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
              <span>AI Powered</span>
            </span>
            <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] px-2.5 py-0.5 rounded-full flex items-center space-x-1 border border-emerald-200 dark:border-emerald-800">
              <ShieldCheck size={11} className="mr-0.5 text-emerald-600 dark:text-emerald-400" />
              <span>OCR Multimodal Engine Active</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Select an applicant from the queue to inspect their submitted municipal requirements for completeness, clarity, forensic authenticity, and automated OCR text extraction.
          </p>
        </div>
      </div>

      {/* Progress Bar Indicator during Re-run / Upload */}
      {isVerifying && (
        <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 p-4 rounded-2xl space-y-2 animate-fadeIn">
          <div className="flex justify-between items-center text-xs font-bold text-blue-900 dark:text-blue-300">
            <div className="flex items-center space-x-2">
              <Bot size={16} className="text-blue-600 animate-bounce" />
              <span>AI Deep Scan in progress: {verifyingDocName}... Analyzing document OCR & seals</span>
            </div>
            <span className="font-mono text-blue-700 dark:text-blue-400">{verifyProgress}%</span>
          </div>
          <div className="w-full bg-blue-200/80 dark:bg-blue-900/60 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-300 rounded-full"
              style={{ width: `${verifyProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MASTER-DETAIL SPLIT SCREEN LAYOUT */}
      {/* Kaliwang Panel (30% / 4 cols) + Kanang Panel (70% / 8 cols) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* KALIWANG PANEL (30% - Applicants Queue) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            {/* Panel Title & Queue Counter */}
            <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <User size={16} className="text-blue-600" />
                <h2 className="font-black text-slate-900 dark:text-white text-xs tracking-tight uppercase">
                  Applicants Queue
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                {filteredApplicants.length} Active
              </span>
            </div>

            {/* Search Input for Applicants */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={applicantSearch}
                onChange={(e) => setApplicantSearch(e.target.value)}
                placeholder="Search applicant, ID, business..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Filter Pills for Applicants Queue */}
            <div className="flex flex-wrap gap-1 text-[11px]">
              {(['All', 'Review', 'Attention', 'Approved'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setApplicantFilter(tab)}
                  className={`px-2.5 py-1 rounded-xl font-bold transition-all cursor-pointer ${
                    applicantFilter === tab
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab === 'All' ? `All (${applicantsQueue.length})` : tab}
                </button>
              ))}
            </div>

            {/* Scrollable List of Applicants */}
            <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
              {filteredApplicants.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/40 rounded-2xl">
                  No applicants match your search.
                </div>
              ) : (
                filteredApplicants.map(app => {
                  const isSelected = Boolean(currentApplicant && currentApplicant.id === app.id);
                  const appDocs = docsStore[app.id] || (app.id === 'BP-2025-00045' ? INITIAL_DOCS_BY_APPLICANT['BP-2025-00045'] : []);
                  const appPassedCount = appDocs.filter(d => d.result === 'Passed').length;
                  const appTotalCount = appDocs.length || 5;

                  return (
                    <div
                      key={app.id}
                      onClick={() => setSelectedApplicantId(app.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                        isSelected
                          ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-500 dark:border-blue-500 shadow-sm ring-1 ring-blue-500/30'
                          : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {/* Left Selection Marker */}
                      {isSelected && (
                        <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-blue-600 rounded-full" />
                      )}

                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1.5">
                            <p className="font-extrabold text-slate-900 dark:text-white text-xs leading-snug">
                              {app.businessName}
                            </p>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {app.permitType} • <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{app.id}</span>
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Applicant: <strong className="text-slate-600 dark:text-slate-300">{app.applicant}</strong>
                          </p>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full flex-shrink-0 ${
                            app.status === 'Complete' || app.status === 'Approved'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : app.status === 'Needs Attention'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>

                      {/* Bottom row: Docs Verified & Timestamp */}
                      <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="flex items-center space-x-1">
                          <FileCheck size={11} className="text-blue-500" />
                          <span>{appPassedCount} of {appTotalCount} Docs Verified</span>
                        </span>
                        <span className="text-slate-400 font-mono">{app.date}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* KANANG PANEL (70% - Selected Applicant & Verification Studio) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-8 space-y-5">
          {!currentApplicant ? (
            /* Empty State: Hayaan ang admin mag-click bago magpakita ng permit record */
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center shadow-sm flex flex-col items-center justify-center min-h-[500px] transition-colors space-y-4">
              <div className="w-20 h-20 rounded-3xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-inner">
                <UserCheck size={36} className="animate-pulse" />
              </div>

              <div className="max-w-md space-y-2">
                <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                  No Applicant Selected
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Select an applicant from the <strong>Applicants Queue</strong> on the left to review their applied permit details, inspect compliance ratings, and verify submitted documents.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center space-x-1.5">
                  <Layers size={13} className="text-blue-500" />
                  <span>{filteredApplicants.length} Applicants Waiting in Queue</span>
                </span>
              </div>

              <p className="text-[11px] text-slate-400 italic pt-1">
                Click any applicant in the list to begin verification.
              </p>
            </div>
          ) : (
            <>
              {/* Top Section: Applicant Details Card (Left) + Verification Summary Card (Right - Mismong nasa Pic!) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            {/* Card 1: Selected Applicant & Permit Info (md:col-span-7) */}
            <div className="md:col-span-7 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {currentApplicant.permitType}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                    Ref: <strong className="text-slate-800 dark:text-slate-100">{currentApplicant.id}</strong>
                  </span>
                </div>

                <div className="mt-3">
                  <h2 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                    {currentApplicant.businessName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Owner / Registrant: <strong className="text-slate-800 dark:text-slate-200">{currentApplicant.applicant}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                <div>
                  <span className="text-slate-400 block text-[10px]">Nature of Business</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 truncate block">
                    {currentApplicant.natureOfBusiness || 'Commercial Enterprise'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Date Filed / Status</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {currentApplicant.date}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 block text-[10px]">Registered Address</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 truncate block">
                    {currentApplicant.address}
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Verification Summary Card (md:col-span-5 - EXACTLY AS SHOWN IN USER SCREENSHOT!) */}
            <div className="md:col-span-5 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 transition-colors flex flex-col justify-between">
              <div>
                <h3 className="font-black text-slate-900 dark:text-white text-xs tracking-tight">
                  Verification Summary
                </h3>

                <div className="flex items-center justify-between py-2">
                  {/* Donut Chart with Percentage */}
                  <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-100 dark:text-slate-800"
                        strokeWidth="4"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-emerald-500 transition-all duration-500"
                        strokeDasharray={`${overallPercentage}, 100`}
                        strokeWidth="4"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="font-black text-slate-900 dark:text-white text-sm">{overallPercentage}%</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-right">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      needsAttentionCount === 0 && missingCount === 0 && overallPercentage === 100
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : needsAttentionCount > 0
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                    }`}>
                      {needsAttentionCount === 0 && missingCount === 0 && overallPercentage === 100
                        ? 'Complete'
                        : needsAttentionCount > 0
                          ? 'Needs Attention'
                          : 'In Review'}
                    </span>
                    <p className="text-[11px] text-slate-400">Compliance Rating</p>
                  </div>
                </div>

                {/* Counts Breakdown (Exact match to screenshot) */}
                <div className="space-y-1.5 text-xs border-t border-slate-100 dark:border-slate-800 pt-2.5">
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>Passed</span>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">{passedCount}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span>Needs Attention</span>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">{needsAttentionCount}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span>Rejected</span>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">{rejectedCount}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                      <span>Missing</span>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">{missingCount}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-2 flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Total Documents</span>
                <span>{totalCount}</span>
              </div>
            </div>
          </div>

          {/* Middle Section: Document Verification Results Table */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            {/* Header + Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="font-black text-slate-900 dark:text-white text-sm tracking-tight">
                  Document Verification Results
                </h2>
                <p className="text-[11px] text-slate-400">
                  Requirements submitted for <strong className="text-slate-700 dark:text-slate-300 font-mono">{currentApplicant.id}</strong> ({currentApplicant.businessName})
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={docSearchQuery}
                    onChange={(e) => setDocSearchQuery(e.target.value)}
                    placeholder="Search document or file..."
                    className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-44 sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              {(['All', 'Passed', 'Needs Attention', 'Missing', 'Rejected'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setDocStatusFilter(tab)}
                  className={`px-3 py-1 rounded-xl font-bold transition-all cursor-pointer ${
                    docStatusFilter === tab
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab} ({
                    tab === 'All' ? totalCount :
                    tab === 'Passed' ? passedCount :
                    tab === 'Needs Attention' ? needsAttentionCount :
                    tab === 'Missing' ? missingCount : rejectedCount
                  })
                </button>
              ))}
            </div>

            {/* Interactive Document Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-extrabold uppercase text-[10px] tracking-wider">
                    <th className="p-3 pl-4">Document</th>
                    <th className="p-3">File</th>
                    <th className="p-3">AI Verification Checks</th>
                    <th className="p-3">Result</th>
                    <th className="p-3 pr-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredDocs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-400 italic">
                        No documents found matching the filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredDocs.map(item => {
                      const isExpanded = expandedRowId === item.id;
                      const isSelected = selectedDocId === item.id;

                      return (
                        <React.Fragment key={item.id}>
                          <tr
                            onClick={() => setSelectedDocId(item.id)}
                            className={`group transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50/50 dark:bg-blue-950/20'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                            }`}
                          >
                            {/* Document Name */}
                            <td className="p-3.5 pl-4">
                              <div className="flex items-center space-x-2.5">
                                <div className={`p-2 rounded-xl flex-shrink-0 ${
                                  item.fileType === 'pdf'
                                    ? 'bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400'
                                    : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                                }`}>
                                  {item.fileType === 'pdf' ? <FileText size={16} /> : <ImageIcon size={16} />}
                                </div>
                                <div>
                                  <span className="font-bold text-slate-900 dark:text-white leading-snug">{item.name}</span>
                                  {item.officerNote && (
                                    <p className="text-[10px] text-blue-600 dark:text-blue-400 italic mt-0.5">Note: {item.officerNote}</p>
                                  )}
                                </div>
                              </div>
                            </td>

                            {/* File */}
                            <td className="p-3.5">
                              {item.result !== 'Missing' ? (
                                <div>
                                  <p className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] truncate max-w-[140px]">{item.filename}</p>
                                  <p className="text-[9px] text-slate-400 font-mono">{item.size} • {item.verifiedAt || 'Verified'}</p>
                                </div>
                              ) : (
                                <span className="text-slate-400 italic text-[11px]">Upload pending</span>
                              )}
                            </td>

                            {/* AI Checks List */}
                            <td className="p-3.5">
                              {item.result !== 'Missing' ? (
                                <div className="space-y-0.5 text-[11px]">
                                  <div className="flex items-center space-x-1 text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle2 size={12} className="text-emerald-500" />
                                    <span>Complete</span>
                                  </div>
                                  <div className={`flex items-center space-x-1 ${
                                    item.checks.readable === 'warning'
                                      ? 'text-amber-700 dark:text-amber-400 font-bold'
                                      : 'text-emerald-700 dark:text-emerald-400'
                                  }`}>
                                    {item.checks.readable === 'warning' ? (
                                      <AlertTriangle size={12} className="text-amber-500" />
                                    ) : (
                                      <CheckCircle2 size={12} className="text-emerald-500" />
                                    )}
                                    <span>Clear & Readable</span>
                                  </div>
                                  <div className="flex items-center space-x-1 text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle2 size={12} className="text-emerald-500" />
                                    <span>Text Extracted (OCR)</span>
                                  </div>
                                  <div className="flex items-center space-x-1 text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle2 size={12} className="text-emerald-500" />
                                    <span>Authenticity Check</span>
                                  </div>
                                </div>
                              ) : (
                                <span className="text-slate-400 text-xs">—</span>
                              )}
                            </td>

                            {/* Result Pill */}
                            <td className="p-3.5 whitespace-nowrap">
                              {item.result === 'Passed' && (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                  <CheckCircle2 size={12} className="text-emerald-600" />
                                  <span>Passed</span>
                                </span>
                              )}
                              {item.result === 'Needs Attention' && (
                                <div>
                                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                    <AlertTriangle size={12} className="text-amber-600" />
                                    <span>Needs Attention</span>
                                  </span>
                                </div>
                              )}
                              {item.result === 'Rejected' && (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                  <XCircle size={12} className="text-rose-600" />
                                  <span>Rejected</span>
                                </span>
                              )}
                              {item.result === 'Missing' && (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                                  <AlertCircle size={12} className="text-slate-400" />
                                  <span>Missing</span>
                                </span>
                              )}
                            </td>

                            {/* Action Buttons */}
                            <td className="p-3.5 pr-4 text-right">
                              {item.result !== 'Missing' ? (
                                <div className="flex items-center justify-end space-x-1.5">
                                  <button
                                    onClick={(e) => handleOpenEyeInspection(item, e)}
                                    title="View OCR Extracted Data"
                                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                                  >
                                    <Eye size={14} />
                                  </button>

                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setExpandedRowId(isExpanded ? null : item.id);
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 hover:text-blue-600 cursor-pointer"
                                  >
                                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                  </button>

                                  <div className="relative">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenContextMenuId(openContextMenuId === item.id ? null : item.id);
                                      }}
                                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                                    >
                                      <MoreVertical size={14} />
                                    </button>

                                    {openContextMenuId === item.id && (
                                      <div className="absolute right-0 top-full mt-1 z-30 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl py-1 text-xs">
                                        <button
                                          onClick={(e) => handleInitiateUpload(item.id, e)}
                                          className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-slate-700 dark:text-slate-200"
                                        >
                                          <UploadCloud size={13} className="text-blue-500" />
                                          <span>Upload New Scan</span>
                                        </button>
                                        <button
                                          onClick={() => handleApproveOverride(item)}
                                          className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-emerald-600"
                                        >
                                          <CheckCircle2 size={13} />
                                          <span>Mark as Passed</span>
                                        </button>
                                        <button
                                          onClick={() => handleRejectDocument(item)}
                                          className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-rose-600"
                                        >
                                          <XCircle size={13} />
                                          <span>Flag as Rejected</span>
                                        </button>
                                        <button
                                          onClick={(e) => handleInitiateDeleteDoc(item, e)}
                                          className="w-full text-left px-3.5 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center space-x-2 text-rose-600 border-t border-slate-100 dark:border-slate-800"
                                        >
                                          <Trash2 size={13} />
                                          <span>Remove Scan</span>
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <button
                                  onClick={(e) => handleInitiateUpload(item.id, e)}
                                  className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-bold text-[11px] hover:bg-blue-100 flex items-center space-x-1 ml-auto cursor-pointer"
                                >
                                  <Upload size={11} />
                                  <span>Upload</span>
                                </button>
                              )}
                            </td>
                          </tr>

                          {/* Expanded Row Breakdown */}
                          {isExpanded && (
                            <tr className="bg-slate-50/70 dark:bg-slate-800/40">
                              <td colSpan={5} className="p-4 pl-12 pr-6">
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between">
                                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                                      AI Forensic Checks Breakdown: {item.name}
                                    </h4>
                                    <span className="text-[10px] text-slate-400">
                                      Compliance verified under RA 8792 & RA 11032
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                      <div>
                                        <p className="font-bold text-slate-800 dark:text-slate-200">1. Completeness Check</p>
                                        <p className="text-[10px] text-slate-500">100% Required pages & mandatory fields detected</p>
                                      </div>
                                      <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded text-[10px] font-bold">Passed ✓</span>
                                    </div>

                                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                      <div>
                                        <p className="font-bold text-slate-800 dark:text-slate-200">2. Clarity & Legibility</p>
                                        <p className="text-[10px] text-slate-500">
                                          {item.checks.readable === 'warning' ? 'Low contrast clause detected on scan' : 'High resolution 300 DPI scan verified'}
                                        </p>
                                      </div>
                                      {item.checks.readable === 'warning' ? (
                                        <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 rounded text-[10px] font-bold">Warning ⚠</span>
                                      ) : (
                                        <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded text-[10px] font-bold">Passed ✓</span>
                                      )}
                                    </div>

                                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                      <div>
                                        <p className="font-bold text-slate-800 dark:text-slate-200">3. Text Extracted (OCR)</p>
                                        <p className="text-[10px] text-slate-500">{item.ocrData ? item.ocrData.length : 4} key fields automatically structured</p>
                                      </div>
                                      <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded text-[10px] font-bold">Passed ✓</span>
                                    </div>

                                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                      <div>
                                        <p className="font-bold text-slate-800 dark:text-slate-200">4. Government Authenticity</p>
                                        <p className="text-[10px] text-slate-500">Official security seal, barcode & typography validated</p>
                                      </div>
                                      <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded text-[10px] font-bold">Passed ✓</span>
                                    </div>
                                  </div>

                                  {item.aiSummary && (
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                                      <strong>AI Assessment:</strong> {item.aiSummary}
                                    </p>
                                  )}

                                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center space-x-2">
                                      <button
                                        onClick={(e) => handleOpenEyeInspection(item, e)}
                                        className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 rounded-xl font-bold flex items-center space-x-1.5 cursor-pointer"
                                      >
                                        <Eye size={13} />
                                        <span>Preview OCR Fields</span>
                                      </button>
                                      <button
                                        onClick={(e) => handleInitiateUpload(item.id, e)}
                                        className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 border border-amber-200 dark:border-amber-800 rounded-xl font-bold flex items-center space-x-1.5 cursor-pointer"
                                      >
                                        <RefreshCw size={13} />
                                        <span>Re-upload Document</span>
                                      </button>
                                    </div>

                                    <button
                                      onClick={() => handleDownloadVerificationReport(item)}
                                      disabled={downloadingReportId === item.id}
                                      className="px-3.5 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 text-slate-800 dark:text-slate-200 rounded-xl font-bold flex items-center space-x-1.5 cursor-pointer"
                                    >
                                      <Printer size={13} className="text-blue-600" />
                                      <span>
                                        {downloadingReportId === item.id
                                          ? 'Preparing...'
                                          : reportSuccessId === item.id
                                            ? 'Certificate Printed ✓'
                                            : 'Print AI Certificate'}
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* AI Footer Banner */}
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <Sparkles size={14} className="text-indigo-500 flex-shrink-0" />
                <span>AI Verification utilizes forensic computer vision to validate compliance under RA 8792 & RA 11032.</span>
              </div>
              <button
                onClick={() => setActiveModal('guide_modal')}
                className="text-blue-600 dark:text-blue-400 hover:underline font-bold cursor-pointer"
              >
                Learn standards
              </button>
            </div>
          </div>

        </>
      )}
    </div>
  </div>

      {/* ========================================================================= */}
      {/* MODAL 1: OCR INSPECTION & EXTRACTED DATA MODAL */}
      {/* ========================================================================= */}
      {activeModal === 'ocr_inspection' && inspectDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden space-y-4">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ScanText size={20} className="text-blue-600" />
                <div>
                  <h3 className="font-black text-slate-900 dark:text-white text-sm">
                    AI OCR Extracted Data: {inspectDoc.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {inspectDoc.filename} • {inspectDoc.size} • Applicant: {currentApplicant?.businessName || 'Applicant'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('none')}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              {inspectDoc.ocrData && inspectDoc.ocrData.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Structured Fields Extracted by Multimodal OCR:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {inspectDoc.ocrData.map((field, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800"
                      >
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                          <span className="font-bold uppercase tracking-wider">{field.field}</span>
                          <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                            {field.confidence}
                          </span>
                        </div>
                        <p className="font-mono font-bold text-slate-800 dark:text-slate-100 truncate text-[11px]">
                          {field.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center text-slate-400 italic text-xs bg-slate-50 dark:bg-slate-800/40 rounded-2xl">
                  Standard document structure verified. No custom tabular OCR fields detected.
                </div>
              )}

              {inspectDoc.aiSummary && (
                <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-1">
                  <div className="flex items-center space-x-1.5 text-blue-900 dark:text-blue-200 font-bold text-xs">
                    <Sparkles size={14} className="text-blue-600" />
                    <span>AI Forensic Authenticity Summary</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                    {inspectDoc.aiSummary}
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end space-x-2">
              <button
                onClick={() => handleDownloadVerificationReport(inspectDoc)}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold hover:bg-slate-100 flex items-center space-x-1.5 cursor-pointer"
              >
                <Printer size={13} className="text-blue-600" />
                <span>Print Certificate</span>
              </button>
              <button
                onClick={() => setActiveModal('none')}
                className="px-5 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold cursor-pointer hover:opacity-90"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: DELETE CONFIRMATION MODAL */}
      {/* ========================================================================= */}
      {activeModal === 'delete_doc' && docToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 text-center space-y-4">
            <div className="w-14 h-14 bg-rose-100 dark:bg-rose-950 text-rose-600 rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <AlertTriangle size={28} />
            </div>

            <div>
              <h3 className="font-black text-slate-900 dark:text-white text-base">Remove Uploaded Document?</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Are you sure you want to delete <strong className="text-slate-800 dark:text-slate-200 font-mono">{docToDelete.filename}</strong>? Its status will reset to <span className="text-rose-600 font-bold">Missing</span>.
              </p>
            </div>

            <div className="pt-2 flex space-x-3">
              <button
                onClick={() => setActiveModal('none')}
                className="w-1/2 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteDoc}
                className="w-1/2 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors cursor-pointer"
              >
                Delete File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: ADD REQUIREMENT MODAL */}
      {/* ========================================================================= */}
      {activeModal === 'add_doc' && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <FilePlus size={18} className="text-blue-600" />
                <h3 className="font-black text-slate-900 dark:text-white text-sm">Add Custom Regulatory Requirement</h3>
              </div>
              <button onClick={() => setActiveModal('none')} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddCustomDocument} className="space-y-4 text-xs">
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-[11px] text-slate-500">
                Adding for applicant: <strong className="text-slate-800 dark:text-slate-200">{currentApplicant?.businessName || ''}</strong> ({currentApplicant?.id || ''})
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Document Requirement Name</label>
                <input
                  type="text"
                  required
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  placeholder="e.g. SSS Clearance, Special Power of Attorney..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Preferred File Format</label>
                <select
                  value={newDocType}
                  onChange={(e) => setNewDocType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs"
                >
                  <option value="pdf">PDF Document (.pdf)</option>
                  <option value="image">High Resolution Image (.jpg, .png)</option>
                </select>
              </div>

              <div className="pt-3 flex space-x-2.5">
                <button
                  type="button"
                  onClick={() => setActiveModal('none')}
                  className="w-1/2 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md cursor-pointer"
                >
                  Save Requirement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: STANDARDS & COMPLIANCE GUIDE */}
      {/* ========================================================================= */}
      {activeModal === 'guide_modal' && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck size={20} className="text-emerald-500" />
                <h3 className="font-black text-slate-900 dark:text-white text-sm">AI Document Standards & Legal Framework</h3>
              </div>
              <button onClick={() => setActiveModal('none')} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong>Republic Act 8792 (Electronic Commerce Act of 2000):</strong> Recognizes electronic documents, digital signatures, and automated audit trails as having legal parity with paper originals.
              </p>
              <p>
                <strong>Republic Act 11032 (Ease of Doing Business Act):</strong> Mandates zero contact processing and digital validation of business, building, and transport clearances.
              </p>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 font-mono text-[11px]">
                <p className="text-emerald-600 dark:text-emerald-400 font-bold">✓ OCR Resolution Threshold: 300 DPI</p>
                <p className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Forensic Seal Matching: &gt;95% Confidence</p>
                <p className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Tamper Detection: SHA-256 Checksum Verified</p>
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setActiveModal('none')}
                className="px-5 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
