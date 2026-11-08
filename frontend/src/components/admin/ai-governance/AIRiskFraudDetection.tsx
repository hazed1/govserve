import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  FileWarning, 
  Eye, 
  XCircle, 
  Building2, 
  Building, 
  Bus, 
  ShieldCheck, 
  Download, 
  TrendingUp,
  Clock, 
  FileText, 
  FileCheck,
  ChevronDown, 
  ExternalLink,
  X,
  FileSpreadsheet,
  FileImage,
  Fingerprint,
  ZoomIn,
  ShieldQuestion,
  Layers
} from 'lucide-react';
import { ApplicationItem } from '../../../types';

interface AIRiskFraudDetectionProps {
  applications?: ApplicationItem[];
  onNavigateToTab?: (tab: string) => void;
}

export interface SubmittedDocument {
  id: string;
  name: string;
  type: string;
  fileFormat: 'pdf' | 'img';
  size: string;
  status: 'flagged' | 'verified';
  anomalyNote?: string;
  forensicHighlight?: {
    region: string;
    details: string;
    confidence: number;
  };
}

interface FlaggedRecord {
  id: string;
  applicant: string;
  businessOrProject: string;
  type: 'Business Permit' | 'Building Permit' | 'Franchise Permit';
  category: 'business' | 'building' | 'transport';
  riskScore: number;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  anomalyType: string;
  anomalyDetails: string;
  uploadedAttachment: string;
  location: string;
  flaggedDate: string;
  status: 'Pending Review' | 'Confirmed Fraud' | 'Dismissed / Cleared';
  documents: SubmittedDocument[];
  evidenceChecks: {
    title: string;
    status: 'failed' | 'warning' | 'passed';
    details: string;
  }[];
}

const INITIAL_FLAGGED_RECORDS: FlaggedRecord[] = [
  {
    id: 'BP-2025-00045',
    applicant: 'ABC Trading / J. Dela Cruz',
    businessOrProject: 'ABC Trading & General Merchandise',
    type: 'Business Permit',
    category: 'business',
    riskScore: 88,
    riskLevel: 'HIGH',
    anomalyType: 'Digital Signature Inconsistency',
    anomalyDetails: 'Extracted signature on DTI Registration differs by 42% structural match against Government Valid ID.',
    uploadedAttachment: 'DTI_Registration_Cert.pdf & Valid_ID.jpg',
    location: 'Laguna Poblacion, District 1',
    flaggedDate: 'Today, 10:14 AM',
    status: 'Pending Review',
    documents: [
      {
        id: 'doc-1',
        name: 'Gov_Valid_ID.jpg',
        type: 'Government Issued ID (UMID)',
        fileFormat: 'img',
        size: '2.4 MB',
        status: 'flagged',
        anomalyNote: 'Baseline signature stroke profile extracted. Inconsistency found against DTI filing.',
        forensicHighlight: {
          region: 'Bottom Right Signature Field',
          details: 'Stroke curvature angular variance detected: 42% deviation from official specimen.',
          confidence: 88
        }
      },
      {
        id: 'doc-2',
        name: 'DTI_Registration_Cert.pdf',
        type: 'DTI Certificate of Business Name',
        fileFormat: 'pdf',
        size: '1.2 MB',
        status: 'flagged',
        anomalyNote: 'Signature does not match Government ID. Digital raster artifact detected.',
        forensicHighlight: {
          region: 'Authorized Signatory Box',
          details: 'Pixel interpolation indicates signature may have been digitally pasted over document background.',
          confidence: 94
        }
      },
      {
        id: 'doc-3',
        name: 'Barangay_Clearance_2025.pdf',
        type: 'Barangay Business Clearance',
        fileFormat: 'pdf',
        size: '850 KB',
        status: 'verified',
        anomalyNote: 'Official barangay seal and registry number authenticated.'
      },
      {
        id: 'doc-4',
        name: 'Lease_Contract_Notarized.pdf',
        type: 'Contract of Commercial Lease',
        fileFormat: 'pdf',
        size: '3.4 MB',
        status: 'verified',
        anomalyNote: 'Notarial registry confirmed with regional trial court records.'
      }
    ],
    evidenceChecks: [
      { title: 'Signature Curvature Match', status: 'failed', details: 'Stroke geometry differs by 42% vs uploaded Unified Multi-Purpose ID' },
      { title: 'Notary Document Age Gap', status: 'warning', details: 'Lease contract notary seal dated 3 years prior to DTI registration' },
      { title: 'LGU Tax Registry Cross-Check', status: 'passed', details: 'DTI Registration number active and recognized in national database' }
    ]
  },
  {
    id: 'BLD-2025-00103',
    applicant: 'Apex Supply Chain Logistics',
    businessOrProject: 'Cold Storage Distribution Warehouse',
    type: 'Building Permit',
    category: 'building',
    riskScore: 94,
    riskLevel: 'CRITICAL',
    anomalyType: 'Recycled Structural Blueprint Stamp',
    anomalyDetails: 'Seismic dead-load calculation sheet matches previously rejected project in Caloocan flood zone.',
    uploadedAttachment: 'Structural_Blueprint_S1.pdf (Civil Plan)',
    location: 'Industrial Eco-Zone, San Isidro',
    flaggedDate: 'Yesterday, 04:30 PM',
    status: 'Pending Review',
    documents: [
      {
        id: 'doc-bld-1',
        name: 'Structural_Blueprint_S1.pdf',
        type: 'Structural Blueprint & Computations',
        fileFormat: 'pdf',
        size: '14.8 MB',
        status: 'flagged',
        anomalyNote: 'Seismic sheet matches 2024 rejected warehouse application hash identical down to 99.1%.',
        forensicHighlight: {
          region: 'Sheet S-1: Seismic Dead Load Matrix',
          details: 'Exact byte duplicate of previously denied structural filing (BLD-2024-00892).',
          confidence: 97
        }
      },
      {
        id: 'doc-bld-2',
        name: 'Civil_Engineer_PRC_Seal.jpg',
        type: 'Professional Dry Seal & Signature',
        fileFormat: 'img',
        size: '1.6 MB',
        status: 'flagged',
        anomalyNote: 'Dry seal hash matches blacklisted signature stamp registry.',
        forensicHighlight: {
          region: 'PRC License Stamp',
          details: 'License number active but embossed seal contour matches cloned vector stencil.',
          confidence: 92
        }
      },
      {
        id: 'doc-bld-3',
        name: 'Architectural_Plan_A1.pdf',
        type: 'Architectural Working Drawings',
        fileFormat: 'pdf',
        size: '8.2 MB',
        status: 'verified',
        anomalyNote: 'Compliant with National Building Code (PD 1096).'
      },
      {
        id: 'doc-bld-4',
        name: 'Barangay_Construction_Clearance.pdf',
        type: 'Barangay Construction Clearance',
        fileFormat: 'pdf',
        size: '620 KB',
        status: 'verified',
        anomalyNote: 'Barangay clearance verified with official QR registry.'
      }
    ],
    evidenceChecks: [
      { title: 'Civil Engineer PRC Dry Seal', status: 'failed', details: 'Digital hash of PRC dry seal duplicated across 3 separate municipality filings' },
      { title: 'Fire Safety Code Compliance', status: 'warning', details: 'Emergency exit width calculation below NFPA 101 standards' },
      { title: 'Barangay Construction Clearance', status: 'passed', details: 'Barangay clearance verified with official QR registry' }
    ]
  },
  {
    id: 'FT-2025-00078',
    applicant: 'XYZ Transport Co. / E. Ramos',
    businessOrProject: 'Route Unit 14B Commuter Fleet',
    type: 'Franchise Permit',
    category: 'transport',
    riskScore: 76,
    riskLevel: 'MODERATE',
    anomalyType: 'LTO OR/CR Chassis Duplicate',
    anomalyDetails: 'Motor chassis number 4A91-88491 registered simultaneously to active tricycle unit in Brgy. Commonwealth.',
    uploadedAttachment: 'LTO_Official_Receipt_ORCR.pdf',
    location: 'Poblacion - San Antonio Route',
    flaggedDate: 'Nov 6, 2026',
    status: 'Pending Review',
    documents: [
      {
        id: 'doc-ft-1',
        name: 'LTO_Official_Receipt_ORCR.pdf',
        type: 'LTO Certificate of Registration & Official Receipt',
        fileFormat: 'pdf',
        size: '2.1 MB',
        status: 'flagged',
        anomalyNote: 'Chassis #4A91-88491 registered to existing active franchise FT-2023-0912.',
        forensicHighlight: {
          region: 'Chassis & Engine Serial Section',
          details: 'Serial mismatch against LTO centralized franchise inventory.',
          confidence: 89
        }
      },
      {
        id: 'doc-ft-2',
        name: 'TODA_Route_Clearance.pdf',
        type: 'TODA Association Endorsement',
        fileFormat: 'pdf',
        size: '780 KB',
        status: 'flagged',
        anomalyNote: 'Target Route 14B has exceeded maximum municipal quota of 25 units.',
        forensicHighlight: {
          region: 'Route Endorsement Section',
          details: 'Municipal quota ceiling reached (25/25 units currently operating).',
          confidence: 85
        }
      },
      {
        id: 'doc-ft-3',
        name: 'Driver_License_Professional.jpg',
        type: 'Professional Driver’s License',
        fileFormat: 'img',
        size: '1.3 MB',
        status: 'verified',
        anomalyNote: 'LTO database check: License valid and active, 0 demerit points.'
      },
      {
        id: 'doc-ft-4',
        name: 'Tricycle_Unit_Front_Side.jpg',
        type: 'Tricycle Unit Inspection Photos',
        fileFormat: 'img',
        size: '3.2 MB',
        status: 'verified',
        anomalyNote: 'Unit colorway and sidecar dimensions comply with municipal ordinance.'
      }
    ],
    evidenceChecks: [
      { title: 'LTO Database Chassis Query', status: 'failed', details: 'Chassis serial number currently tied to existing valid municipal franchise' },
      { title: 'Route Saturation Index', status: 'warning', details: 'Target route 14B has exceeded maximum authorized fleet quota (25/25 units)' },
      { title: 'Operator NBI Clearance', status: 'passed', details: 'Operator record cleared with no criminal or boundary dispute flags' }
    ]
  },
  {
    id: 'BP-2025-00031',
    applicant: 'Metro Star Mart Inc.',
    businessOrProject: 'Metro Star Grocery Branch 2',
    type: 'Business Permit',
    category: 'business',
    riskScore: 32,
    riskLevel: 'LOW',
    anomalyType: 'Low Resolution Scan Warning',
    anomalyDetails: 'Barangay clearance document was slightly skewed (12° tilt) but OCR verified valid barangay watermark.',
    uploadedAttachment: 'Barangay_Clearance_Watermark.png',
    location: 'National Highway, San Isidro',
    flaggedDate: 'Nov 5, 2026',
    status: 'Dismissed / Cleared',
    documents: [
      {
        id: 'doc-bp2-1',
        name: 'Barangay_Clearance_Watermark.png',
        type: 'Barangay Business Clearance',
        fileFormat: 'img',
        size: '950 KB',
        status: 'verified',
        anomalyNote: 'Resolved: 12° optical tilt auto-corrected. Official watermark verified.'
      },
      {
        id: 'doc-bp2-2',
        name: 'DTI_Registration_Cert.pdf',
        type: 'DTI Certificate of Registration',
        fileFormat: 'pdf',
        size: '1.3 MB',
        status: 'verified',
        anomalyNote: 'Active and verified in national trade registry.'
      },
      {
        id: 'doc-bp2-3',
        name: 'Valid_UMID_ID.jpg',
        type: 'Government Issued ID (UMID)',
        fileFormat: 'img',
        size: '2.1 MB',
        status: 'verified',
        anomalyNote: 'Biometric and signature match confirmed.'
      },
      {
        id: 'doc-bp2-4',
        name: 'Tax_Declaration_Property.pdf',
        type: 'Real Property Tax Receipt (2026)',
        fileFormat: 'pdf',
        size: '3.8 MB',
        status: 'verified',
        anomalyNote: 'Current fiscal year tax dues cleared.'
      }
    ],
    evidenceChecks: [
      { title: 'Resolution & DPI Check', status: 'warning', details: 'Scanned document below 200 DPI recommended threshold' },
      { title: 'Watermark Authenticity', status: 'passed', details: 'Official LGU holographic emblem verified' },
      { title: 'CTC Tax Certificate Matching', status: 'passed', details: 'Community Tax Certificate valid for fiscal year 2026' }
    ]
  }
];

export const AIRiskFraudDetection: React.FC<AIRiskFraudDetectionProps> = () => {
  const [filterType, setFilterType] = useState<string>('All');
  const [timeFilter, setTimeFilter] = useState<string>('All Time');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [records, setRecords] = useState<FlaggedRecord[]>(INITIAL_FLAGGED_RECORDS);
  const [selectedRecord, setSelectedRecord] = useState<FlaggedRecord | null>(INITIAL_FLAGGED_RECORDS[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<SubmittedDocument | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    if (previewDoc) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewDoc]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredRecords = records.filter(rec => {
    const matchesFilter = filterType === 'All' || rec.category === filterType;
    const matchesSearch = 
      rec.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.businessOrProject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.anomalyType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleUpdateStatus = (id: string, newStatus: 'Confirmed Fraud' | 'Dismissed / Cleared') => {
    setRecords(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    if (selectedRecord && selectedRecord.id === id) {
      setSelectedRecord(prev => prev ? { ...prev, status: newStatus } : null);
    }
    showToast(`Application ${id} status updated to: ${newStatus}`);
  };

  const criticalCount = records.filter(r => r.riskLevel === 'CRITICAL' && r.status === 'Pending Review').length;
  const moderateCount = records.filter(r => (r.riskLevel === 'HIGH' || r.riskLevel === 'MODERATE') && r.status === 'Pending Review').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2 text-xs">
          <ShieldAlert size={16} className="text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Bar (Matching Reference Picture Style) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            AI Smart Risk & Fraud Detection
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time multimodal forensic scan inspecting submitted documents across Business, Building, and Transport permits.
          </p>
        </div>

        {/* Right Header Controls: Time Filter Dropdown & Export Button */}
        <div className="flex items-center space-x-2.5 self-start sm:self-center">
          <div className="relative">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="appearance-none bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-xl pl-3.5 pr-8 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-xs"
            >
              <option value="All Time">All Time</option>
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <button 
            onClick={() => showToast('Exporting Forensic Audit Report to CSV...')}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Stat / KPI Cards (Proportions Exactly Like Reference Picture) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Critical Risk Flags */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Critical Risk Flags
            </p>
            <div className="w-8 h-8 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/40 flex items-center justify-center">
              <ShieldAlert size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            {criticalCount}
          </p>
          <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium mt-1">
            Immediate freeze required
          </p>
        </div>

        {/* Card 2: Moderate Suspicions */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Moderate Suspicions
            </p>
            <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 flex items-center justify-center">
              <Clock size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            {moderateCount}
          </p>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-1">
            Under investigation
          </p>
        </div>

        {/* Card 3: Clean Scan Rate */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Clean Scan Rate
            </p>
            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center">
              <TrendingUp size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
            98.4%
          </p>
          <p className="text-[11px] text-slate-400 font-medium mt-1">
            Passed forensic checks
          </p>
        </div>

        {/* Card 4: Documents Scanned */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Documents Scanned
            </p>
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center">
              <FileCheck size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            184 Files
          </p>
          <p className="text-[11px] text-slate-400 font-medium mt-1">
            Cross-department uploads verified
          </p>
        </div>
      </div>

      {/* Main Section: Compact 2-Column Investigation Console */}
      <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs p-5 space-y-4">
        
        {/* Sub-header inside main container */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Flagged Applications by Department
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cross-department queue of records requiring administrative review or freeze
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {filteredRecords.length} Flagged Cases
            </span>
          </div>
        </div>

        {/* Search & Filter Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ID, applicant, or anomaly..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center space-x-1 text-xs">
            {[
              { id: 'All', label: 'All Permits' },
              { id: 'business', label: 'Business' },
              { id: 'building', label: 'Building' },
              { id: 'transport', label: 'Transport' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterType(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filterType === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Split: List on Left, Forensic Desk on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 items-start">
          
          {/* Left List Column */}
          <div className="lg:col-span-6 space-y-2.5">
            {filteredRecords.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                No flagged records matching your search.
              </div>
            ) : (
              filteredRecords.map(rec => {
                const isSelected = selectedRecord?.id === rec.id;
                return (
                  <div
                    key={rec.id}
                    onClick={() => setSelectedRecord(rec)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-400 dark:border-blue-800 shadow-xs'
                        : 'bg-slate-50/60 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        {rec.category === 'business' ? (
                          <span className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
                            <Building2 size={14} />
                          </span>
                        ) : rec.category === 'building' ? (
                          <span className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400">
                            <Building size={14} />
                          </span>
                        ) : (
                          <span className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
                            <Bus size={14} />
                          </span>
                        )}
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          {rec.id}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          • {rec.type}
                        </span>
                      </div>

                      {/* Risk score badge */}
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        rec.riskLevel === 'CRITICAL'
                          ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-900'
                          : rec.riskLevel === 'HIGH'
                          ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-900'
                          : 'bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-900'
                      }`}>
                        {rec.riskScore}% Risk
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-2">
                      {rec.businessOrProject}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                      <span className="flex items-center space-x-1 text-rose-600 dark:text-rose-400 font-medium">
                        <AlertTriangle size={12} className="shrink-0" />
                        <span className="truncate max-w-[220px]">{rec.anomalyType}</span>
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        rec.status === 'Confirmed Fraud'
                          ? 'bg-rose-600 text-white'
                          : rec.status === 'Dismissed / Cleared'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        {rec.status}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Investigation Column */}
          <div className="lg:col-span-6">
            {selectedRecord ? (
              <div className="p-4 bg-slate-50/70 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
                
                {/* Header info */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Forensic Desk Investigation
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {selectedRecord.id} • {selectedRecord.type}
                    </h3>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    selectedRecord.riskLevel === 'CRITICAL'
                      ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 border border-rose-300 dark:border-rose-900'
                      : 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border border-amber-300 dark:border-amber-900'
                  }`}>
                    {selectedRecord.riskLevel} PRIORITY
                  </span>
                </div>

                {/* Primary Forensic Anomaly Box */}
                <div className="p-3.5 bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-rose-700 dark:text-rose-300 font-bold text-xs">
                    <FileWarning size={14} className="shrink-0" />
                    <span>{selectedRecord.anomalyType}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedRecord.anomalyDetails}
                  </p>
                  <p className="text-[10px] text-slate-400 pt-1 font-mono">
                    Model: Multimodal Vision OCR • Flagged: {selectedRecord.flaggedDate}
                  </p>
                </div>

                {/* Application Metadata Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-white dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800/60">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Applicant / Owner</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedRecord.applicant}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Location / Jurisdiction</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedRecord.location}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60">
                    <span className="text-[10px] text-slate-400 block font-medium">Permit Classification</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedRecord.type}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60">
                    <span className="text-[10px] text-slate-400 block font-medium">Files In Dossier</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400 flex items-center space-x-1">
                      <span>{selectedRecord.documents.length} Submitted Files</span>
                      <span className="text-[10px] text-rose-500 font-bold">
                        ({selectedRecord.documents.filter(d => d.status === 'flagged').length} Flagged)
                      </span>
                    </span>
                  </div>
                </div>

                {/* Submitted Applicant Dossier (All Uploaded Documents) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase text-slate-400 tracking-wider flex items-center space-x-1.5">
                        <Layers size={13} className="text-blue-500" />
                        <span>Submitted Documents Dossier ({selectedRecord.documents.length})</span>
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        All files uploaded by applicant. Click "Inspect" to view OCR forensic heatmaps.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                      Auto-OCR Scanned
                    </span>
                  </div>

                  <div className="space-y-2">
                    {selectedRecord.documents.map((doc) => {
                      const isFlagged = doc.status === 'flagged';
                      return (
                        <div
                          key={doc.id}
                          className={`p-2.5 rounded-xl border transition-all text-xs flex items-center justify-between gap-3 ${
                            isFlagged
                              ? 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'
                              : 'bg-white dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/70 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-start space-x-2.5 min-w-0">
                            <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                              isFlagged
                                ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400'
                                : 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400'
                            }`}>
                              {doc.fileFormat === 'img' ? <FileImage size={15} /> : <FileText size={15} />}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center space-x-1.5">
                                <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs truncate max-w-[200px] sm:max-w-[240px]">
                                  {doc.name}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  {doc.size}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[260px] sm:max-w-[320px]">
                                {doc.type}
                              </p>
                              {doc.anomalyNote && (
                                <p className={`text-[10px] mt-0.5 font-medium line-clamp-1 ${
                                  isFlagged ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                                }`}>
                                  {isFlagged ? `⚠️ ${doc.anomalyNote}` : `✓ ${doc.anomalyNote}`}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              isFlagged
                                ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                                : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                            }`}>
                              {isFlagged ? 'Flagged' : 'Verified'}
                            </span>
                            <button
                              onClick={() => setPreviewDoc(doc)}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center space-x-1 cursor-pointer transition-colors ${
                                isFlagged
                                  ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                              }`}
                              title={`Inspect ${doc.name}`}
                            >
                              <Eye size={12} />
                              <span>Inspect</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Evidence Checks Breakdown */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                    AI Evidence Scan Breakdown
                  </p>
                  <div className="space-y-1.5">
                    {selectedRecord.evidenceChecks.map((chk, idx) => (
                      <div 
                        key={idx}
                        className="p-2.5 bg-white dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/70 rounded-xl flex items-start space-x-2 text-xs"
                      >
                        {chk.status === 'failed' ? (
                          <XCircle size={15} className="text-rose-500 shrink-0 mt-0.5" />
                        ) : chk.status === 'warning' ? (
                          <AlertTriangle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5">
                          <p className="font-semibold text-slate-800 dark:text-slate-200 text-xs">
                            {chk.title}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                            {chk.details}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Admin Actions */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Administrative Action
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleUpdateStatus(selectedRecord.id, 'Confirmed Fraud')}
                      className="py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <XCircle size={14} />
                      <span>Confirm Fraud & Freeze</span>
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedRecord.id, 'Dismissed / Cleared')}
                      className="py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <CheckCircle2 size={14} />
                      <span>Clear Anomaly (Genuine)</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                Select an application from the queue to view forensic details.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Interactive Forensic Document Inspection Modal (Rendered at Root Portal with max z-index) */}
      {previewDoc && createPortal(
        <div 
          onClick={() => setPreviewDoc(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div 
            className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-xl ${
                  previewDoc.status === 'flagged'
                    ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 border border-rose-300 dark:border-rose-900'
                    : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-900'
                }`}>
                  {previewDoc.fileFormat === 'img' ? <FileImage size={18} /> : <FileText size={18} />}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {previewDoc.name}
                    </h4>
                    <span className="text-xs font-mono text-slate-400">({previewDoc.size})</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {previewDoc.type} • Application {selectedRecord?.id}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                  previewDoc.status === 'flagged'
                    ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                    : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                }`}>
                  {previewDoc.status === 'flagged' ? '⚠️ Anomaly Flagged' : '✓ Authentic & Verified'}
                </span>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body: Document Preview Canvas */}
            <div className="p-5 overflow-y-auto space-y-4 max-h-[calc(90vh-140px)]">
              {/* Simulated Document Canvas */}
              <div className="relative rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-6 bg-slate-50/70 dark:bg-slate-950/80 min-h-[300px] flex flex-col justify-between overflow-hidden">
                
                {/* Document Top Bar */}
                <div className="text-center pb-4 border-b border-slate-200 dark:border-slate-800">
                  <p className="text-[10px] tracking-widest uppercase font-bold text-slate-400">
                    Republic of the Philippines • Local Government Unit
                  </p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {previewDoc.type.toUpperCase()}
                  </p>
                  <p className="text-[10px] font-mono text-slate-500">
                    Document Ref: {selectedRecord?.id}-{previewDoc.id.toUpperCase()} • Registered to {selectedRecord?.applicant}
                  </p>
                </div>

                {/* Simulated Content Lines */}
                <div className="my-6 space-y-3 px-4">
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
                    <span>ENTITY: {selectedRecord?.businessOrProject}</span>
                    <span>LOCATION: {selectedRecord?.location}</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-4/5"></div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>

                  {/* FORENSIC SCAN OVERLAY BOX */}
                  {previewDoc.status === 'flagged' && previewDoc.forensicHighlight ? (
                    <div className="mt-4 p-3.5 rounded-xl border-2 border-rose-500/80 bg-rose-500/10 relative animate-pulse">
                      <div className="flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400 mb-1">
                        <span className="flex items-center space-x-1.5">
                          <AlertTriangle size={14} />
                          <span>AI FORENSIC DETECTION REGION: {previewDoc.forensicHighlight.region}</span>
                        </span>
                        <span className="bg-rose-500 text-white px-2 py-0.5 rounded text-[10px]">
                          {previewDoc.forensicHighlight.confidence}% Confidence
                        </span>
                      </div>
                      <p className="text-xs text-rose-800 dark:text-rose-200 font-medium leading-relaxed">
                        {previewDoc.forensicHighlight.details}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-4 p-3.5 rounded-xl border border-emerald-500/50 bg-emerald-500/10 flex items-center space-x-3">
                      <CheckCircle2 size={24} className="text-emerald-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          AI Multimodal Verification Passed
                        </p>
                        <p className="text-[11px] text-emerald-800 dark:text-emerald-200">
                          {previewDoc.anomalyNote || 'Official digital seal, QR authentication, and layout verified against municipal records.'}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                </div>

                {/* Document Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 font-mono">
                  <span>SHA-256: e8b941...c82a1f</span>
                  <span>VISION-OCR v4.2 PRO</span>
                  <span>STATUS: {previewDoc.status.toUpperCase()}</span>
                </div>
              </div>

              {/* Analysis Explanation */}
              <div className="p-3.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <span className="font-bold text-slate-800 dark:text-slate-200 block">
                  Forensic Examiner Note:
                </span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {previewDoc.status === 'flagged' 
                    ? `This document was flagged by the multimodal anomaly neural network. You may freeze this application or clear the anomaly if an authorized municipal officer personally inspects the original wet-signed document.`
                    : `This file has met all optical and cryptographic requirements. No tampering or duplicate signatures were detected.`}
                </p>
              </div>
            </div>

            {/* Modal Footer (Cleaned: DL button removed, purely Close Inspection) */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end bg-slate-50 dark:bg-slate-900/60">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};
