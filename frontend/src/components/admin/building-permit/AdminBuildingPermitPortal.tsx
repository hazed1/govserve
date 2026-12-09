import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Building2,
  ClipboardCheck,
  CheckCircle2,
  Search,
  ShieldCheck,
  X,
  XCircle,
  AlertTriangle,
  Clock,
  Scale,
  Filter
} from 'lucide-react';
import { ApplicationItem } from '../../../types';
import { QC_PERMITS_FULL_DATABASE, QCPermitDetailData } from '../../QCEservicesPermitModal';
import {
  buildExactSubmittedFormSections,
  getSeedPersonForPermit,
  PermitFormSection
} from '../../../data/admin17PermitSchemas';

interface AdminBuildingPermitPortalProps {
  applications?: ApplicationItem[];
  onApproveApplication?: (id: string) => void;
}

type BuildingStatus = 'For Approval' | 'Approved' | 'Rejected';

interface PermitCatalogDef {
  key: string;
  code: string;
  displayName: string;
  defaultApplicant: string;
}

const ORDERED_17_PERMITS: PermitCatalogDef[] = [
  { key: 'building', code: 'QC-DBO-BP', displayName: 'Building Permit', defaultApplicant: 'Roberto Alcantara (Vertex Prime Real Estate Corp.)' },
  { key: 'electrical', code: 'QC-DBO-EP', displayName: 'Electrical Permit', defaultApplicant: 'Engr. Danilo Reyes (Vertex Prime Power)' },
  { key: 'occupancy', code: 'QC-DBO-OP', displayName: 'Occupancy Permit', defaultApplicant: 'Engr. Ferdinand M. Santos' },
  { key: 'telco', code: 'QC-DBO-TP', displayName: 'Telco / Cell Tower Permit', defaultApplicant: 'Carlo Mendoza (PrimeTel Infra Corp.)' },
  { key: 'sign', code: 'QC-DBO-SP', displayName: 'Sign / Billboard Permit', defaultApplicant: 'Clarissa Lim (MetroView Outdoor Media)' },
  { key: 'demolition', code: 'QC-DBO-DP', displayName: 'Demolition Permit', defaultApplicant: 'Antonio Villanueva (A.V. Holdings)' },
  { key: 'mechanical', code: 'QC-DBO-MP', displayName: 'Mechanical Permit', defaultApplicant: 'Engr. Marco Bautista (Vertex Prime Dev.)' },
  { key: 'electronics', code: 'QC-DBO-ELP', displayName: 'Electronics Permit', defaultApplicant: 'Engr. Paolo Cruz (Nexus Smart Systems)' },
  { key: 'fencing', code: 'QC-DBO-FP', displayName: 'Fencing Permit', defaultApplicant: 'Ricardo Tan (Metro Freight Logistics)' },
  { key: 'sidewalk', code: 'QC-DBO-SWP', displayName: 'Sidewalk / Scaffolding Permit', defaultApplicant: 'Engr. Noel Soriano (BuildPro Constructors)' },
  { key: 'repair', code: 'QC-DBO-RP', displayName: 'Repair Permit', defaultApplicant: 'Ma. Elena Dizon (Dizon Commercial Arcade)' },
  { key: 'excavation_ground', code: 'QC-DBO-EXP-GP', displayName: 'Excavation & Ground Preparation Permit', defaultApplicant: 'Engr. Victor Ramos (Civic Foundations Inc.)' },
  { key: 'excavation_utilities', code: 'QC-DBO-EXP-UT', displayName: 'Excavation for Utilities Permit', defaultApplicant: 'Engr. Allan Pascual (Metro Waterworks Contractor)' },
  { key: 'accelerograph', code: 'QC-DBO-ACC', displayName: 'Accelerograph (Seismic) Permit', defaultApplicant: 'Arch. Roberto Alcantara (Vertex Heights)' },
  { key: 'cert_operate_electronics', code: 'QC-DBO-COE', displayName: 'Certificate of Completion / Operation — Electronics', defaultApplicant: 'Engr. Paolo Cruz (Nexus Smart Systems)' },
  { key: 'cert_use_mechanical', code: 'QC-DBO-CUM', displayName: 'Certificate of Use — Mechanical', defaultApplicant: 'Engr. Marco Bautista (Grand Central Mall)' },
  { key: 'cert_operate_accelerograph', code: 'QC-DBO-COA', displayName: 'Certificate to Operate — Accelerograph', defaultApplicant: 'Arch. Roberto Alcantara (Vertex Heights)' },
];

interface AdminPermitRecord {
  id: string;
  permitKey: string;
  permitCode: string;
  permitDisplayName: string;
  category: string;
  processingDays: string;
  projectTitle: string;
  applicantName: string;
  barangay: string;
  status: BuildingStatus;
  submittedDate: string;
  submittedTime: string;
  formSections: PermitFormSection[];
  rejectionReason?: string;
}

const buildInitial17Records = (): AdminPermitRecord[] => {
  const sampleStatuses: BuildingStatus[] = [
    'For Approval',
    'For Approval',
    'Approved',
    'For Approval',
    'For Approval',
    'Rejected',
    'Approved',
    'For Approval',
    'Approved',
    'For Approval',
    'For Approval',
    'For Approval',
    'For Approval',
    'For Approval',
    'Approved',
    'Approved',
    'For Approval',
  ];

  const sampleDates = [
    'Dec 08, 2026', 'Dec 07, 2026', 'Dec 06, 2026', 'Dec 06, 2026',
    'Dec 05, 2026', 'Dec 05, 2026', 'Dec 04, 2026', 'Dec 04, 2026',
    'Dec 03, 2026', 'Dec 03, 2026', 'Dec 02, 2026', 'Dec 02, 2026',
    'Dec 01, 2026', 'Nov 30, 2026', 'Nov 29, 2026', 'Nov 28, 2026',
    'Nov 27, 2026',
  ];

  const sampleTimes = [
    '09:45 AM', '02:15 PM', '10:30 AM', '04:10 PM',
    '08:50 AM', '01:20 PM', '11:05 AM', '03:40 PM',
    '09:15 AM', '02:55 PM', '10:12 AM', '04:30 PM',
    '08:35 AM', '01:50 PM', '11:40 AM', '03:05 PM',
    '09:25 AM',
  ];

  return ORDERED_17_PERMITS.map((def, idx) => {
    const db: QCPermitDetailData = QC_PERMITS_FULL_DATABASE[def.key] || QC_PERMITS_FULL_DATABASE.building;
    const f = db.defaultFormData;
    const status = sampleStatuses[idx] || 'For Approval';
    const seedPerson = getSeedPersonForPermit(def.key);

    const exactSections = buildExactSubmittedFormSections({
      permitKey: def.key,
      applicantLastName: seedPerson.lastName,
      applicantFirstName: seedPerson.firstName,
      applicantMI: seedPerson.mi,
      applicantFullName: def.defaultApplicant || f.applicantName,
      mobileNo: f.applicantContact,
      applicantAddress: seedPerson.address,
      tinNo: f.tinNo,
      lotNo: seedPerson.lotNo,
      blkNo: seedPerson.blkNo,
      tctNo: f.tctNo,
      taxDecNo: f.taxDecNo,
      streetNo: seedPerson.streetNo,
      street: f.streetAddress,
      barangay: f.barangay,
      district: seedPerson.district,
      cityMunicipality: 'Quezon City',
    });

    return {
      id: def.code,
      permitKey: def.key,
      permitCode: def.code,
      permitDisplayName: def.displayName,
      category: db.category,
      processingDays: db.processingDays,
      projectTitle: f.projectTitle,
      applicantName: def.defaultApplicant || f.applicantName,
      barangay: f.barangay,
      status,
      submittedDate: sampleDates[idx] || 'Dec 08, 2026',
      submittedTime: sampleTimes[idx] || '09:00 AM',
      formSections: exactSections,
      rejectionReason:
        status === 'Rejected'
          ? 'Missing notarized neighboring structure safety clearance and updated Barangay Demolition endorsement.'
          : undefined,
    };
  });
};

const resolvePermitDefFromApp = (app: ApplicationItem): PermitCatalogDef => {
  const haystack = `${app.type || ''} ${app.formData?.permitType || ''} ${app.formData?.permitCode || ''}`.toLowerCase();
  for (const def of ORDERED_17_PERMITS) {
    if (
      haystack.includes(def.code.toLowerCase()) ||
      haystack.includes(def.displayName.toLowerCase()) ||
      haystack.includes(def.key.replace(/_/g, ' '))
    ) {
      return def;
    }
  }
  if (haystack.includes('electr') && haystack.includes('cert')) return ORDERED_17_PERMITS[14];
  if (haystack.includes('mech') && haystack.includes('cert')) return ORDERED_17_PERMITS[15];
  if (haystack.includes('accel') && haystack.includes('cert')) return ORDERED_17_PERMITS[16];
  if (haystack.includes('electrical')) return ORDERED_17_PERMITS[1];
  if (haystack.includes('occupancy')) return ORDERED_17_PERMITS[2];
  if (haystack.includes('telco') || haystack.includes('tower')) return ORDERED_17_PERMITS[3];
  if (haystack.includes('sign') || haystack.includes('billboard')) return ORDERED_17_PERMITS[4];
  if (haystack.includes('demolition')) return ORDERED_17_PERMITS[5];
  if (haystack.includes('mechanical')) return ORDERED_17_PERMITS[6];
  if (haystack.includes('electronics')) return ORDERED_17_PERMITS[7];
  if (haystack.includes('fencing')) return ORDERED_17_PERMITS[8];
  if (haystack.includes('sidewalk') || haystack.includes('scaffolding')) return ORDERED_17_PERMITS[9];
  if (haystack.includes('repair')) return ORDERED_17_PERMITS[10];
  if (haystack.includes('excavation') && haystack.includes('util')) return ORDERED_17_PERMITS[12];
  if (haystack.includes('excavation')) return ORDERED_17_PERMITS[11];
  if (haystack.includes('accelerograph') || haystack.includes('seismic')) return ORDERED_17_PERMITS[13];
  return ORDERED_17_PERMITS[0];
};

export const AdminBuildingPermitPortal: React.FC<AdminBuildingPermitPortalProps> = ({
  applications = [],
  onApproveApplication,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'For Approval' | 'Approved' | 'Rejected'>('All');
  const [permitCodeFilter, setPermitCodeFilter] = useState<string>('ALL');

  const [localRecords, setLocalRecords] = useState<AdminPermitRecord[]>(() => buildInitial17Records());

  const mergedRecords = useMemo(() => {
    const existingIds = new Set(localRecords.map((r) => r.id));
    const liveApps: AdminPermitRecord[] = applications
      .filter((app) => {
        if (app.id === 'BC-2025-00125') return false;
        const t = (app.type || '').toLowerCase();
        return (
          (app.category === 'building' ||
            t.includes('building') ||
            t.includes('electrical') ||
            t.includes('occupancy') ||
            t.includes('telco') ||
            t.includes('sign') ||
            t.includes('demolition') ||
            t.includes('mechanical') ||
            t.includes('electronics') ||
            t.includes('fencing') ||
            t.includes('sidewalk') ||
            t.includes('repair') ||
            t.includes('excavation') ||
            t.includes('accelerograph')) &&
          !existingIds.has(app.id)
        );
      })
      .map((app) => {
        const def = resolvePermitDefFromApp(app);
        const db = QC_PERMITS_FULL_DATABASE[def.key] || QC_PERMITS_FULL_DATABASE.building;
        const f = db.defaultFormData;
        const fd = app.formData || {};
        const status: BuildingStatus =
          app.status === 'Approved'
            ? 'Approved'
            : app.status === 'Rejected'
              ? 'Rejected'
              : 'For Approval';

        const formattedTime = app.createdAt
          ? new Date(app.createdAt).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
            })
          : '10:00 AM';

        const seedPerson = getSeedPersonForPermit(def.key);
        const liveFormSections = buildExactSubmittedFormSections({
          permitKey: def.key,
          applicantLastName: fd.applicantLastName || seedPerson.lastName,
          applicantFirstName: fd.applicantFirstName || seedPerson.firstName,
          applicantMI: fd.applicantMI || seedPerson.mi,
          applicantFullName: app.applicant || def.defaultApplicant,
          mobileNo: app.contact || fd.mobileNo || fd.applicantContact || f.applicantContact,
          applicantAddress: fd.applicantAddress || app.address || seedPerson.address,
          tinNo: fd.tinNo || f.tinNo,
          lotNo: fd.lotNo || seedPerson.lotNo,
          blkNo: fd.blkNo || seedPerson.blkNo,
          tctNo: fd.tctNo || f.tctNo,
          taxDecNo: fd.taxDecNo || f.taxDecNo,
          streetNo: fd.streetNo || seedPerson.streetNo,
          street: fd.street || app.address || f.streetAddress,
          barangay: fd.barangay || f.barangay,
          district: fd.district || seedPerson.district,
          cityMunicipality: fd.cityMunicipality || fd.city || 'Quezon City',
          rawFormData: fd,
        });

        return {
          id: `${def.code} · ${app.id}`,
          permitKey: def.key,
          permitCode: def.code,
          permitDisplayName: def.displayName,
          category: db.category,
          processingDays: db.processingDays,
          projectTitle: app.businessName || fd.projectTitle || `${app.applicant || def.defaultApplicant} — ${def.displayName}`,
          applicantName: app.applicant || def.defaultApplicant,
          barangay: fd.barangay || f.barangay,
          status,
          submittedDate: app.date || 'Today',
          submittedTime: formattedTime,
          formSections: liveFormSections,
          rejectionReason: app.remarks,
        };
      });

    return [...liveApps, ...localRecords];
  }, [applications, localRecords]);

  // Modal State: null when closed, record ID when open
  const [modalRecordId, setModalRecordId] = useState<string | null>(null);
  const [isRejectingInline, setIsRejectingInline] = useState<boolean>(false);
  const [rejectReasonInput, setRejectReasonInput] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeModalRecord = useMemo(
    () => (modalRecordId ? mergedRecords.find((r) => r.id === modalRecordId) || null : null),
    [mergedRecords, modalRecordId]
  );

  // Close modal on Escape key
  useEffect(() => {
    if (!modalRecordId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalRecordId(null);
        setIsRejectingInline(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalRecordId]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3600);
  };

  const openDetailsModal = (record: AdminPermitRecord) => {
    setModalRecordId(record.id);
    setIsRejectingInline(false);
    setRejectReasonInput(record.rejectionReason || '');
  };

  const closeDetailsModal = () => {
    setModalRecordId(null);
    setIsRejectingInline(false);
  };

  // Filtered queue
  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedRecords.filter((rec) => {
      const matchesStatus = statusFilter === 'All' ? true : rec.status === statusFilter;
      const matchesPermit = permitCodeFilter === 'ALL' ? true : rec.permitCode === permitCodeFilter;
      const matchesQuery =
        !q ||
        rec.permitCode.toLowerCase().includes(q) ||
        rec.permitDisplayName.toLowerCase().includes(q) ||
        rec.projectTitle.toLowerCase().includes(q) ||
        rec.applicantName.toLowerCase().includes(q) ||
        rec.barangay.toLowerCase().includes(q);

      return matchesStatus && matchesPermit && matchesQuery;
    });
  }, [mergedRecords, searchQuery, statusFilter, permitCodeFilter]);

  // Live KPI counts
  const totalCount = mergedRecords.length;
  const forApprovalCount = mergedRecords.filter((r) => r.status === 'For Approval').length;
  const approvedCount = mergedRecords.filter((r) => r.status === 'Approved').length;
  const rejectedCount = mergedRecords.filter((r) => r.status === 'Rejected').length;

  const updateRecordState = (id: string, updater: (rec: AdminPermitRecord) => AdminPermitRecord) => {
    setLocalRecords((prev) => {
      const exists = prev.some((r) => r.id === id);
      if (exists) {
        return prev.map((r) => (r.id === id ? updater(r) : r));
      }
      const fromMerged = mergedRecords.find((r) => r.id === id);
      if (fromMerged) {
        return [updater(fromMerged), ...prev];
      }
      return prev;
    });
  };

  const handleApprovePermit = (rec: AdminPermitRecord) => {
    updateRecordState(rec.id, (r) => ({
      ...r,
      status: 'Approved',
      rejectionReason: undefined,
    }));
    onApproveApplication?.(rec.id);
    setIsRejectingInline(false);
    showToast(`${rec.permitDisplayName} (${rec.permitCode}) has been Approved!`);
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalRecord) return;
    updateRecordState(activeModalRecord.id, (r) => ({
      ...r,
      status: 'Rejected',
      rejectionReason:
        rejectReasonInput.trim() ||
        'Incomplete or non-compliant required form details. Please review and re-submit.',
    }));
    setIsRejectingInline(false);
    setRejectReasonInput('');
    showToast(`${activeModalRecord.permitDisplayName} (${activeModalRecord.permitCode}) has been Rejected.`);
  };

  const getStatusBadge = (status: BuildingStatus) => {
    switch (status) {
      case 'For Approval':
        return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
      case 'Approved':
        return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
      case 'Rejected':
        return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
    }
  };

  return (
    <div className="space-y-6 max-w-[1460px] mx-auto animate-in fade-in pb-12">
      {/* Live Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[10000] bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2.5 text-xs">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          <span className="font-medium">{toastMsg}</span>
        </div>
      )}

      {/* ================================================================= */}
      {/* ROW 1: 4 LIVE KPI SUMMARY CARDS (CLEAN, NO SUBTITLES)             */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            TOTAL APPLICATIONS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Building2 size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {totalCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            FOR APPROVAL
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <ClipboardCheck size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {forApprovalCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            APPROVED PERMITS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {approvedCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            REJECTED PERMITS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <XCircle size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {rejectedCount}
            </p>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* ROW 2: FULL-WIDTH 17-PERMIT APPLICATIONS TABLE                    */}
      {/* ================================================================= */}
      <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Building &amp; Construction Applications
            </h3>
            <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800/60">
              {filteredRecords.length} of {mergedRecords.length} Permits
            </span>
          </div>

          {/* Search + 17-Permit Type Selector + Status Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search QC-DBO code, permit, applicant..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080D1A] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="relative">
                <Filter
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <select
                  value={permitCodeFilter}
                  onChange={(e) => setPermitCodeFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080D1A] text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option value="ALL">All 17 QC-DBO Permit Types</option>
                  {ORDERED_17_PERMITS.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.displayName} ({p.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'For Approval', 'Approved', 'Rejected'] as const).map((pill) => (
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

        {/* Full-Width Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800/80 text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#0B1222]">
                <th className="py-3.5 px-5">Permit ID</th>
                <th className="py-3.5 px-5">Project &amp; Applicant</th>
                <th className="py-3.5 px-5">Date Applied</th>
                <th className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    No permit records match your current search or filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    onClick={() => openDetailsModal(rec)}
                    className="transition-colors cursor-pointer hover:bg-blue-50/60 dark:hover:bg-[#16233B]/70"
                  >
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <span className="inline-block font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded border border-blue-200 dark:border-blue-800/60">
                        {rec.permitCode}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 align-middle">
                      <p className="font-bold text-slate-900 dark:text-white leading-snug">
                        {rec.permitDisplayName}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rec.applicantName}
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <p className="font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                        {rec.submittedDate}
                      </p>
                      <p className="text-[10.5px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">
                        {rec.submittedTime}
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

      {/* ================================================================= */}
      {/* CENTERED MODAL: APPLICATION DETAILS & SUBMITTED FORM (PORTAL)     */}
      {/* ================================================================= */}
      {activeModalRecord &&
        (() => {
          const totalFields = activeModalRecord.formSections.reduce(
            (acc, sec) => acc + sec.fields.length,
            0
          );
          const filledFields = activeModalRecord.formSections.reduce(
            (acc, sec) =>
              acc + sec.fields.filter((fld) => fld.value && fld.value.trim().length > 0).length,
            0
          );

          return createPortal(
            <div
              className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={closeDetailsModal}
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
                        Application Details &amp; Submitted Form
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                        {activeModalRecord.permitDisplayName}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800/60">
                        {activeModalRecord.permitCode}
                      </span>
                      <button
                        type="button"
                        onClick={closeDetailsModal}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        aria-label="Close modal"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold">
                      <Scale size={11} className="text-blue-500" />
                      {activeModalRecord.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock size={11} className="text-cyan-500" />
                      {activeModalRecord.submittedDate} · {activeModalRecord.submittedTime}
                    </span>
                    <span
                      className={`ml-auto inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${getStatusBadge(
                        activeModalRecord.status
                      )}`}
                    >
                      {activeModalRecord.status}
                    </span>
                  </div>
                </div>

                {/* Modal Scrollable Body: Exact 1-to-1 Citizen Submitted Form Fields */}
                <div className="p-5 overflow-y-auto space-y-3.5 scrollbar-thin flex-1">
                  {/* Completion Bar */}
                  <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs">
                    <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="shrink-0" />
                      <span>All Required Fields Completed</span>
                    </span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                      {filledFields}/{totalFields} Fields
                    </span>
                  </div>

                  {/* Form Sections */}
                  {activeModalRecord.formSections.map((section, sIdx) => {
                    const toneCard =
                      section.tone === 'blue'
                        ? 'bg-blue-50/60 dark:bg-blue-950/25 border-blue-200/70 dark:border-blue-900/50'
                        : section.tone === 'emerald'
                          ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-900/40'
                          : 'bg-slate-50 dark:bg-[#080D1A] border-slate-200 dark:border-slate-800/80';

                    const toneHeader =
                      section.tone === 'blue'
                        ? 'text-blue-700 dark:text-blue-400'
                        : section.tone === 'cyan'
                          ? 'text-cyan-700 dark:text-cyan-400'
                          : section.tone === 'emerald'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-600 dark:text-slate-400';

                    return (
                      <div
                        key={sIdx}
                        className={`p-4 rounded-xl border space-y-2.5 text-xs ${toneCard}`}
                      >
                        <p className={`text-[10.5px] font-bold uppercase tracking-wider ${toneHeader}`}>
                          {section.title}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {section.fields.map((field, fIdx) => {
                            const isWide =
                              field.value.length > 34 ||
                              field.label.toLowerCase().includes('address') ||
                              field.label.toLowerCase().includes('scope') ||
                              field.label.toLowerCase().includes('installations') ||
                              field.label.toLowerCase().includes('registered') ||
                              field.label.toLowerCase().includes('applying for');

                            return (
                              <div
                                key={fIdx}
                                className={`${
                                  isWide ? 'sm:col-span-2' : ''
                                } p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                                    {field.label}
                                  </span>
                                  <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                                </div>
                                <span
                                  className={`block mt-0.5 text-xs leading-snug break-words ${
                                    field.highlight
                                      ? 'font-bold text-blue-700 dark:text-blue-300'
                                      : 'font-semibold text-slate-900 dark:text-white'
                                  }`}
                                >
                                  {field.value}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {/* Existing Rejection Reason Banner */}
                  {activeModalRecord.rejectionReason && !isRejectingInline && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-800 dark:text-rose-200 flex items-start space-x-2">
                      <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-500" />
                      <div>
                        <p className="font-bold">Rejection Reason:</p>
                        <p className="opacity-90 mt-0.5">{activeModalRecord.rejectionReason}</p>
                      </div>
                    </div>
                  )}

                  {/* Inline Rejection Reason Input Box (Zero Stacked Modals!) */}
                  {isRejectingInline && (
                    <form
                      id="inline-reject-form"
                      onSubmit={handleConfirmReject}
                      className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/35 space-y-2.5 text-xs"
                    >
                      <label className="block font-bold text-rose-700 dark:text-rose-300">
                        Enter Reason for Rejection ({activeModalRecord.permitCode}):
                      </label>
                      <textarea
                        rows={3}
                        autoFocus
                        value={rejectReasonInput}
                        onChange={(e) => setRejectReasonInput(e.target.value)}
                        placeholder="e.g., Missing or mismatched TCT/Tax Declaration details, unverified land ownership authorization..."
                        className="w-full px-3 py-2 rounded-xl border border-rose-300 dark:border-rose-700/70 bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                      />
                    </form>
                  )}
                </div>

                {/* Modal Footer: Approve / Reject Actions */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B1222] shrink-0">
                  {isRejectingInline ? (
                    <div className="flex items-center justify-end gap-2.5">
                      <button
                        type="button"
                        onClick={() => setIsRejectingInline(false)}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        form="inline-reject-form"
                        className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
                      >
                        <XCircle size={15} />
                        <span>Confirm Reject</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleApprovePermit(activeModalRecord)}
                        disabled={activeModalRecord.status === 'Approved'}
                        className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <ShieldCheck size={15} />
                        <span>{activeModalRecord.status === 'Approved' ? 'Approved' : 'Approve'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsRejectingInline(true)}
                        disabled={activeModalRecord.status === 'Rejected'}
                        className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <XCircle size={15} />
                        <span>{activeModalRecord.status === 'Rejected' ? 'Rejected' : 'Reject'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>,
            document.body
          );
        })()}
    </div>
  );
};
