import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  FileCheck2, 
  Search, 
  Download, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  UserCheck, 
  Bot,
  ExternalLink,
  ShieldCheck,
  Fingerprint,
  Eye,
  X,
  Building2,
  Building,
  Bus,
  FileText,
  ChevronDown,
  Lock,
  Layers,
  FileCode2,
  FileSpreadsheet
} from 'lucide-react';
import { ApplicationItem } from '../../../types';

interface AIAuditDecisionLogsProps {
  applications?: ApplicationItem[];
}

export interface InspectedDoc {
  name: string;
  type: string;
  status: 'passed' | 'warning' | 'flagged';
  note: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  refNo: string;
  permitType: 'Business Permit' | 'Building Permit' | 'Franchise Permit' | 'Barangay Clearance';
  category: 'business' | 'building' | 'transport' | 'barangay';
  applicant: string;
  actionTaken: 'AI Auto-Approved' | 'AI Flagged Deficiencies' | 'Manual Override by Admin' | 'Rejected by Policy';
  actor: string;
  confidenceRate: number;
  reasoning: string;
  hasManualOverride: boolean;
  sha256Hash: string;
  blockNumber: number;
  ipAddress: string;
  inspectedDocuments: InspectedDoc[];
  overrideDetails?: {
    officerName: string;
    officerId: string;
    role: string;
    overrideTimestamp: string;
    justification: string;
    legalBasis: string;
  };
}

const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'LOG-2026-0091',
    timestamp: 'Nov 8, 2026 • 10:14:22 AM',
    refNo: 'BP-2025-00045',
    permitType: 'Business Permit',
    category: 'business',
    applicant: 'ABC Trading & General Merchandise',
    actionTaken: 'Manual Override by Admin',
    actor: 'LGU Licensing Officer - M. Santos (ID: LGU-4412)',
    confidenceRate: 94.2,
    reasoning: 'AI originally flagged a 2% variance on declared store dimension. Officer reviewed notarized lease agreement and confirmed total usable space satisfies minimum safety zoning standards.',
    hasManualOverride: true,
    sha256Hash: 'a3f89c02d1847e709a31bc4028fa19cb81927361a9bc90123ef890214b891a21',
    blockNumber: 104928,
    ipAddress: '192.168.10.42 (Internal LGU Network)',
    inspectedDocuments: [
      { name: 'DTI_Registration_Cert.pdf', type: 'DTI Certificate', status: 'warning', note: 'Signatory field variance noted' },
      { name: 'Gov_Valid_ID.jpg', type: 'Government ID', status: 'warning', note: 'Signature curvature variance 42%' },
      { name: 'Lease_Contract_Notarized.pdf', type: 'Lease Contract', status: 'passed', note: 'Notary seal active and verified with RTC' },
      { name: 'Barangay_Clearance_2025.pdf', type: 'Barangay Clearance', status: 'passed', note: 'Verified with Barangay Poblacion database' }
    ],
    overrideDetails: {
      officerName: 'Maria Santos',
      officerId: 'LGU-4412',
      role: 'Senior Licensing Evaluator',
      overrideTimestamp: 'Nov 8, 2026 • 10:18:05 AM',
      justification: 'Physical physical inspection of original lease contract and notarized addendum confirmed commercial zoning compliance. Dimension variance falls within acceptable 3% threshold under Municipal Ordinance No. 2024-11.',
      legalBasis: 'LGU Permitting Code 2024, Sec. 14-B (Administrative Discretion & Physical Verification)'
    }
  },
  {
    id: 'LOG-2026-0090',
    timestamp: 'Nov 8, 2026 • 09:45:10 AM',
    refNo: 'BLD-2025-00101',
    permitType: 'Building Permit',
    category: 'building',
    applicant: 'Vertex Prime Real Estate Corp.',
    actionTaken: 'AI Auto-Approved',
    actor: 'System AI (Vision OCR v4.2 + NBCP Engine)',
    confidenceRate: 98.7,
    reasoning: 'All 6 National Building Code (PD 1096) engineering checklists validated. FSEC certificate cryptographically confirmed with BFP live database.',
    hasManualOverride: false,
    sha256Hash: '7b4e9102c98d4190ba329c4819aef0192847291038472190847109283e124abc',
    blockNumber: 104927,
    ipAddress: '10.0.4.18 (Autonomous AI Node 01)',
    inspectedDocuments: [
      { name: 'Architectural_Drawings_Complete.pdf', type: 'Architectural Plan', status: 'passed', note: 'Setbacks and lot occupancy comply with NBCP' },
      { name: 'Structural_Analysis_S1.pdf', type: 'Structural Plan', status: 'passed', note: 'Seismic and dead load matrix valid' },
      { name: 'BFP_Fire_Safety_Eval_Cert.pdf', type: 'FSEC Certificate', status: 'passed', note: 'Live API query: Authenticated by BFP' },
      { name: 'Sanitary_Plumbing_Plan.pdf', type: 'Sanitary Plan', status: 'passed', note: 'Waste management standards met' }
    ]
  },
  {
    id: 'LOG-2026-0089',
    timestamp: 'Nov 7, 2026 • 04:30:15 PM',
    refNo: 'FT-2025-00078',
    permitType: 'Franchise Permit',
    category: 'transport',
    applicant: 'XYZ Express Transport Operators',
    actionTaken: 'AI Flagged Deficiencies',
    actor: 'System AI (Central Fleet Registry Engine)',
    confidenceRate: 88.5,
    reasoning: 'LTO OR/CR chassis serial numbers match an existing active vehicle unit in another route cluster. Forwarded for physical unit audit.',
    hasManualOverride: false,
    sha256Hash: 'c5918237fa9180293847102938471092837401928374019283740192891ab772',
    blockNumber: 104926,
    ipAddress: '10.0.4.19 (Autonomous AI Node 02)',
    inspectedDocuments: [
      { name: 'LTO_Official_Receipt_ORCR.pdf', type: 'LTO OR/CR', status: 'flagged', note: 'Chassis #4A91 duplicated on active unit' },
      { name: 'TODA_Route_Clearance.pdf', type: 'Route Clearance', status: 'warning', note: 'Route 14B quota ceiling exceeded' },
      { name: 'Driver_License_Professional.jpg', type: 'Driver License', status: 'passed', note: 'Active professional license' }
    ]
  },
  {
    id: 'LOG-2026-0088',
    timestamp: 'Nov 7, 2026 • 02:12:00 PM',
    refNo: 'BR-2025-00033',
    permitType: 'Barangay Clearance',
    category: 'barangay',
    applicant: 'Dela Cruz Trading',
    actionTaken: 'AI Auto-Approved',
    actor: 'System AI (Barangay 24-Grid Network)',
    confidenceRate: 99.1,
    reasoning: 'Barangay residency and tax identification cleared with zero derogatory community records. Official holographic seal verified.',
    hasManualOverride: false,
    sha256Hash: '4e9127810dfa4382910384729103847102938471092837401928374017719001',
    blockNumber: 104925,
    ipAddress: '10.0.4.20 (Autonomous AI Node 03)',
    inspectedDocuments: [
      { name: 'Community_Tax_Cert_2026.pdf', type: 'Cedula / CTC', status: 'passed', note: 'Tax dues cleared for current fiscal year' },
      { name: 'Barangay_Resident_Affidavit.pdf', type: 'Affidavit', status: 'passed', note: 'Residency > 2 years confirmed' },
      { name: 'Brgy_Poblacion_Digital_Clearance.png', type: 'Clearance Form', status: 'passed', note: 'Holographic watermark authentic' }
    ]
  },
  {
    id: 'LOG-2026-0087',
    timestamp: 'Nov 7, 2026 • 11:05:40 AM',
    refNo: 'BLD-2025-00103',
    permitType: 'Building Permit',
    category: 'building',
    applicant: 'Apex Supply Chain Logistics',
    actionTaken: 'Rejected by Policy',
    actor: 'System AI & City Building Official',
    confidenceRate: 96.4,
    reasoning: 'Structural blueprint dry seal hash identified as duplicate of previously rejected filing in flood hazard zone. Freeze protocol active.',
    hasManualOverride: false,
    sha256Hash: '9912fa83401bcda18471029384710928374019283740192837401928aa124809',
    blockNumber: 104924,
    ipAddress: '10.0.4.18 (Autonomous AI Node 01)',
    inspectedDocuments: [
      { name: 'Structural_Blueprint_S1.pdf', type: 'Civil Blueprint', status: 'flagged', note: 'Seismic dead-load sheet matches rejected 2024 warehouse hash' },
      { name: 'Civil_Engineer_PRC_Seal.jpg', type: 'PRC Dry Seal', status: 'flagged', note: 'Seal contour cloned from blacklisted vector archive' }
    ]
  },
  {
    id: 'LOG-2026-0086',
    timestamp: 'Nov 6, 2026 • 03:20:18 PM',
    refNo: 'BP-2025-00031',
    permitType: 'Business Permit',
    category: 'business',
    applicant: 'Metro Star Mart Inc.',
    actionTaken: 'AI Auto-Approved',
    actor: 'System AI (BPLO FastTrack OCR)',
    confidenceRate: 97.8,
    reasoning: '12° optical scan tilt auto-corrected. SEC registered entity in good standing, CTC 2026 and barangay business endorsement verified.',
    hasManualOverride: false,
    sha256Hash: '6189ab327c198fe18471029384710928374019283740192837401928d3018892',
    blockNumber: 104923,
    ipAddress: '10.0.4.18 (Autonomous AI Node 01)',
    inspectedDocuments: [
      { name: 'SEC_Certificate_Incorp.pdf', type: 'SEC Registration', status: 'passed', note: 'Entity active and registered' },
      { name: 'Barangay_Clearance_Watermark.png', type: 'Barangay Clearance', status: 'passed', note: 'Hologram verified after skew rectification' },
      { name: 'Sanitary_Health_Permit.pdf', type: 'City Health Clearance', status: 'passed', note: 'Food handler certs validated' }
    ]
  }
];

export const AIAuditDecisionLogs: React.FC<AIAuditDecisionLogsProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [actionFilter, setActionFilter] = useState<string>('All');
  const [timeFilter, setTimeFilter] = useState<string>('All Time');
  const [logs] = useState<AuditLogEntry[]>(MOCK_AUDIT_LOGS);
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLog(null);
    };
    if (selectedLog) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLog]);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.refNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.reasoning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.sha256Hash.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'All' || log.category === categoryFilter;
    
    const matchesAction = 
      actionFilter === 'All' || 
      (actionFilter === 'Auto-Approved' && log.actionTaken === 'AI Auto-Approved') ||
      (actionFilter === 'Override' && log.actionTaken === 'Manual Override by Admin') ||
      (actionFilter === 'Flagged' && log.actionTaken === 'AI Flagged Deficiencies') ||
      (actionFilter === 'Rejected' && log.actionTaken === 'Rejected by Policy');

    return matchesSearch && matchesCategory && matchesAction;
  });

  const handleExportCSV = () => {
    const header = 'Log ID,Timestamp,Reference No,Permit Type,Category,Applicant,Action Taken,Actor,Confidence,SHA-256 Hash,Block No,Reasoning\n';
    const rows = filteredLogs.map(l => 
      `"${l.id}","${l.timestamp}","${l.refNo}","${l.permitType}","${l.category}","${l.applicant}","${l.actionTaken}","${l.actor}",${l.confidenceRate}%,"${l.sha256Hash}",${l.blockNumber},"${l.reasoning.replace(/"/g, '""')}"`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `COA_Permit_Audit_Trail_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported COA Audit Trail CSV report successfully.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in pb-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2 text-xs">
          <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Bar (Matching Reference Picture Style) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            AI Audit Trail & Decision Logs
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Immutable transparency log recording every automated AI verification, confidence score, and administrative manual override across all municipal permit issuances.
          </p>
        </div>

        {/* Right Header Controls: Time Filter & Export Button */}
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
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <Download size={14} />
            <span>Export COA Audit Log</span>
          </button>
        </div>
      </div>

      {/* 4 Stat / KPI Metric Cards (Matching Sleek Enterprise Style) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Audit Events */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Decision Logs
            </p>
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center">
              <FileCheck2 size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            1,428
          </p>
          <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-1">
            +12.4% vs last month
          </p>
        </div>

        {/* Card 2: AI Auto-Approval Rate */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Autonomous Approval
            </p>
            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center">
              <ShieldCheck size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            84.6%
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            Zero-touch compliant (RA 11032)
          </p>
        </div>

        {/* Card 3: Human Overrides */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Admin Manual Overrides
            </p>
            <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900/40 flex items-center justify-center">
              <UserCheck size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            38
          </p>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 font-medium mt-1">
            100% with officer justification
          </p>
        </div>

        {/* Card 4: Cryptographic Hash Integrity */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Cryptographic Integrity
            </p>
            <div className="w-8 h-8 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-900/40 flex items-center justify-center">
              <Fingerprint size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            100.0%
          </p>
          <p className="text-[11px] text-cyan-600 dark:text-cyan-400 font-medium mt-1">
            SHA-256 Tamper-Proof Verified
          </p>
        </div>
      </div>

      {/* Main Audit Console Card */}
      <div className="bg-white dark:bg-[#0F172A] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        
        {/* Search & Double Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ref code, applicant name, reasoning, or SHA-256 hash..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Department Filter Tabs */}
          <div className="flex items-center space-x-1 text-xs overflow-x-auto pb-1 lg:pb-0">
            {[
              { id: 'All', label: 'All Permits' },
              { id: 'business', label: 'Business' },
              { id: 'building', label: 'Building' },
              { id: 'transport', label: 'Transport' },
              { id: 'barangay', label: 'Barangay' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action Type Secondary Filter Tabs */}
        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-3">
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">
              Action Filter:
            </span>
            {['All', 'Auto-Approved', 'Override', 'Flagged', 'Rejected'].map(filter => (
              <button
                key={filter}
                onClick={() => setActionFilter(filter)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  actionFilter === filter
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {filter === 'All' ? 'All Actions' : filter}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-mono">
            Showing {filteredLogs.length} of {logs.length} Audit Entries
          </span>
        </div>

        {/* Logs Feed Table */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/90 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="p-3 pl-4">Timestamp & Ref</th>
                  <th className="p-3">Applicant & Category</th>
                  <th className="p-3">Action Taken & Actor</th>
                  <th className="p-3">AI Confidence</th>
                  <th className="p-3">Audited Reasoning & Evidence</th>
                  <th className="p-3 pr-4 text-right">Audit Dossier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-xs text-slate-400 bg-slate-50/50 dark:bg-slate-900/50">
                      No decision logs matching your filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map(log => {
                    const isOverride = log.actionTaken === 'Manual Override by Admin';
                    const isApproved = log.actionTaken === 'AI Auto-Approved';
                    const isFlagged = log.actionTaken === 'AI Flagged Deficiencies';
                    const isRejected = log.actionTaken === 'Rejected by Policy';

                    return (
                      <tr 
                        key={log.id} 
                        className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors group"
                      >
                        {/* Column 1: Timestamp & Reference */}
                        <td className="p-3 pl-4 align-top">
                          <p className="font-mono font-bold text-slate-900 dark:text-white text-xs">
                            {log.refNo}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {log.timestamp}
                          </p>
                          <span className="inline-block mt-1 font-mono text-[9px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                            SHA: {log.sha256Hash.slice(0, 10)}...
                          </span>
                        </td>

                        {/* Column 2: Applicant & Category */}
                        <td className="p-3 align-top min-w-[180px]">
                          <p className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                            {log.applicant}
                          </p>
                          <div className="flex items-center space-x-1.5 mt-1">
                            {log.category === 'business' ? (
                              <span className="p-1 rounded bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
                                <Building2 size={12} />
                              </span>
                            ) : log.category === 'building' ? (
                              <span className="p-1 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400">
                                <Building size={12} />
                              </span>
                            ) : log.category === 'transport' ? (
                              <span className="p-1 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
                                <Bus size={12} />
                              </span>
                            ) : (
                              <span className="p-1 rounded bg-cyan-100 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400">
                                <FileText size={12} />
                              </span>
                            )}
                            <span className="text-[10px] text-slate-400 font-medium">
                              {log.permitType}
                            </span>
                          </div>
                        </td>

                        {/* Column 3: Action Taken & Actor */}
                        <td className="p-3 align-top min-w-[180px]">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold inline-flex items-center space-x-1 ${
                            isApproved
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-900'
                              : isOverride
                              ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-300 dark:border-purple-900'
                              : isFlagged
                              ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-900'
                              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300 dark:border-rose-900'
                          }`}>
                            {isApproved && <CheckCircle2 size={11} />}
                            {isOverride && <UserCheck size={11} />}
                            {isFlagged && <AlertTriangle size={11} />}
                            {isRejected && <XCircle size={11} />}
                            <span>{log.actionTaken}</span>
                          </span>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate max-w-[200px]" title={log.actor}>
                            {log.actor}
                          </p>
                        </td>

                        {/* Column 4: AI Confidence */}
                        <td className="p-3 align-top">
                          <div className="space-y-1">
                            <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">
                              {log.confidenceRate}%
                            </span>
                            <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${
                                  log.confidenceRate >= 95 
                                    ? 'bg-emerald-500' 
                                    : log.confidenceRate >= 85 
                                    ? 'bg-blue-500' 
                                    : 'bg-amber-500'
                                }`} 
                                style={{ width: `${log.confidenceRate}%` }} 
                              />
                            </div>
                          </div>
                        </td>

                        {/* Column 5: Audited Reasoning */}
                        <td className="p-3 align-top max-w-sm">
                          <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed line-clamp-2">
                            {log.reasoning}
                          </p>
                          <span className="text-[10px] text-blue-600 dark:text-blue-400 font-medium mt-0.5 inline-block cursor-pointer hover:underline" onClick={() => setSelectedLog(log)}>
                            {log.inspectedDocuments.length} files audited • Click to view full dossier
                          </span>
                        </td>

                        {/* Column 6: Inspect Action Button */}
                        <td className="p-3 pr-4 align-top text-right">
                          <button
                            onClick={() => setSelectedLog(log)}
                            className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-[10px] font-bold inline-flex items-center space-x-1 cursor-pointer transition-colors shadow-xs"
                          >
                            <Eye size={12} />
                            <span>Inspect</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Interactive Audit Decision Dossier Modal (Rendered at Root Portal with z-[9999]) */}
      {selectedLog && createPortal(
        <div 
          onClick={() => setSelectedLog(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div 
            className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-300 dark:border-blue-900">
                  <FileCode2 size={18} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      COA Audit Record: {selectedLog.id}
                    </h4>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      ({selectedLog.refNo})
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedLog.permitType} • Logged on {selectedLog.timestamp}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                  selectedLog.actionTaken === 'AI Auto-Approved'
                    ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300'
                    : selectedLog.actionTaken === 'Manual Override by Admin'
                    ? 'bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 border border-purple-300'
                    : 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 border border-amber-300'
                }`}>
                  {selectedLog.actionTaken}
                </span>
                <button
                  onClick={() => setSelectedLog(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 max-h-[calc(90vh-140px)]">
              
              {/* Summary Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Applicant / Owner</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">{selectedLog.applicant}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Permit Classification</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 block">{selectedLog.permitType}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Decision Engine</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">{selectedLog.actor}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Algorithmic Confidence</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 block font-mono">{selectedLog.confidenceRate}%</span>
                </div>
              </div>

              {/* Audited Reasoning Box */}
              <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-xl space-y-1">
                <span className="text-xs font-bold text-blue-700 dark:text-blue-300 flex items-center space-x-1.5">
                  <CheckCircle2 size={14} />
                  <span>Audited Decision Reasoning & Evidence Summary</span>
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedLog.reasoning}
                </p>
              </div>

              {/* Inspected Documents Matrix */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase text-slate-400 tracking-wider flex items-center space-x-1.5">
                    <Layers size={13} className="text-blue-500" />
                    <span>Inspected Evidence Dossier ({selectedLog.inspectedDocuments.length} Attachments)</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Validated against LGU registry
                  </span>
                </div>

                <div className="space-y-1.5">
                  {selectedLog.inspectedDocuments.map((doc, idx) => (
                    <div 
                      key={idx}
                      className="p-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2.5 min-w-0">
                        {doc.status === 'passed' ? (
                          <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                        ) : doc.status === 'warning' ? (
                          <AlertTriangle size={15} className="text-amber-500 shrink-0" />
                        ) : (
                          <XCircle size={15} className="text-rose-500 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {doc.name}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            {doc.type} • {doc.note}
                          </p>
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 ${
                        doc.status === 'passed' 
                          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300' 
                          : doc.status === 'warning'
                          ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300'
                          : 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* If Manual Override: Special Administrative Override Section */}
              {selectedLog.overrideDetails && (
                <div className="p-3.5 bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/60 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-700 dark:text-purple-300 flex items-center space-x-1.5">
                      <UserCheck size={14} />
                      <span>Administrative Officer Manual Override Audit Record</span>
                    </span>
                    <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/60 px-2 py-0.5 rounded font-bold">
                      Officer ID: {selectedLog.overrideDetails.officerId}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Authorizing Officer</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {selectedLog.overrideDetails.officerName} ({selectedLog.overrideDetails.role})
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Override Timestamp</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {selectedLog.overrideDetails.overrideTimestamp}
                      </span>
                    </div>
                  </div>
                  <div className="pt-1.5 border-t border-purple-200 dark:border-purple-900/50">
                    <span className="text-slate-400 block text-[10px]">Legal Basis / Ordinance</span>
                    <span className="font-medium text-purple-800 dark:text-purple-300 text-xs">
                      {selectedLog.overrideDetails.legalBasis}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Official Justification Statement</span>
                    <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed italic bg-white/60 dark:bg-slate-900/60 p-2 rounded-lg border border-purple-100 dark:border-purple-900/40 mt-1">
                      "{selectedLog.overrideDetails.justification}"
                    </p>
                  </div>
                </div>
              )}

              {/* Cryptographic Proof & Ledger Stamp */}
              <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                    <Lock size={12} className="text-cyan-500" />
                    <span>Cryptographic Verification & Tamper-Proof Stamp</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800">
                    COA Immytability Verified
                  </span>
                </div>
                <div className="font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950 p-2 rounded-lg border border-slate-200 dark:border-slate-800 break-all select-all">
                  SHA-256: {selectedLog.sha256Hash}
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Ledger Block #{selectedLog.blockNumber}</span>
                  <span>Origin IP: {selectedLog.ipAddress}</span>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
              <button
                onClick={() => {
                  showToast(`Exported Audit Certificate for ${selectedLog.refNo}`);
                }}
                className="px-3.5 py-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors"
              >
                <Download size={13} />
                <span>Export Audit Certificate (JSON)</span>
              </button>

              <button
                onClick={() => setSelectedLog(null)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};
