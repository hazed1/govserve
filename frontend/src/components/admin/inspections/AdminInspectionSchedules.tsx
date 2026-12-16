import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ClipboardCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  X,
  Calendar,
  MapPin,
  UserCheck,
  AlertTriangle,
  RotateCcw,
  Layers,
  Eye,
  FileText,
  Image as ImageIcon
} from 'lucide-react';
import { ApplicationItem } from '../../../types';

interface AdminInspectionSchedulesProps {
  applications?: ApplicationItem[];
}

type InspectionStatus = 'Scheduled' | 'Passed' | 'Failed';
type InspectionPortalCategory = 'Business' | 'Building' | 'Franchise & Transportation' | 'Barangay';
type DocVisualKind = 'id' | 'certificate' | 'blueprint' | 'photo' | 'lto' | 'cedula';

interface UploadedInspectionFile {
  label: string;
  fileName: string;
  fileType: 'JPG' | 'PNG' | 'PDF';
  fileSize: string;
  uploadedDate: string;
  imageUrl: string;
}

interface InspectionScheduleRecord {
  id: string;
  permitCode: string;
  portal: InspectionPortalCategory;
  inspectionType: string;
  inspectingOffice: string;
  applicantName: string;
  entityName: string;
  siteLocation: string;
  scheduledDate: string;
  scheduledTime: string;
  assignedInspector: string;
  uploadedFiles: UploadedInspectionFile[];
  status: InspectionStatus;
  findingsNote?: string;
}

const LEGACY_SEED_IDS = new Set([
  'BP-2025-00045',
  'BP-2025-00044',
  'BC-2025-00125',
  'FT-2025-00078',
  'BR-2025-00033',
]);

const escXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

// Generates a crisp visual document / photo image (data:image/svg+xml) so View always displays a real <img> preview
const buildDocumentImage = (opts: {
  kind: DocVisualKind;
  docTitle: string;
  holder: string;
  entity: string;
  refCode: string;
  subline: string;
}): string => {
  const title = escXml(opts.docTitle);
  const holder = escXml(opts.holder);
  const entity = escXml(opts.entity);
  const ref = escXml(opts.refCode);
  const sub = escXml(opts.subline);

  let svg = '';
  if (opts.kind === 'id') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="520" viewBox="0 0 840 520">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eff6ff"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient>
        <linearGradient id="hdr" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
      </defs>
      <rect width="840" height="520" rx="28" fill="url(#bg)" stroke="#93c5fd" stroke-width="4"/>
      <rect width="840" height="104" rx="24" fill="url(#hdr)"/>
      <rect y="76" width="840" height="28" fill="url(#hdr)"/>
      <circle cx="64" cy="52" r="28" fill="#ffffff" fill-opacity="0.18" stroke="#fbbf24" stroke-width="3"/>
      <text x="64" y="59" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="bold" fill="#fbbf24">PH</text>
      <text x="112" y="45" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="#bfdbfe" letter-spacing="2">REPUBLIC OF THE PHILIPPINES</text>
      <text x="112" y="74" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="#ffffff">${title}</text>
      <rect x="48" y="142" width="180" height="220" rx="16" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
      <circle cx="138" cy="216" r="42" fill="#64748b"/>
      <path d="M76 340 C76 286 200 286 200 340 Z" fill="#64748b"/>
      <text x="260" y="176" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b">FULL NAME / CARDHOLDER</text>
      <text x="260" y="210" font-family="Arial,sans-serif" font-size="26" font-weight="bold" fill="#0f172a">${holder}</text>
      <text x="260" y="256" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b">AFFILIATION / ADDRESS</text>
      <text x="260" y="286" font-family="Arial,sans-serif" font-size="18" font-weight="bold" fill="#1e293b">${entity}</text>
      <text x="260" y="330" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b">IDENTIFICATION / PERMIT REFERENCE</text>
      <text x="260" y="358" font-family="monospace" font-size="20" font-weight="bold" fill="#1d4ed8">${ref}</text>
      <rect x="48" y="408" width="744" height="64" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="72" y="446" font-family="monospace" font-size="15" font-weight="bold" fill="#334155">${sub}</text>
      <rect x="615" y="421" width="154" height="38" rx="19" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>
      <text x="692" y="445" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#15803d">ID VERIFIED</text>
    </svg>`;
  } else if (opts.kind === 'blueprint') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="560" viewBox="0 0 880 560">
      <rect width="880" height="560" fill="#0c2d57"/>
      <g stroke="#1e4d8c" stroke-width="1">
        <path d="M0 40 H880 M0 80 H880 M0 120 H880 M0 160 H880 M0 200 H880 M0 240 H880 M0 280 H880 M0 320 H880 M0 360 H880 M0 400 H880 M0 440 H880 M0 480 H880 M0 520 H880"/>
        <path d="M40 0 V560 M80 0 V560 M120 0 V560 M160 0 V560 M200 0 V560 M240 0 V560 M280 0 V560 M320 0 V560 M360 0 V560 M400 0 V560 M440 0 V560 M480 0 V560 M520 0 V560 M560 0 V560 M600 0 V560 M640 0 V560 M680 0 V560 M720 0 V560 M760 0 V560 M800 0 V560 M840 0 V560"/>
      </g>
      <rect x="28" y="28" width="824" height="504" fill="none" stroke="#93c5fd" stroke-width="3"/>
      <rect x="90" y="96" width="440" height="290" fill="#174178" fill-opacity="0.55" stroke="#ffffff" stroke-width="4"/>
      <line x1="90" y1="220" x2="530" y2="220" stroke="#ffffff" stroke-width="3"/>
      <line x1="290" y1="96" x2="290" y2="386" stroke="#ffffff" stroke-width="3"/>
      <line x1="410" y1="220" x2="410" y2="386" stroke="#bae6fd" stroke-width="2" stroke-dasharray="8 6"/>
      <text x="190" y="165" text-anchor="middle" font-family="monospace" font-size="15" fill="#e0f2fe">MAIN HALL / ZONE A</text>
      <text x="410" y="165" text-anchor="middle" font-family="monospace" font-size="15" fill="#e0f2fe">STRUCTURAL BAY B</text>
      <text x="190" y="310" text-anchor="middle" font-family="monospace" font-size="15" fill="#e0f2fe">UTILITY / EXIT</text>
      <text x="470" y="310" text-anchor="middle" font-family="monospace" font-size="13" fill="#7dd3fc">SETBACK 3.0M</text>
      <rect x="570" y="96" width="246" height="290" fill="#092140" stroke="#7dd3fc" stroke-width="2"/>
      <text x="590" y="132" font-family="monospace" font-size="13" font-weight="bold" fill="#7dd3fc">QC DBO PLAN SHEET</text>
      <text x="590" y="164" font-family="Arial,sans-serif" font-size="16" font-weight="bold" fill="#ffffff">${title}</text>
      <text x="590" y="206" font-family="monospace" font-size="12" fill="#93c5fd">PROJECT:</text>
      <text x="590" y="228" font-family="Arial,sans-serif" font-size="13" fill="#ffffff">${entity}</text>
      <text x="590" y="264" font-family="monospace" font-size="12" fill="#93c5fd">APPLICANT / ENG:</text>
      <text x="590" y="286" font-family="Arial,sans-serif" font-size="13" fill="#ffffff">${holder}</text>
      <text x="590" y="324" font-family="monospace" font-size="12" fill="#93c5fd">REF CODE:</text>
      <text x="590" y="348" font-family="monospace" font-size="15" font-weight="bold" fill="#38bdf8">${ref}</text>
      <rect x="48" y="424" width="784" height="84" fill="#092140" stroke="#93c5fd" stroke-width="2"/>
      <text x="72" y="458" font-family="monospace" font-size="14" font-weight="bold" fill="#ffffff">${sub}</text>
      <text x="72" y="486" font-family="monospace" font-size="12" fill="#7dd3fc">SIGNED &amp; SEALED · QUEZON CITY DEPARTMENT OF THE BUILDING OFFICIAL</text>
    </svg>`;
  } else if (opts.kind === 'photo') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="540" viewBox="0 0 880 540">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient>
      </defs>
      <rect width="880" height="360" fill="url(#sky)"/>
      <rect y="360" width="880" height="180" fill="#475569"/>
      <rect y="352" width="880" height="14" fill="#cbd5e1"/>
      <rect x="140" y="110" width="600" height="245" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
      <rect x="170" y="136" width="540" height="58" rx="8" fill="#1e3a8a"/>
      <text x="440" y="173" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="bold" fill="#ffffff">${entity}</text>
      <rect x="200" y="218" width="160" height="137" fill="#bae6fd" stroke="#1e293b" stroke-width="4"/>
      <rect x="390" y="218" width="130" height="137" fill="#0f172a" stroke="#1e293b" stroke-width="4"/>
      <rect x="550" y="218" width="130" height="90" fill="#bae6fd" stroke="#1e293b" stroke-width="4"/>
      <rect x="32" y="388" width="816" height="120" rx="16" fill="#0f172a" fill-opacity="0.92" stroke="#334155" stroke-width="2"/>
      <text x="58" y="424" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#38bdf8" letter-spacing="1.5">UPLOADED SITE / UNIT PHOTOGRAPH · ${ref}</text>
      <text x="58" y="456" font-family="Arial,sans-serif" font-size="22" font-weight="bold" fill="#ffffff">${title}</text>
      <text x="58" y="486" font-family="Arial,sans-serif" font-size="14" fill="#cbd5e1">${holder} — ${sub}</text>
    </svg>`;
  } else if (opts.kind === 'lto') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="540" viewBox="0 0 860 540">
      <rect width="860" height="540" rx="20" fill="#fffbeb" stroke="#d97706" stroke-width="4"/>
      <rect x="24" y="24" width="812" height="92" rx="14" fill="#1e3a8a"/>
      <text x="430" y="58" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#fde68a" letter-spacing="2">DEPARTMENT OF TRANSPORTATION · LAND TRANSPORTATION OFFICE / QC TRB</text>
      <text x="430" y="92" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="#ffffff">${title}</text>
      <rect x="44" y="146" width="772" height="262" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
      <text x="72" y="188" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#64748b">REGISTERED OPERATOR / OWNER</text>
      <text x="72" y="220" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="#0f172a">${holder}</text>
      <text x="72" y="266" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#64748b">UNIT / ROUTE / PLATE / TODA</text>
      <text x="72" y="296" font-family="Arial,sans-serif" font-size="19" font-weight="bold" fill="#1d4ed8">${entity}</text>
      <text x="72" y="344" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#64748b">VERIFICATION DETAILS</text>
      <text x="72" y="372" font-family="monospace" font-size="15" font-weight="bold" fill="#334155">${sub}</text>
      <rect x="44" y="432" width="772" height="72" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <text x="72" y="474" font-family="monospace" font-size="16" font-weight="bold" fill="#92400e">REF: ${ref} · OFFICIAL CITIZEN UPLOAD</text>
    </svg>`;
  } else {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="560" viewBox="0 0 840 560">
      <rect width="840" height="560" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="4"/>
      <rect x="24" y="24" width="792" height="512" rx="12" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="420" y="76" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b" letter-spacing="2">QUEZON CITY GOVERNMENT · OFFICIAL UPLOADED DOCUMENT</text>
      <text x="420" y="118" text-anchor="middle" font-family="Arial,sans-serif" font-size="26" font-weight="bold" fill="#0f172a">${title}</text>
      <line x1="80" y1="146" x2="760" y2="146" stroke="#cbd5e1" stroke-width="2"/>
      <text x="80" y="198" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b">SUBMITTED BY / REGISTERED NAME</text>
      <text x="80" y="232" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="#0f172a">${holder}</text>
      <text x="80" y="282" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b">ESTABLISHMENT / PROPERTY / BARANGAY</text>
      <text x="80" y="314" font-family="Arial,sans-serif" font-size="19" font-weight="bold" fill="#1d4ed8">${entity}</text>
      <text x="80" y="366" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#64748b">DOCUMENT PARTICULARS</text>
      <text x="80" y="396" font-family="Arial,sans-serif" font-size="15" fill="#334155">${sub}</text>
      <rect x="80" y="438" width="680" height="64" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
      <text x="108" y="476" font-family="monospace" font-size="16" font-weight="bold" fill="#1e40af">PERMIT REF: ${ref}</text>
      <rect x="572" y="451" width="166" height="38" rx="19" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>
      <text x="655" y="475" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#15803d">UPLOADED FILE</text>
    </svg>`;
  }

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const INITIAL_INSPECTIONS: InspectionScheduleRecord[] = [
  {
    id: 'INSP-2026-001',
    permitCode: 'QC-BPLD-NEW',
    portal: 'Business',
    inspectionType: 'BFP Fire Safety (FSIC) & Sanitary Inspection',
    inspectingOffice: 'QC BFP & City Health Sanitation Division',
    applicantName: 'Juan Dela Cruz',
    entityName: 'Apex Innovations Retail Hub',
    siteLocation: 'Unit 402, 123 Quezon Ave., Brgy. San Antonio, QC',
    scheduledDate: 'Dec 17, 2026',
    scheduledTime: '09:30 AM',
    assignedInspector: 'Insp. Marco D. Villanueva (BFP / BPLO)',
    uploadedFiles: [
      {
        label: 'Valid Government ID',
        fileName: 'valid_government_id_juandelacruz.jpg',
        fileType: 'JPG',
        fileSize: '1.2 MB',
        uploadedDate: 'Dec 09, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'Valid Government ID (PhilSys)',
          holder: 'Juan Dela Cruz',
          entity: 'Apex Innovations Retail Hub — Quezon City',
          refCode: 'QC-BPLD-NEW · 4819-2031-8840',
          subline: 'CITIZEN UPLOADED PRIMARY IDENTIFICATION CARD',
        }),
      },
      {
        label: 'Business Registration (DTI / SEC / CDA)',
        fileName: 'dti_business_registration_apex.jpg',
        fileType: 'JPG',
        fileSize: '1.5 MB',
        uploadedDate: 'Dec 09, 2026',
        imageUrl: '/New Application.jpg',
      },
      {
        label: 'Proof of Right to Use Business Location',
        fileName: 'contract_of_lease_unit402.pdf',
        fileType: 'PDF',
        fileSize: '1.8 MB',
        uploadedDate: 'Dec 09, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Proof of Right to Use Business Location',
          holder: 'Juan Dela Cruz',
          entity: 'Unit 402, 123 Quezon Ave., Brgy. San Antonio, QC',
          refCode: 'QC-BPLD-NEW',
          subline: 'Notarized Commercial Contract of Lease (Valid CY 2026–2028)',
        }),
      },
      {
        label: 'Business Location Photo',
        fileName: 'business_location_photo_apex.jpg',
        fileType: 'JPG',
        fileSize: '2.1 MB',
        uploadedDate: 'Dec 09, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Business Location & Storefront Photo',
          holder: 'Juan Dela Cruz',
          entity: 'APEX INNOVATIONS RETAIL HUB',
          refCode: 'QC-BPLD-NEW',
          subline: 'Unit 402, 123 Quezon Ave., Brgy. San Antonio, QC',
        }),
      },
    ],
    status: 'Scheduled',
  },
  {
    id: 'INSP-2026-002',
    permitCode: 'QC-BPLD-REN',
    portal: 'Business',
    inspectionType: 'Annual Sanitary & Zoning Compliance Audit',
    inspectingOffice: 'QC City Health & BPLO Field Inspection Unit',
    applicantName: 'Maria Elena Santos',
    entityName: 'MetroFresh Grocer & Trading',
    siteLocation: '88 Commonwealth Ave., Brgy. Diliman, QC',
    scheduledDate: 'Dec 10, 2026',
    scheduledTime: '02:00 PM',
    assignedInspector: 'Insp. Clarissa G. Ramos (City Health)',
    uploadedFiles: [
      {
        label: 'Valid Government ID',
        fileName: 'valid_gov_id_mariaselena.jpg',
        fileType: 'JPG',
        fileSize: '1.1 MB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'Valid Government ID (UMID)',
          holder: 'Maria Elena Santos',
          entity: 'MetroFresh Grocer & Trading — Brgy. Diliman',
          refCode: 'QC-BPLD-REN · CRN-0041-8829',
          subline: 'BUSINESS OWNER PRIMARY GOVERNMENT ID',
        }),
      },
      {
        label: "Previous Mayor's Permit & Annual Renewal Form",
        fileName: 'mayors_permit_renewal_metrofresh.jpg',
        fileType: 'JPG',
        fileSize: '1.4 MB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: '/Renewal.jpg',
      },
      {
        label: 'Business Location Photo',
        fileName: 'storefront_metrofresh_diliman.jpg',
        fileType: 'JPG',
        fileSize: '1.9 MB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Business Location Photo',
          holder: 'Maria Elena Santos',
          entity: 'METROFRESH GROCER & TRADING',
          refCode: 'QC-BPLD-REN',
          subline: '88 Commonwealth Ave., Brgy. Diliman, Quezon City',
        }),
      },
    ],
    status: 'Passed',
    findingsNote: 'All health, sanitation, and fire safety standards complied with for CY 2026 renewal.',
  },
  {
    id: 'INSP-2026-003',
    permitCode: 'QC-DBO-BP',
    portal: 'Building',
    inspectionType: 'DBO Structural & Line-and-Grade Site Inspection',
    inspectingOffice: 'QC Department of the Building Official (DBO)',
    applicantName: 'Roberto Alcantara',
    entityName: 'Vertex Prime Real Estate Corp.',
    siteLocation: 'Commonwealth Ave., Brgy. Batasan Hills, QC',
    scheduledDate: 'Dec 18, 2026',
    scheduledTime: '10:00 AM',
    assignedInspector: 'Engr. Victoriano S. Cruz (DBO Field Eng.)',
    uploadedFiles: [
      {
        label: 'Architectural & Structural Blueprints',
        fileName: 'vertex_architectural_structural_plans.pdf',
        fileType: 'PDF',
        fileSize: '6.8 MB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: buildDocumentImage({
          kind: 'blueprint',
          docTitle: 'Architectural & Structural Plans',
          holder: 'Roberto Alcantara',
          entity: 'Vertex Prime Real Estate Corp.',
          refCode: 'QC-DBO-BP',
          subline: 'SHEET A-01 / S-01 · COMMONWEALTH AVE., BRGY. BATASAN HILLS, QC',
        }),
      },
      {
        label: 'Lot Title (TCT) / Tax Declaration',
        fileName: 'tct_lot_title_vertex.pdf',
        fileType: 'PDF',
        fileSize: '2.4 MB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Transfer Certificate of Title (TCT) & Tax Dec',
          holder: 'Roberto Alcantara',
          entity: 'Vertex Prime Real Estate Corp. — Batasan Hills',
          refCode: 'QC-DBO-BP · TCT-004-2026-1842',
          subline: 'Verified Lot Ownership & Tax Declaration submitted via Building Portal',
        }),
      },
      {
        label: 'Bill of Materials & Cost Estimate',
        fileName: 'bill_of_materials_vertex.pdf',
        fileType: 'PDF',
        fileSize: '1.6 MB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Bill of Materials & Cost Estimate',
          holder: 'Roberto Alcantara',
          entity: 'Vertex Prime Commercial Tower',
          refCode: 'QC-DBO-BP',
          subline: 'Signed & Sealed Engineering Cost Estimate & Specifications',
        }),
      },
      {
        label: 'PRC License & PTR of Engineer / Architect',
        fileName: 'prc_ptr_license_alcantara.jpg',
        fileType: 'JPG',
        fileSize: '980 KB',
        uploadedDate: 'Dec 08, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'PRC Professional License & PTR',
          holder: 'Arch. Roberto Alcantara',
          entity: 'Vertex Prime Real Estate Corp.',
          refCode: 'PRC-0041829 · PTR-2026-QC',
          subline: 'PROFESSIONAL REGULATION COMMISSION VALID LICENSE',
        }),
      },
    ],
    status: 'Scheduled',
  },
  {
    id: 'INSP-2026-004',
    permitCode: 'QC-DBO-OP',
    portal: 'Building',
    inspectionType: 'Final Occupancy, Electrical & Mechanical Inspection',
    inspectingOffice: 'QC DBO Occupancy & BFP Joint Inspection Team',
    applicantName: 'Engr. Ferdinand M. Santos',
    entityName: 'Fairview 3-Storey Commercial Residence',
    siteLocation: '14 Jasmine St., Brgy. Fairview, QC',
    scheduledDate: 'Dec 06, 2026',
    scheduledTime: '11:00 AM',
    assignedInspector: 'Engr. Noel P. Mendoza (DBO Senior Insp.)',
    uploadedFiles: [
      {
        label: 'As-Built Architectural & Structural Plans',
        fileName: 'as_built_plans_fairview.pdf',
        fileType: 'PDF',
        fileSize: '5.2 MB',
        uploadedDate: 'Dec 06, 2026',
        imageUrl: buildDocumentImage({
          kind: 'blueprint',
          docTitle: 'As-Built Architectural & Structural Plans',
          holder: 'Engr. Ferdinand M. Santos',
          entity: 'Fairview 3-Storey Commercial Residence',
          refCode: 'QC-DBO-OP',
          subline: 'FINAL COMPLETION SHEET · 14 JASMINE ST., BRGY. FAIRVIEW, QC',
        }),
      },
      {
        label: 'PRC License & PTR of Supervising Engineer',
        fileName: 'prc_civil_eng_santos.jpg',
        fileType: 'JPG',
        fileSize: '910 KB',
        uploadedDate: 'Dec 06, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'PRC Civil Engineer License',
          holder: 'Engr. Ferdinand M. Santos',
          entity: 'Santos Structural Design & Construction',
          refCode: 'PRC-0118942 · QC-DBO-OP',
          subline: 'SUPERVISING CIVIL ENGINEER VALID PRC & PTR',
        }),
      },
      {
        label: 'Completed Building Exterior Photo',
        fileName: 'completed_structure_fairview.jpg',
        fileType: 'JPG',
        fileSize: '2.0 MB',
        uploadedDate: 'Dec 06, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Completed Structure Photo',
          holder: 'Engr. Ferdinand M. Santos',
          entity: 'FAIRVIEW 3-STOREY RESIDENCE',
          refCode: 'QC-DBO-OP',
          subline: '14 Jasmine St., Brgy. Fairview, Quezon City',
        }),
      },
    ],
    status: 'Passed',
    findingsNote: 'Completed structure conforms to approved NBC building plans; cleared for Certificate of Occupancy.',
  },
  {
    id: 'INSP-2026-005',
    permitCode: 'QC-DBO-DP',
    portal: 'Building',
    inspectionType: 'Demolition Safety Perimeter & Structural Hazard Check',
    inspectingOffice: 'QC DBO Structural Safety Enforcement Unit',
    applicantName: 'Antonio Villanueva',
    entityName: 'A.V. Holdings — Old Commercial Warehouse',
    siteLocation: '214 Aurora Blvd., Brgy. Mariana, QC',
    scheduledDate: 'Dec 05, 2026',
    scheduledTime: '01:30 PM',
    assignedInspector: 'Engr. Victoriano S. Cruz (DBO Field Eng.)',
    uploadedFiles: [
      {
        label: 'Lot Title (TCT) & Demolition Plan',
        fileName: 'demolition_plan_av_holdings.pdf',
        fileType: 'PDF',
        fileSize: '2.1 MB',
        uploadedDate: 'Dec 05, 2026',
        imageUrl: buildDocumentImage({
          kind: 'blueprint',
          docTitle: 'Demolition Site & Perimeter Plan',
          holder: 'Antonio Villanueva',
          entity: 'A.V. Holdings — Old Commercial Warehouse',
          refCode: 'QC-DBO-DP',
          subline: '214 AURORA BLVD., BRGY. MARIANA, QUEZON CITY',
        }),
      },
      {
        label: 'Site & East Boundary Photo',
        fileName: 'east_boundary_site_photo.jpg',
        fileType: 'JPG',
        fileSize: '2.3 MB',
        uploadedDate: 'Dec 05, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Demolition Site & East Boundary Photo',
          holder: 'Antonio Villanueva',
          entity: 'A.V. HOLDINGS WAREHOUSE',
          refCode: 'QC-DBO-DP',
          subline: '214 Aurora Blvd., Brgy. Mariana, QC — Flagged for shoring barricade',
        }),
      },
    ],
    status: 'Failed',
    findingsNote: 'Missing perimeter safety netting and neighbor shoring barricade on east boundary. Reschedule once rectified.',
  },
  {
    id: 'INSP-2026-006',
    permitCode: 'QC-TRB-MTOP',
    portal: 'Franchise & Transportation',
    inspectionType: 'TODA Roadworthiness & Route Clearance Inspection',
    inspectingOffice: 'QC Tricycle Regulatory Division (TRD) & TTMO',
    applicantName: 'Ramon S. Dela Cruz',
    entityName: 'Fairview-Regalado TODA (4829-QC)',
    siteLocation: 'Fairview-Regalado Terminal, Brgy. Fairview, QC',
    scheduledDate: 'Dec 17, 2026',
    scheduledTime: '01:30 PM',
    assignedInspector: 'Insp. Eduardo R. Bautista (QC TRD)',
    uploadedFiles: [
      {
        label: 'LTO OR / CR',
        fileName: 'lto_or_cr_4829qc.jpg',
        fileType: 'JPG',
        fileSize: '1.1 MB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'lto',
          docTitle: 'LTO Official Receipt & Certificate of Registration',
          holder: 'Ramon S. Dela Cruz',
          entity: 'Fairview-Regalado TODA · Body No. 4829-QC',
          refCode: 'QC-TRB-MTOP',
          subline: 'MV FILE: 1301-00000482911 · CHASSIS & ENGINE VERIFIED',
        }),
      },
      {
        label: "Driver's License / Operator Valid ID",
        fileName: 'drivers_license_ramondelacruz.jpg',
        fileType: 'JPG',
        fileSize: '950 KB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: "LTO Professional Driver's License",
          holder: 'Ramon S. Dela Cruz',
          entity: 'Fairview-Regalado TODA — Brgy. Fairview, QC',
          refCode: 'N02-14-884920 · QC-TRB-MTOP',
          subline: 'PROFESSIONAL RESTRICTION CODE A / A1 · VALID UNTIL 2029',
        }),
      },
      {
        label: 'Route / TODA Endorsement',
        fileName: 'fairview_toda_endorsement.pdf',
        fileType: 'PDF',
        fileSize: '690 KB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Route & TODA Endorsement Certificate',
          holder: 'Ramon S. Dela Cruz',
          entity: 'Fairview-Regalado TODA Federation Inc.',
          refCode: 'QC-TRB-MTOP',
          subline: 'Authorized Zone Slot & Body Number 4829-QC Endorsement',
        }),
      },
      {
        label: 'Unit Vehicle Photo',
        fileName: 'unit_vehicle_photo_4829qc.jpg',
        fileType: 'JPG',
        fileSize: '1.8 MB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Motorized Tricycle Unit Photo',
          holder: 'Ramon S. Dela Cruz',
          entity: 'FAIRVIEW-REGALADO TODA · 4829-QC',
          refCode: 'QC-TRB-MTOP',
          subline: 'Uploaded Front & Side Vehicle Unit Photo for TRD Audit',
        }),
      },
    ],
    status: 'Scheduled',
  },
  {
    id: 'INSP-2026-007',
    permitCode: 'QC-TRB-PUJ',
    portal: 'Franchise & Transportation',
    inspectionType: 'Modern PUJ Fleet Roadworthiness & Emission Audit',
    inspectingOffice: 'QC Transport Regulatory Board & Emission Team',
    applicantName: 'Mateo G. Reyes',
    entityName: 'Commonwealth-Cubao Coop (NBE-8821)',
    siteLocation: 'Commonwealth Transport Depot, Brgy. Holy Spirit, QC',
    scheduledDate: 'Dec 18, 2026',
    scheduledTime: '02:45 PM',
    assignedInspector: 'Insp. Eduardo R. Bautista (QC TRD)',
    uploadedFiles: [
      {
        label: 'LTO OR / CR',
        fileName: 'lto_or_cr_nbe8821.jpg',
        fileType: 'JPG',
        fileSize: '1.2 MB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'lto',
          docTitle: 'LTO Official Receipt & Certificate of Registration',
          holder: 'Mateo G. Reyes',
          entity: 'Commonwealth-Cubao Coop · Plate NBE-8821',
          refCode: 'QC-TRB-PUJ',
          subline: 'MODERN PUJ CLASS 2 · EURO-4 REGISTERED UNIT',
        }),
      },
      {
        label: "Driver's License / Operator Valid ID",
        fileName: 'operator_id_mateoreyes.jpg',
        fileType: 'JPG',
        fileSize: '880 KB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'Operator Valid Government ID (UMID)',
          holder: 'Mateo G. Reyes',
          entity: 'Commonwealth-Cubao Transport Cooperative',
          refCode: 'CRN-0033-991204 · QC-TRB-PUJ',
          subline: 'AUTHORIZED TRANSPORT COOPERATIVE OPERATOR',
        }),
      },
      {
        label: 'Unit Vehicle Photo',
        fileName: 'modern_puj_unit_nbe8821.jpg',
        fileType: 'JPG',
        fileSize: '2.0 MB',
        uploadedDate: 'Dec 10, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Modern PUJ Vehicle Unit Photo',
          holder: 'Mateo G. Reyes',
          entity: 'COMMONWEALTH-CUBAO COOP · NBE-8821',
          refCode: 'QC-TRB-PUJ',
          subline: 'Commonwealth Transport Depot, Brgy. Holy Spirit, QC',
        }),
      },
    ],
    status: 'Scheduled',
  },
  {
    id: 'INSP-2026-008',
    permitCode: 'QC-TRB-UV',
    portal: 'Franchise & Transportation',
    inspectionType: 'UV Express Unit Inspection & Terminal Audit',
    inspectingOffice: 'QC Transport Regulatory Board (TRB)',
    applicantName: 'Danilo E. Bautista',
    entityName: 'Project 8 UV Operators (NBP-5510)',
    siteLocation: 'Project 8 – Trinoma Terminal, Brgy. Project 8, QC',
    scheduledDate: 'Dec 09, 2026',
    scheduledTime: '10:30 AM',
    assignedInspector: 'Insp. Allan M. Soriano (QC TRB)',
    uploadedFiles: [
      {
        label: 'LTO OR / CR',
        fileName: 'lto_orcr_nbp5510.jpg',
        fileType: 'JPG',
        fileSize: '1.3 MB',
        uploadedDate: 'Dec 09, 2026',
        imageUrl: buildDocumentImage({
          kind: 'lto',
          docTitle: 'LTO OR / CR & LTFRB CPC Copy',
          holder: 'Danilo E. Bautista',
          entity: 'Project 8 UV Operators · Plate NBP-5510',
          refCode: 'QC-TRB-UV',
          subline: 'PROJECT 8 – TRINOMA UV EXPRESS AUTHORIZED CORRIDOR',
        }),
      },
      {
        label: 'Unit Vehicle Photo',
        fileName: 'uv_unit_photo_nbp5510.jpg',
        fileType: 'JPG',
        fileSize: '1.7 MB',
        uploadedDate: 'Dec 09, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'UV Express Unit Photo',
          holder: 'Danilo E. Bautista',
          entity: 'PROJECT 8 UV EXPRESS · NBP-5510',
          refCode: 'QC-TRB-UV',
          subline: 'Passed physical roadworthiness and terminal slot audit',
        }),
      },
    ],
    status: 'Passed',
    findingsNote: 'Vehicle unit NBP-5510 passed physical roadworthiness and route verification audit.',
  },
  {
    id: 'INSP-2026-009',
    permitCode: 'QC-BRGY-CON',
    portal: 'Barangay',
    inspectionType: 'Barangay Lupon & Kagawad Construction Site Check',
    inspectingOffice: 'Barangay San Isidro — Lupon & Infrastructure Committee',
    applicantName: 'Engr. Jason Taccad',
    entityName: '2-Storey Residential — Lot 14 Blk 8',
    siteLocation: 'Lot 14 Blk 8, Brgy. San Isidro, Quezon City',
    scheduledDate: 'Dec 17, 2026',
    scheduledTime: '03:00 PM',
    assignedInspector: 'Kag. Roberto L. Navarro (Brgy. San Isidro)',
    uploadedFiles: [
      {
        label: 'Site Sketch Plan',
        fileName: 'site_sketch_plan_lot14.pdf',
        fileType: 'PDF',
        fileSize: '1.5 MB',
        uploadedDate: 'Dec 13, 2026',
        imageUrl: buildDocumentImage({
          kind: 'blueprint',
          docTitle: 'Barangay Construction Site Sketch Plan',
          holder: 'Engr. Jason Taccad',
          entity: 'Lot 14 Blk 8, Brgy. San Isidro, QC',
          refCode: 'QC-BRGY-CON',
          subline: 'VICINITY SKETCH & LOT BOUNDARY PLAN · BRGY. SAN ISIDRO',
        }),
      },
      {
        label: 'Lot Title / TCT',
        fileName: 'lot_title_tct_san_isidro.pdf',
        fileType: 'PDF',
        fileSize: '1.4 MB',
        uploadedDate: 'Dec 13, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Lot Title (TCT) / Tax Declaration',
          holder: 'Engr. Jason Taccad',
          entity: 'Lot 14 Blk 8, Brgy. San Isidro, Quezon City',
          refCode: 'QC-BRGY-CON',
          subline: 'Verified Property Ownership & Tax Declaration uploaded by Citizen',
        }),
      },
      {
        label: 'Neighbor Consent',
        fileName: 'neighbor_consent_signed.jpg',
        fileType: 'JPG',
        fileSize: '1.2 MB',
        uploadedDate: 'Dec 13, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Signed Adjacent Neighbor Consent Form',
          holder: 'Engr. Jason Taccad',
          entity: 'Lot 14 Blk 8, Brgy. San Isidro, QC',
          refCode: 'QC-BRGY-CON',
          subline: 'No-Objection Signatures from Left, Right & Rear Lot Owners',
        }),
      },
      {
        label: 'Contractor ID',
        fileName: 'contractor_id_taccad.jpg',
        fileType: 'JPG',
        fileSize: '890 KB',
        uploadedDate: 'Dec 13, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'Contractor Valid Government / PRC ID',
          holder: 'Engr. Jason Taccad',
          entity: 'Barangay San Isidro Construction Project',
          refCode: 'QC-BRGY-CON · PH-CITIZEN-544299',
          subline: 'UPLOADED CONTRACTOR IDENTIFICATION CARD',
        }),
      },
    ],
    status: 'Scheduled',
  },
  {
    id: 'INSP-2026-010',
    permitCode: 'QC-BRGY-CLR',
    portal: 'Barangay',
    inspectionType: 'Barangay Lupon & Commercial Premises Verification',
    inspectingOffice: 'Barangay Batasan Hills — Clearance & Lupon Desk',
    applicantName: 'Teresa Santos Alcantara',
    entityName: 'Batasan Supermart & Convenience Corp.',
    siteLocation: '142 Batasan-San Mateo Rd., Brgy. Batasan Hills, QC',
    scheduledDate: 'Dec 11, 2026',
    scheduledTime: '09:00 AM',
    assignedInspector: 'Kag. Lourdes C. Reyes (Brgy. Batasan Hills)',
    uploadedFiles: [
      {
        label: 'Valid Government ID',
        fileName: 'valid_gov_id_teresa.jpg',
        fileType: 'JPG',
        fileSize: '1.0 MB',
        uploadedDate: 'Dec 11, 2026',
        imageUrl: buildDocumentImage({
          kind: 'id',
          docTitle: 'Valid Government ID (PhilSys)',
          holder: 'Teresa Santos Alcantara',
          entity: 'Batasan Supermart & Convenience Corp.',
          refCode: 'QC-BRGY-CLR · 8821-4901-3310',
          subline: 'UPLOADED APPLICANT GOVERNMENT IDENTIFICATION',
        }),
      },
      {
        label: 'Proof of Residency / Business Location',
        fileName: 'proof_of_location_batasan.pdf',
        fileType: 'PDF',
        fileSize: '1.4 MB',
        uploadedDate: 'Dec 11, 2026',
        imageUrl: buildDocumentImage({
          kind: 'photo',
          docTitle: 'Proof of Business Location Photo',
          holder: 'Teresa Santos Alcantara',
          entity: 'BATASAN SUPERMART CORP.',
          refCode: 'QC-BRGY-CLR',
          subline: '142 Batasan-San Mateo Rd., Brgy. Batasan Hills, QC',
        }),
      },
      {
        label: 'Cedula / Community Tax Certificate (CTC)',
        fileName: 'cedula_ctc_2026_alcantara.jpg',
        fileType: 'JPG',
        fileSize: '910 KB',
        uploadedDate: 'Dec 11, 2026',
        imageUrl: buildDocumentImage({
          kind: 'certificate',
          docTitle: 'Community Tax Certificate (Cedula CTC)',
          holder: 'Teresa Santos Alcantara',
          entity: 'Barangay Batasan Hills, Quezon City',
          refCode: 'QC-BRGY-CLR · CC2026-44109',
          subline: 'Official CY 2026 Community Tax Certificate Receipt',
        }),
      },
    ],
    status: 'Passed',
    findingsNote: 'Premises verified and cleared with zero pending Lupon complaints.',
  },
];

const extractUserUploadedFiles = (
  app: ApplicationItem,
  portal: InspectionPortalCategory,
  permitCode: string,
  defaults: { label: string; fileName: string; fileType: 'JPG' | 'PNG' | 'PDF'; fileSize: string; kind: DocVisualKind }[]
): UploadedInspectionFile[] => {
  const uploadedDate = app.date || 'Dec 16, 2026';
  const fd = app.formData || {};
  const liveImages: string[] = [];

  const collectUrls = (obj: unknown) => {
    if (!obj) return;
    if (typeof obj === 'string') {
      if (obj.startsWith('data:image/') || obj.startsWith('blob:') || obj.startsWith('/') && /\.(jpg|jpeg|png|webp)$/i.test(obj)) {
        liveImages.push(obj);
      }
      return;
    }
    if (Array.isArray(obj)) {
      obj.forEach(collectUrls);
    } else if (typeof obj === 'object') {
      Object.values(obj as Record<string, unknown>).forEach(collectUrls);
    }
  };
  collectUrls(fd);

  const holder = app.applicant || 'Citizen Applicant';
  const entity = app.businessName || app.address || `${portal} Permit`;

  if (Array.isArray(app.requirements) && app.requirements.length > 0) {
    return app.requirements.map((req, idx) => ({
      label: req.name,
      fileName: `${req.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}.jpg`,
      fileType: 'JPG',
      fileSize: '1.2 MB',
      uploadedDate,
      imageUrl:
        liveImages[idx] ||
        buildDocumentImage({
          kind: req.name.toLowerCase().includes('id')
            ? 'id'
            : req.name.toLowerCase().includes('photo')
            ? 'photo'
            : req.name.toLowerCase().includes('plan') || req.name.toLowerCase().includes('blueprint')
            ? 'blueprint'
            : req.name.toLowerCase().includes('lto')
            ? 'lto'
            : 'certificate',
          docTitle: req.name,
          holder,
          entity,
          refCode: permitCode,
          subline: req.notes || `Citizen Uploaded Document (${req.status})`,
        }),
    }));
  }

  return defaults.map((item, idx) => ({
    label: item.label,
    fileName: item.fileName,
    fileType: item.fileType,
    fileSize: item.fileSize,
    uploadedDate,
    imageUrl:
      liveImages[idx] ||
      buildDocumentImage({
        kind: item.kind,
        docTitle: item.label,
        holder,
        entity,
        refCode: permitCode,
        subline: `Submitted via ${portal} Portal on ${uploadedDate}`,
      }),
  }));
};

const mapApplicationToInspection = (app: ApplicationItem): InspectionScheduleRecord | null => {
  if (LEGACY_SEED_IDS.has(app.id)) return null;
  const typeLower = (app.type || '').toLowerCase();
  if (typeLower.includes('verification') && !typeLower.includes('ctc')) return null;

  const idUpper = (app.id || '').toUpperCase();
  let portal: InspectionPortalCategory | null = null;
  if (app.category === 'business' || idUpper.startsWith('BP-') || idUpper.startsWith('QC-BPLD')) {
    portal = 'Business';
  } else if (app.category === 'building' || idUpper.startsWith('BC-') || idUpper.startsWith('QC-DBO')) {
    portal = 'Building';
  } else if (app.category === 'transport' || idUpper.startsWith('FT-') || idUpper.startsWith('QC-TRB')) {
    portal = 'Franchise & Transportation';
  } else if (app.category === 'barangay' || idUpper.startsWith('BR-') || idUpper.startsWith('QC-BRGY')) {
    portal = 'Barangay';
  }
  if (!portal) return null;

  const fd = app.formData || {};
  const statusLower = (app.status || '').toLowerCase();
  const inspLower = (app.inspectionStatus || '').toLowerCase();
  const status: InspectionStatus =
    inspLower === 'passed' || statusLower.includes('approved')
      ? 'Passed'
      : inspLower === 'failed' || statusLower.includes('rejected')
      ? 'Failed'
      : 'Scheduled';

  if (portal === 'Business') {
    const permitCode = app.permitNumber || 'QC-BPLD-NEW';
    return {
      id: `LIVE-INSP-${app.id}`,
      permitCode,
      portal,
      inspectionType: 'BFP Fire Safety (FSIC) & Sanitary Inspection',
      inspectingOffice: 'QC BFP & City Health Sanitation Division',
      applicantName: app.applicant || 'Citizen Applicant',
      entityName: app.businessName || fd.tradeName || 'Business Establishment',
      siteLocation: app.address || fd.barangay || 'Quezon City',
      scheduledDate: app.inspectionDate || app.date || 'Dec 18, 2026',
      scheduledTime: '10:00 AM',
      assignedInspector: app.assignedInspector || 'Insp. Marco D. Villanueva (BFP / BPLO)',
      uploadedFiles: extractUserUploadedFiles(app, portal, permitCode, [
        { label: 'Valid Government ID', fileName: 'valid_government_id.jpg', fileType: 'JPG', fileSize: '1.1 MB', kind: 'id' },
        { label: 'Business Registration (DTI / SEC / CDA)', fileName: 'business_registration.jpg', fileType: 'JPG', fileSize: '1.4 MB', kind: 'certificate' },
        { label: 'Proof of Right to Use Business Location', fileName: 'proof_of_right_location.pdf', fileType: 'PDF', fileSize: '1.5 MB', kind: 'certificate' },
        { label: 'Business Location Photo', fileName: 'business_location_photo.jpg', fileType: 'JPG', fileSize: '1.9 MB', kind: 'photo' },
      ]),
      status,
    };
  }

  if (portal === 'Building') {
    const permitCode = fd.permitCode || app.permitNumber || 'QC-DBO-BP';
    return {
      id: `LIVE-INSP-${app.id}`,
      permitCode,
      portal,
      inspectionType: `DBO Site & Technical Inspection — ${app.type || 'Building Permit'}`,
      inspectingOffice: 'QC Department of the Building Official (DBO)',
      applicantName: app.applicant || 'Citizen Applicant',
      entityName: app.businessName || app.type || 'Construction Project',
      siteLocation: app.address || fd.barangay || 'Quezon City',
      scheduledDate: app.inspectionDate || app.date || 'Dec 18, 2026',
      scheduledTime: '10:30 AM',
      assignedInspector: app.assignedInspector || 'Engr. Victoriano S. Cruz (DBO Field Eng.)',
      uploadedFiles: extractUserUploadedFiles(app, portal, permitCode, [
        { label: 'Architectural & Structural Blueprints', fileName: 'architectural_structural_plans.pdf', fileType: 'PDF', fileSize: '5.2 MB', kind: 'blueprint' },
        { label: 'Lot Title (TCT) / Tax Declaration', fileName: 'lot_title_tct.pdf', fileType: 'PDF', fileSize: '2.0 MB', kind: 'certificate' },
        { label: 'Bill of Materials & Cost Estimate', fileName: 'bill_of_materials.pdf', fileType: 'PDF', fileSize: '1.5 MB', kind: 'certificate' },
        { label: 'PRC License & PTR of Engineer / Architect', fileName: 'prc_ptr_license.jpg', fileType: 'JPG', fileSize: '960 KB', kind: 'id' },
      ]),
      status,
    };
  }

  if (portal === 'Franchise & Transportation') {
    const permitCode = app.permitNumber || 'QC-TRB-MTOP';
    return {
      id: `LIVE-INSP-${app.id}`,
      permitCode,
      portal,
      inspectionType: 'LTO / TODA Roadworthiness & Route Inspection',
      inspectingOffice: 'QC Transport Regulatory Board (TRB)',
      applicantName: app.applicant || 'Transport Operator',
      entityName: app.businessName || app.type || 'Transport Franchise Unit',
      siteLocation: app.address || fd.route || 'Quezon City Route Zone',
      scheduledDate: app.inspectionDate || app.date || 'Dec 18, 2026',
      scheduledTime: '01:30 PM',
      assignedInspector: app.assignedInspector || 'Insp. Eduardo R. Bautista (QC TRD)',
      uploadedFiles: extractUserUploadedFiles(app, portal, permitCode, [
        { label: 'LTO OR / CR', fileName: 'lto_or_cr.jpg', fileType: 'JPG', fileSize: '1.1 MB', kind: 'lto' },
        { label: "Driver's License / Operator Valid ID", fileName: 'operator_valid_id.jpg', fileType: 'JPG', fileSize: '920 KB', kind: 'id' },
        { label: 'Route / TODA Endorsement', fileName: 'route_endorsement.pdf', fileType: 'PDF', fileSize: '780 KB', kind: 'certificate' },
        { label: 'Unit Vehicle Photo', fileName: 'unit_vehicle_photo.jpg', fileType: 'JPG', fileSize: '1.8 MB', kind: 'photo' },
      ]),
      status,
    };
  }

  const permitCode = app.permitNumber || 'QC-BRGY-CLR';
  return {
    id: `LIVE-INSP-${app.id}`,
    permitCode,
    portal: 'Barangay',
    inspectionType: 'Barangay Lupon & Kagawad Site Verification',
    inspectingOffice: 'Barangay Lupon & Infrastructure Committee',
    applicantName: app.applicant || 'Barangay Applicant',
    entityName: app.businessName || app.type || 'Barangay Clearance Request',
    siteLocation: app.address || fd.barangay || 'Quezon City',
    scheduledDate: app.inspectionDate || app.date || 'Dec 18, 2026',
    scheduledTime: '03:00 PM',
    assignedInspector: app.assignedInspector || 'Kag. Roberto L. Navarro (Barangay Inspector)',
    uploadedFiles: extractUserUploadedFiles(app, 'Barangay', permitCode, [
      { label: 'Valid Government ID', fileName: 'valid_government_id.jpg', fileType: 'JPG', fileSize: '1.0 MB', kind: 'id' },
      { label: 'Proof of Residency / Business Location', fileName: 'proof_of_residency.jpg', fileType: 'JPG', fileSize: '1.4 MB', kind: 'photo' },
      { label: 'Cedula / Community Tax Certificate (CTC)', fileName: 'cedula_ctc.jpg', fileType: 'JPG', fileSize: '890 KB', kind: 'certificate' },
    ]),
    status,
  };
};

export const AdminInspectionSchedules: React.FC<AdminInspectionSchedulesProps> = ({
  applications = [],
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [portalFilter, setPortalFilter] = useState<'ALL' | InspectionPortalCategory>('ALL');
  const [statusFilter, setStatusFilter] = useState<'All' | InspectionStatus>('All');
  const [records, setRecords] = useState<InspectionScheduleRecord[]>(() => INITIAL_INSPECTIONS);
  const [modalId, setModalId] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<UploadedInspectionFile | null>(null);
  const [isFailingInline, setIsFailingInline] = useState<boolean>(false);
  const [findingsInput, setFindingsInput] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync live Citizen submissions from the 4 permitting services into Inspection & Field Schedules
  useEffect(() => {
    if (!applications.length) return;
    const liveMapped = applications
      .map(mapApplicationToInspection)
      .filter((item): item is InspectionScheduleRecord => item !== null);
    if (!liveMapped.length) return;

    setRecords((prev) => {
      const prevMap = new Map(prev.map((r) => [r.id, r]));
      const nextLive: InspectionScheduleRecord[] = liveMapped.map((item) => {
        const existing = prevMap.get(item.id);
        return existing ? existing : item;
      });
      const baseNonLive = prev.filter((r) => !r.id.startsWith('LIVE-INSP-'));
      return [...nextLive, ...baseNonLive];
    });
  }, [applications]);

  const activeRecord = useMemo(
    () => (modalId ? records.find((r) => r.id === modalId) || null : null),
    [records, modalId]
  );

  useEffect(() => {
    if (!modalId && !previewFile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewFile) {
          setPreviewFile(null);
        } else {
          setModalId(null);
          setIsFailingInline(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalId, previewFile]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const closeModal = () => {
    setModalId(null);
    setPreviewFile(null);
    setIsFailingInline(false);
  };

  const openModalForRecord = (rec: InspectionScheduleRecord) => {
    setModalId(rec.id);
    setPreviewFile(null);
    setIsFailingInline(false);
    setFindingsInput(rec.findingsNote || '');
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const matchesPortal = portalFilter === 'ALL' ? true : rec.portal === portalFilter;
      const matchesStatus = statusFilter === 'All' ? true : rec.status === statusFilter;
      const matchesQuery =
        !q ||
        rec.permitCode.toLowerCase().includes(q) ||
        rec.inspectionType.toLowerCase().includes(q) ||
        rec.applicantName.toLowerCase().includes(q) ||
        rec.entityName.toLowerCase().includes(q) ||
        rec.assignedInspector.toLowerCase().includes(q) ||
        rec.siteLocation.toLowerCase().includes(q);
      return matchesPortal && matchesStatus && matchesQuery;
    });
  }, [records, searchQuery, portalFilter, statusFilter]);

  const totalCount = records.length;
  const scheduledCount = records.filter((r) => r.status === 'Scheduled').length;
  const passedCount = records.filter((r) => r.status === 'Passed').length;
  const failedCount = records.filter((r) => r.status === 'Failed').length;

  const handleMarkPassed = (rec: InspectionScheduleRecord) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === rec.id
          ? {
              ...r,
              status: 'Passed',
              findingsNote:
                'Site/unit inspection completed and passed all regulatory requirements.',
            }
          : r
      )
    );
    setIsFailingInline(false);
    showToast(`Inspection for ${rec.permitCode} (${rec.applicantName}) marked as Passed.`);
  };

  const handleConfirmFailed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRecord) return;
    const note = findingsInput.trim();
    if (!note) {
      showToast('Please enter the inspection findings before marking as Failed.');
      return;
    }
    setRecords((prev) =>
      prev.map((r) =>
        r.id === activeRecord.id
          ? {
              ...r,
              status: 'Failed',
              findingsNote: note,
            }
          : r
      )
    );
    setIsFailingInline(false);
    showToast(`Inspection for ${activeRecord.permitCode} marked as Failed with findings logged.`);
  };

  const handleReschedule = (rec: InspectionScheduleRecord) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === rec.id
          ? {
              ...r,
              status: 'Scheduled',
            }
          : r
      )
    );
    setIsFailingInline(false);
    showToast(`Inspection for ${rec.permitCode} rescheduled and returned to Scheduled queue.`);
  };

  const getStatusBadge = (status: InspectionStatus) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
      case 'Passed':
        return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
      case 'Failed':
        return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
    }
  };

  return (
    <div className="space-y-6 max-w-[1460px] mx-auto animate-in fade-in pb-12">
      {/* Top-Center Toast Notification */}
      {toastMsg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[10002] max-w-[92vw] bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2.5 text-xs">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span className="font-medium">{toastMsg}</span>
          </div>,
          document.body
        )}

      {/* ROW 1: 4 CLEAN KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            TOTAL INSPECTIONS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <ClipboardCheck size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {totalCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            SCHEDULED
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Clock size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {scheduledCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            PASSED
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {passedCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            FAILED
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <XCircle size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {failedCount}
            </p>
          </div>
        </div>
      </div>

      {/* ROW 2: INSPECTION SCHEDULES TABLE */}
      <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Inspection &amp; Field Schedules Queue
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 self-start sm:self-auto">
              {filteredRecords.length} of {records.length} Inspections
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search permit code, applicant, inspector, location..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0B1222] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                />
              </div>

              <div className="relative sm:w-64">
                <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <select
                  value={portalFilter}
                  onChange={(e) => setPortalFilter(e.target.value as 'ALL' | InspectionPortalCategory)}
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0B1222] text-xs text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-pointer"
                >
                  <option value="ALL">All 4 Permitting Portals</option>
                  <option value="Business">Business Permits &amp; Licensing</option>
                  <option value="Building">Building Permit &amp; Construction</option>
                  <option value="Franchise & Transportation">Franchise &amp; Transportation</option>
                  <option value="Barangay">Barangay Clearance &amp; Services</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'Scheduled', 'Passed', 'Failed'] as const).map((pill) => (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setStatusFilter(pill)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                    statusFilter === pill
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700/80 hover:border-blue-500/40'
                  }`}
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800/80 text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#0B1222]">
                <th className="py-3.5 px-5">Permit ID</th>
                <th className="py-3.5 px-5">Inspection &amp; Applicant</th>
                <th className="py-3.5 px-5">Schedule &amp; Inspector</th>
                <th className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    No inspection schedules match your current search or filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    onClick={() => openModalForRecord(rec)}
                    className="transition-colors cursor-pointer hover:bg-blue-50/60 dark:hover:bg-[#16233B]/70"
                  >
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <span className="inline-block font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded border border-blue-200 dark:border-blue-800/60">
                        {rec.permitCode}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 align-middle">
                      <p className="font-bold text-slate-900 dark:text-white leading-snug">
                        {rec.inspectionType}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rec.applicantName} ({rec.entityName})
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <p className="font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                        {rec.scheduledDate} · {rec.scheduledTime}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rec.assignedInspector}
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${getStatusBadge(
                          rec.status
                        )}`}
                      >
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CENTERED MODAL: FIELD INSPECTION DETAILS & USER UPLOADED REQUIREMENTS */}
      {activeRecord &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div
              className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Field Inspection &amp; Site Verification
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {activeRecord.inspectionType}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800/60">
                      {activeRecord.permitCode}
                    </span>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold">
                    <Layers size={11} className="text-blue-500" />
                    {activeRecord.portal}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300 font-medium">
                    {activeRecord.inspectingOffice}
                  </span>
                  <span
                    className={`ml-auto inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${getStatusBadge(
                      activeRecord.status
                    )}`}
                  >
                    {activeRecord.status}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 overflow-y-auto space-y-4 scrollbar-thin flex-1 text-xs">
                {/* Read-Only Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                      Applicant &amp; Entity
                    </span>
                    <p className="font-bold text-slate-900 dark:text-white mt-1">
                      {activeRecord.applicantName}
                    </p>
                    <p className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                      {activeRecord.entityName}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin size={11} className="text-blue-500" />
                      Site / Terminal Location
                    </span>
                    <p className="font-semibold text-slate-900 dark:text-white mt-1 leading-snug">
                      {activeRecord.siteLocation}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-900/40">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Calendar size={11} className="text-blue-500" />
                      Scheduled Date &amp; Time
                    </span>
                    <p className="font-bold text-slate-900 dark:text-white mt-1">
                      {activeRecord.scheduledDate} · {activeRecord.scheduledTime}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-900/40">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <UserCheck size={11} className="text-blue-500" />
                      Assigned LGU Inspector
                    </span>
                    <p className="font-bold text-slate-900 dark:text-white mt-1">
                      {activeRecord.assignedInspector}
                    </p>
                  </div>
                </div>

                {/* Citizen Uploaded Requirements (1-to-1 with User Portal Uploads + Clickable Picture Preview) */}
                <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      USER UPLOADED DOCUMENTS &amp; PHOTOS
                    </p>
                    <span className="text-[10.5px] font-semibold text-blue-600 dark:text-blue-400">
                      {activeRecord.uploadedFiles.length} Files Uploaded
                    </span>
                  </div>
                  <div className="space-y-2">
                    {activeRecord.uploadedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-2.5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-800 hover:border-blue-400/50 transition-colors"
                      >
                        <div className="flex items-center space-x-3 min-w-0">
                          {/* Mini Image Thumbnail */}
                          <button
                            type="button"
                            onClick={() => setPreviewFile(file)}
                            className="w-11 h-9 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                            title={`View ${file.label}`}
                          >
                            <img
                              src={file.imageUrl}
                              alt={file.label}
                              className="w-full h-full object-cover"
                            />
                          </button>

                          <div className="min-w-0">
                            <p className="font-semibold text-slate-800 dark:text-slate-100 leading-snug truncate">
                              {file.label}
                            </p>
                            <p className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 truncate flex items-center gap-1">
                              {file.fileType === 'PDF' ? (
                                <FileText size={11} className="text-blue-500 shrink-0" />
                              ) : (
                                <ImageIcon size={11} className="text-emerald-500 shrink-0" />
                              )}
                              <span>
                                {file.fileName} · {file.fileSize}
                              </span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPreviewFile(file)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-slate-200 dark:border-slate-700 hover:border-blue-600 transition-colors cursor-pointer shrink-0"
                        >
                          <Eye size={13} />
                          <span>View</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inspection Findings Banner */}
                {activeRecord.findingsNote && !isFailingInline && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs flex items-start space-x-2 ${
                      activeRecord.status === 'Failed'
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                        : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    }`}
                  >
                    {activeRecord.status === 'Failed' ? (
                      <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-500" />
                    ) : (
                      <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-emerald-500" />
                    )}
                    <div>
                      <p className="font-bold">Inspector Remarks:</p>
                      <p className="opacity-90 mt-0.5">{activeRecord.findingsNote}</p>
                    </div>
                  </div>
                )}

                {/* Inline Failed Findings Form */}
                {isFailingInline && (
                  <form
                    id="inline-fail-inspection-form"
                    onSubmit={handleConfirmFailed}
                    className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/35 space-y-2.5"
                  >
                    <label className="block font-bold text-rose-700 dark:text-rose-300">
                      Enter Field Inspection Findings / Deficiencies for {activeRecord.permitCode}:
                    </label>
                    <textarea
                      rows={3}
                      autoFocus
                      value={findingsInput}
                      onChange={(e) => setFindingsInput(e.target.value)}
                      placeholder="e.g., Missing BFP fire extinguisher, setback violation, or incomplete vehicle safety lighting..."
                      className="w-full px-3 py-2 rounded-xl border border-rose-300 dark:border-rose-700/70 bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                    />
                  </form>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B1222] shrink-0">
                {isFailingInline ? (
                  <div className="flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsFailingInline(false)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      form="inline-fail-inspection-form"
                      className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <XCircle size={15} />
                      <span>Confirm Failed</span>
                    </button>
                  </div>
                ) : activeRecord.status === 'Failed' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleReschedule(activeRecord)}
                      className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <RotateCcw size={15} />
                      <span>Reschedule Inspection</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMarkPassed(activeRecord)}
                      className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <CheckCircle2 size={15} />
                      <span>Mark as Passed</span>
                    </button>
                  </div>
                ) : activeRecord.status === 'Passed' ? (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 size={15} />
                      Inspection cleared and ready for permit release.
                    </span>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleMarkPassed(activeRecord)}
                      className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <CheckCircle2 size={15} />
                      <span>Mark as Passed</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFailingInline(true)}
                      className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <XCircle size={15} />
                      <span>Mark as Failed</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* FULL IMAGE LIGHTBOX PREVIEW MODAL (Matches Citizen Upload Preview UX) */}
      {previewFile &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[10001] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
            onClick={() => setPreviewFile(null)}
          >
            <div
              className="w-full max-w-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                    {previewFile.label}
                  </h4>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {previewFile.fileName} · {previewFile.fileType} ({previewFile.fileSize}) · Uploaded {previewFile.uploadedDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewFile(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                  aria-label="Close image preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-slate-100 dark:bg-[#070B14] flex items-center justify-center overflow-auto flex-1">
                <img
                  src={previewFile.imageUrl}
                  alt={previewFile.label}
                  className="max-w-full max-h-[70vh] rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 object-contain bg-white"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
