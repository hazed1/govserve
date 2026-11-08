import React, { useState, useMemo } from 'react';
import { 
  Building, 
  HardHat, 
  Bus, 
  Landmark, 
  Search, 
  CheckCircle2, 
  FileCheck, 
  Printer, 
  Download, 
  Send, 
  ShieldCheck, 
  QrCode, 
  Check, 
  User, 
  MapPin, 
  Calendar, 
  Layers, 
  X,
  FileText,
  BadgeCheck,
  UserCheck
} from 'lucide-react';
import { ApplicationItem } from '../types';

interface IntelligentApprovalDashboardProps {
  onNavigateToTab?: (tab: string) => void;
  applications?: ApplicationItem[];
  onApproveApplication?: (id: string) => void;
  onAddNewApplication?: (nameOrApp: string | Partial<ApplicationItem>, type?: string) => void;
}

export interface ApprovedPermitRecord {
  id: string;
  businessName: string;
  applicant: string;
  permitType: string;
  category: 'business' | 'building' | 'transport' | 'barangay';
  status: string;
  dateApproved: string;
  validUntil: string;
  assessmentFee: number;
  officialReceiptNo: string;
  address: string;
  contact: string;
  signatoryName: string;
  signatoryTitle: string;
  issuingOffice: string;
  grantingText: string;
  requirements: { name: string; status: 'Verified' | 'Cleared' | 'Approved' }[];
  specificDetails: { label: string; value: string }[];
}

const DEFAULT_APPROVED_RECORDS: ApprovedPermitRecord[] = [
  {
    id: 'BP-2025-00044',
    businessName: 'XYZ Superstore',
    applicant: 'Jason Taccad',
    permitType: 'Business Permit',
    category: 'business',
    status: 'Approved & Signed',
    dateApproved: 'Oct 26, 2026',
    validUntil: 'December 31, 2026',
    assessmentFee: 7200.00,
    officialReceiptNo: 'OR-882910-2026',
    address: '22 Rizal St, Barangay San Isidro, Laguna, Philippines',
    contact: '+63 918 333 4444',
    signatoryName: 'Engr. Santos',
    signatoryTitle: 'Head, Business Permits & Licensing Office (BPLO)',
    issuingOffice: 'BUSINESS PERMITS & LICENSING OFFICE (BPLO) • OFFICE OF THE MAYOR',
    grantingText: 'to operate a CONVENIENCE RETAIL STORE / GENERAL MERCHANDISE located at 22 Rizal St, Barangay San Isidro, Laguna. All legal requirements, zoning clearances, and municipal ordinances have been duly satisfied.',
    specificDetails: [
      { label: 'Line of Business', value: 'Retail Trade & Convenience Goods' },
      { label: 'Assessment Fee Paid', value: '₱7,200.00 (PAID • OR-882910)' },
      { label: 'Zoning Classification', value: 'C-2 Commercial Zone (Complied)' },
      { label: 'Tax Year', value: 'Calendar Year 2026' }
    ],
    requirements: [
      { name: 'DTI Certificate of Registration', status: 'Verified' },
      { name: 'Barangay Business Clearance (San Isidro)', status: 'Verified' },
      { name: 'Bureau of Fire Protection Safety (FSIC)', status: 'Cleared' },
      { name: 'City Health Sanitary & Food Safety Permit', status: 'Approved' }
    ]
  },
  {
    id: 'BR-2025-00033',
    businessName: 'Dela Cruz Trading',
    applicant: 'Juan Dela Cruz',
    permitType: 'Barangay Clearance',
    category: 'barangay',
    status: 'Approved & Issued',
    dateApproved: 'Oct 24, 2026',
    validUntil: 'December 31, 2026',
    assessmentFee: 500.00,
    officialReceiptNo: 'BCR-55419-2026',
    address: 'Zone 2, Barangay Poblacion, Laguna, Philippines',
    contact: '+63 919 999 0000',
    signatoryName: 'Hon. Roberto Gomez',
    signatoryTitle: 'Punong Barangay / Licensing Authority',
    issuingOffice: 'BARANGAY POBLACION • OFFICE OF THE PUNONG BARANGAY',
    grantingText: 'This certifies that DELA CRUZ TRADING, owned and represented by JUAN DELA CRUZ, has satisfactorily complied with all barangay clearances, community tax assessments, and neighborhood record checks for Commercial Operations.',
    specificDetails: [
      { label: 'Barangay Jurisdiction', value: 'Zone 2, Barangay Poblacion, Laguna' },
      { label: 'Community Tax Cert (Cedula)', value: 'CTC-2026-881920 (Paid)' },
      { label: 'Clearance Purpose', value: 'Commercial Business Operation' },
      { label: 'Clearance Fee', value: '₱500.00 (PAID • Official)' }
    ],
    requirements: [
      { name: 'Proof of Residency (Meralco Utility Bill)', status: 'Verified' },
      { name: 'Community Tax Certificate (Cedula 2026)', status: 'Verified' },
      { name: 'Philippine National ID Card (PSA Verified)', status: 'Verified' },
      { name: 'Barangay Neighborhood Inspection & Record Check', status: 'Cleared' }
    ]
  },
  {
    id: 'FT-2025-00078',
    businessName: 'XYZ Transport Co.',
    applicant: 'Roberto Valdez',
    permitType: 'Franchise & Transport Permit',
    category: 'transport',
    status: 'Approved & Signed',
    dateApproved: 'Oct 22, 2026',
    validUntil: 'October 22, 2027',
    assessmentFee: 3800.00,
    officialReceiptNo: 'MTFRB-90218-2026',
    address: 'National Highway Terminal, Laguna, Philippines',
    contact: '+63 917 777 8888',
    signatoryName: 'Officer Valdez',
    signatoryTitle: 'Chairperson, Municipal Franchising & Regulatory Board (MTFRB)',
    issuingOffice: 'MUNICIPAL TRANSPORT & FRANCHISING REGULATORY BOARD (MTFRB)',
    grantingText: 'A Special Public Convenience Franchise is hereby conferred to XYZ TRANSPORT CO. (Authorized Operator: Roberto Valdez) authorizing commercial passenger transport operation for an approved fleet of EIGHT (8) PUBLIC UTILITY UNITS.',
    specificDetails: [
      { label: 'Authorized Route', value: 'Novaliches - QC Hall Loop' },
      { label: 'Authorized Fleet Size', value: '8 Public Utility Units (PUJ)' },
      { label: 'LTFRB Case Reference', value: 'LTFRB-IV-2024-0918 (Valid)' },
      { label: 'Franchise Regulatory Fee', value: '₱3,800.00 (PAID)' }
    ],
    requirements: [
      { name: 'LTFRB Certificate of Public Convenience (CPC)', status: 'Verified' },
      { name: 'LGU Vehicle Roadworthiness & Emission Check (8 Units)', status: 'Cleared' },
      { name: 'LTO Official Receipts & Certificate of Registration', status: 'Verified' },
      { name: 'Passenger Accident Insurance Coverage (PAMI)', status: 'Approved' }
    ]
  },
  {
    id: 'BC-2025-00125',
    businessName: '2-Storey Residential House',
    applicant: 'Engr. D. Ramos',
    permitType: 'Building Permit',
    category: 'building',
    status: 'Approved & Signed',
    dateApproved: 'Oct 20, 2026',
    validUntil: 'October 20, 2027',
    assessmentFee: 8500.00,
    officialReceiptNo: 'OBO-33418-2026',
    address: 'Emerald Hills Subdivision, Laguna, Philippines',
    contact: '+63 920 555 6666',
    signatoryName: 'Arch. Mendoza',
    signatoryTitle: 'City Building Official, Office of the Building Official (OBO)',
    issuingOffice: 'OFFICE OF THE BUILDING OFFICIAL (OBO) • CITY ENGINEERING OFFICE',
    grantingText: 'Building Permit is hereby granted to ENGR. D. RAMOS for the proposed construction of a 2-STOREY RESIDENTIAL UNIT (Total Floor Area: 180.50 sq.m.) having complied with all structural, electrical, and architectural provisions of the National Building Code (PD 1096).',
    specificDetails: [
      { label: 'Project Type', value: 'Residential 2-Storey Construction' },
      { label: 'Total Floor Area', value: '180.50 sq. meters' },
      { label: 'Building Code Compliance', value: 'PD 1096 Code Cleared' },
      { label: 'Permit Assessment Fee', value: '₱8,500.00 (PAID • OBO)' }
    ],
    requirements: [
      { name: 'Architectural Blueprint & Specifications', status: 'Approved' },
      { name: 'Structural Engineering Plan & Computation', status: 'Cleared' },
      { name: 'Sanitary & Electrical Engineering Plans', status: 'Verified' },
      { name: 'Certified True Copy of Transfer Certificate of Title', status: 'Verified' }
    ]
  }
];

export const IntelligentApprovalDashboard: React.FC<IntelligentApprovalDashboardProps> = ({
  applications
}) => {
  // Merge live applications from props if they are marked Approved
  const approvedList: ApprovedPermitRecord[] = useMemo(() => {
    const list = [...DEFAULT_APPROVED_RECORDS];

    if (applications && applications.length > 0) {
      applications.forEach(app => {
        if (app.status === 'Approved' && !list.some(r => r.id === app.id)) {
          const category = (app.category as any) || 'business';
          list.push({
            id: app.id,
            businessName: app.businessName || app.applicant || 'Approved Entity',
            applicant: app.applicant || 'Citizen Applicant',
            permitType: app.type || 'Municipal Permit',
            category: category,
            status: 'Approved & Signed',
            dateApproved: app.date || 'Today',
            validUntil: 'December 31, 2026',
            assessmentFee: app.assessmentFee || 4500.00,
            officialReceiptNo: `OR-${Math.floor(100000 + Math.random() * 900000)}-2026`,
            address: app.address || 'Poblacion District, Laguna, Philippines',
            contact: app.contact || '+63 917 000 0000',
            signatoryName: 'LGU Licensing Authority',
            signatoryTitle: 'Official Licensing & Permitting Officer',
            issuingOffice: 'LOCAL GOVERNMENT LICENSING & REGULATORY AUTHORITY',
            grantingText: `Official Municipal Permit granted to ${app.businessName || app.applicant}. All regulatory requirements have been verified and cleared by the local government authority.`,
            specificDetails: [
              { label: 'Permit Type', value: app.type || 'Municipal Permit' },
              { label: 'Assessment Fee', value: `₱${(app.assessmentFee || 4500).toLocaleString()}.00 (PAID)` },
              { label: 'Registered Address', value: app.address || 'Laguna, Philippines' }
            ],
            requirements: [
              { name: 'Primary Registration Requirement', status: 'Verified' },
              { name: 'Municipal Clearance', status: 'Cleared' },
              { name: 'Compliance Review', status: 'Approved' }
            ]
          });
        }
      });
    }

    return list;
  }, [applications]);

  // Selected approved permit (null initially so admin chooses who to click)
  const [selectedPermitId, setSelectedPermitId] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'business' | 'building' | 'transport' | 'barangay'>('All');

  // Toast Action Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filtered Approved Queue
  const filteredQueue = useMemo(() => {
    return approvedList.filter(record => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        record.businessName.toLowerCase().includes(q) ||
        record.applicant.toLowerCase().includes(q) ||
        record.id.toLowerCase().includes(q) ||
        record.permitType.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (categoryFilter !== 'All') {
        return record.category === categoryFilter;
      }
      return true;
    });
  }, [approvedList, searchQuery, categoryFilter]);

  // Current Selected Approved Record
  const selectedRecord = useMemo(() => {
    if (!selectedPermitId) return null;
    return approvedList.find(r => r.id === selectedPermitId) || null;
  }, [approvedList, selectedPermitId]);

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'business':
        return { label: 'Business', icon: Building, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800' };
      case 'building':
        return { label: 'Building', icon: HardHat, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800' };
      case 'transport':
        return { label: 'Transport', icon: Bus, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' };
      case 'barangay':
      default:
        return { label: 'Barangay', icon: Landmark, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-300 border-sky-200 dark:border-sky-800' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 animate-slideDown">
          <CheckCircle2 size={16} className="text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              Approved Permits Hub
            </h1>
            <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full flex items-center space-x-1 border border-emerald-200 dark:border-emerald-800">
              <BadgeCheck size={11} className="mr-0.5 text-emerald-600 dark:text-emerald-400" />
              <span>{approvedList.length} Total Approved Permits</span>
            </span>
            <span className="bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-[10px] px-2.5 py-0.5 rounded-full flex items-center space-x-1 border border-blue-200 dark:border-blue-800">
              <ShieldCheck size={11} className="mr-0.5 text-blue-600 dark:text-blue-400" />
              <span>Cryptographic QR Verified</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Central repository of officially approved municipal permits, licenses, and clearances. Select an approved record to inspect certificate validity, QR code, and print official documents.
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* MASTER-DETAIL SPLIT SCREEN LAYOUT */}
      {/* Kaliwang Panel (30% / 4 cols) + Kanang Panel (70% / 8 cols) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* KALIWA (30% - Approved Queue) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            {/* Header & Counter */}
            <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <FileCheck size={16} className="text-emerald-600" />
                <h2 className="font-black text-slate-900 dark:text-white text-xs tracking-tight uppercase">
                  Approved Queue
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {filteredQueue.length} Records
              </span>
            </div>

            {/* Search Input Bar */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search approved permit, ID..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1 text-[11px]">
              {(['All', 'business', 'building', 'transport', 'barangay'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setCategoryFilter(tab)}
                  className={`px-2.5 py-1 rounded-xl font-bold transition-all cursor-pointer capitalize ${
                    categoryFilter === tab
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab === 'All' ? `All (${approvedList.length})` : tab}
                </button>
              ))}
            </div>

            {/* Scrollable List of Approved Cards */}
            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {filteredQueue.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/40 rounded-2xl">
                  No approved permits found matching your search.
                </div>
              ) : (
                filteredQueue.map(item => {
                  const isSelected = selectedRecord?.id === item.id;
                  const catBadge = getCategoryBadge(item.category);
                  const CatIcon = catBadge.icon;

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedPermitId(item.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                        isSelected
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-500 dark:border-emerald-500 shadow-sm ring-1 ring-emerald-500/30'
                          : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {/* Left Selection Marker */}
                      {isSelected && (
                        <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-emerald-600 rounded-full" />
                      )}

                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1.5">
                            <span className={`p-1 rounded-md border text-[10px] ${catBadge.color}`}>
                              <CatIcon size={12} />
                            </span>
                            <p className="font-extrabold text-slate-900 dark:text-white text-xs leading-snug">
                              {item.businessName}
                            </p>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.permitType} • <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{item.id}</span>
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Owner / Operator: <strong className="text-slate-600 dark:text-slate-300">{item.applicant}</strong>
                          </p>
                        </div>

                        {/* Status Badge */}
                        <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex-shrink-0">
                          Approved
                        </span>
                      </div>

                      {/* Bottom row: Approval Date & Valid Until */}
                      <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="flex items-center space-x-1">
                          <CheckCircle2 size={11} className="text-emerald-500" />
                          <span>Approved: {item.dateApproved}</span>
                        </span>
                        <span className="text-slate-400 font-mono">Fee: ₱{item.assessmentFee.toLocaleString()}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* KANAN (70% - Official Approved Permit Preview) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-8 space-y-5">
          {!selectedRecord ? (
            /* Empty State: Hayaan ang admin mag-click bago magpakita */
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center shadow-sm flex flex-col items-center justify-center min-h-[520px] transition-colors space-y-4">
              <div className="w-20 h-20 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-900/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-inner">
                <BadgeCheck size={38} className="animate-pulse" />
              </div>

              <div className="max-w-md space-y-2">
                <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                  No Approved Permit Selected
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Select an approved permit from the <strong>Approved Queue</strong> on the left to inspect its official signed certificate, view cryptographic QR code, and print official regulatory releases.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center space-x-1.5">
                  <Layers size={13} className="text-emerald-500" />
                  <span>{filteredQueue.length} Approved Permits Available</span>
                </span>
              </div>

              <p className="text-[11px] text-slate-400 italic pt-1">
                Click any applicant in the list to begin verification.
              </p>
            </div>
          ) : (
            <>
              {/* Header Profile Card for Selected Approved Permit */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {selectedRecord.permitType}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                      Control No: <strong className="text-slate-800 dark:text-slate-100">{selectedRecord.id}</strong>
                    </span>
                  </div>

                  <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    <span>{selectedRecord.status}</span>
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                    {selectedRecord.businessName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Taxpayer / Authorized Operator: <strong className="text-slate-800 dark:text-slate-200">{selectedRecord.applicant}</strong> • Issued On: <strong>{selectedRecord.dateApproved}</strong>
                  </p>
                </div>
              </div>

              {/* Official Digital Certificate Canvas */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
                {/* Certificate Top Security Header */}
                <div className="bg-slate-50 dark:bg-slate-800/60 p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck size={18} className="text-emerald-600" />
                    <span className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                      Official Local Government Municipal Permit
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">
                    SECURITY HASH: SHA256-VALIDATED-AUTHENTIC
                  </span>
                </div>

                {/* Certificate Body Container */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Municipal Seals & National Heading */}
                  <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-black text-lg shadow-md">
                        QC
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          Republic of the Philippines
                        </p>
                        <p className="font-extrabold text-slate-900 dark:text-white text-xs">
                          PROVINCE OF LAGUNA • MUNICIPAL GOVERNMENT
                        </p>
                        <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">
                          {selectedRecord.issuingOffice}
                        </p>
                      </div>
                    </div>

                    {/* QR Code Authenticator Block */}
                    <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col items-center space-y-1">
                      <div className="w-16 h-16 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        <QrCode size={48} className="text-slate-900 dark:text-white" />
                      </div>
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-tighter">
                        Scan to Authenticate
                      </span>
                    </div>
                  </div>

                  {/* Granting Legal Clause */}
                  <div className="space-y-2 text-xs">
                    <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">
                      PERMIT / CLEARANCE CONFERRED:
                    </p>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-sm bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                      {selectedRecord.grantingText}
                    </p>
                  </div>

                  {/* Specific Key Parameters Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedRecord.specificDetails.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 space-y-0.5"
                      >
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{item.label}</span>
                        <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200 font-mono">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Digital Signature Box */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <div className="text-right space-y-1 max-w-xs">
                      <div className="inline-flex items-center space-x-1 text-emerald-600 text-[10px] font-bold">
                        <CheckCircle2 size={12} />
                        <span>Signed with Municipal Cryptographic Stamp</span>
                      </div>
                      <p className="text-xs font-black text-slate-900 dark:text-white uppercase">
                        {selectedRecord.signatoryName}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        {selectedRecord.signatoryTitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Regulatory Clearance Checklist Strip */}
                <div className="bg-slate-50 dark:bg-slate-800/40 p-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                    Regulatory Compliance & Verification Checklist
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {selectedRecord.requirements.map((req, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px]"
                      >
                        <span className="text-slate-700 dark:text-slate-300 font-medium truncate pr-2">
                          {req.name}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex-shrink-0">
                          {req.status} ✓
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  Ref: <strong className="font-mono text-slate-800 dark:text-slate-200">{selectedRecord.id}</strong> • Official Receipt: <strong className="font-mono text-slate-800 dark:text-slate-200">{selectedRecord.officialReceiptNo}</strong>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => showToast(`Printed official certificate for ${selectedRecord.businessName}!`)}
                    className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>Print Official Permit</span>
                  </button>

                  <button
                    onClick={() => showToast(`Downloaded signed PDF with QR authenticator for ${selectedRecord.id}!`)}
                    className="py-2.5 px-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Download Signed PDF</span>
                  </button>

                  <button
                    onClick={() => showToast(`Digital copy dispatched to ${selectedRecord.applicant}'s registered email!`)}
                    className="py-2.5 px-3.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Send size={13} />
                    <span>Email Citizen Copy</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
