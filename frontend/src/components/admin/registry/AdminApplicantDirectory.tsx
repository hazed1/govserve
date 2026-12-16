import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Users,
  Building2,
  Bus,
  HardHat,
  Search,
  Filter,
  X,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { ApplicationItem } from '../../../types';

interface AdminApplicantDirectoryProps {
  applications?: ApplicationItem[];
}

const LEGACY_SEED_IDS = new Set([
  'BP-2025-00045',
  'BP-2025-00044',
  'BC-2025-00125',
  'FT-2025-00078',
  'BR-2025-00033',
]);

type ApplicantCategory =
  | 'Business Owner'
  | 'Building / Contractor'
  | 'Transport Operator'
  | 'Barangay Resident';

type VerificationStatus = 'Verified' | 'Pending';

interface HeldPermitItem {
  code: string;
  title: string;
  status: 'Active' | 'For Approval' | 'Expired';
}

interface ApplicantDirectoryRecord {
  id: string;
  fullName: string;
  entityName: string;
  category: ApplicantCategory;
  barangay: string;
  address: string;
  contactNo: string;
  email: string;
  validIdType: string;
  validIdNo: string;
  verificationStatus: VerificationStatus;
  registeredDate: string;
  permitsHeld: HeldPermitItem[];
}

const INITIAL_DIRECTORY_RECORDS: ApplicantDirectoryRecord[] = [
  {
    id: 'QC-REG-2026-001',
    fullName: 'Juan Santos Dela Cruz',
    entityName: 'Apex Innovations Retail Hub / ABC Computer Shop',
    category: 'Business Owner',
    barangay: 'Barangay San Antonio',
    address: 'Unit 402, 123 Quezon Avenue, Brgy. San Antonio, Quezon City',
    contactNo: '09175550192',
    email: 'juan.delacruz@apexinnovations.ph',
    validIdType: 'Philippine National ID (PhilSys)',
    validIdNo: '4819-2031-8840-1129',
    verificationStatus: 'Verified',
    registeredDate: 'Jan 12, 2026',
    permitsHeld: [
      { code: 'QC-BPLD-NEW', title: "Mayor's Permit — New Application", status: 'For Approval' },
      { code: 'QC-BPLD-CTC', title: 'Certified True Copy (CTC) Request', status: 'For Approval' },
      { code: 'MP-2026-48190', title: "Active Mayor's Business Permit (CY 2026)", status: 'Active' },
    ],
  },
  {
    id: 'QC-REG-2026-002',
    fullName: 'Maria Elena Santos',
    entityName: 'MetroFresh Grocer & Trading',
    category: 'Business Owner',
    barangay: 'Barangay Diliman',
    address: '88 Commonwealth Ave., Brgy. Diliman, Quezon City',
    contactNo: '09184429011',
    email: 'm.santos@metrofreshqc.ph',
    validIdType: 'Unified Multi-Purpose ID (UMID)',
    validIdNo: 'CRN-0041-882910-4',
    verificationStatus: 'Verified',
    registeredDate: 'Feb 03, 2026',
    permitsHeld: [
      { code: 'QC-BPLD-REN', title: "Mayor's Permit — Annual Renewal", status: 'For Approval' },
    ],
  },
  {
    id: 'QC-REG-2026-003',
    fullName: 'Roberto Alcantara',
    entityName: 'Vertex Prime Real Estate Corp.',
    category: 'Building / Contractor',
    barangay: 'Barangay Batasan Hills',
    address: 'Unit 2401, Vertex Tower, Commonwealth Ave., Brgy. Batasan Hills, QC',
    contactNo: '09178123409',
    email: 'r.alcantara@vertexprime.ph',
    validIdType: 'PRC Professional License (Architect)',
    validIdNo: 'PRC-0041829',
    verificationStatus: 'Verified',
    registeredDate: 'Mar 18, 2026',
    permitsHeld: [
      { code: 'QC-DBO-BP', title: 'Building Permit — Vertex Commercial Tower', status: 'For Approval' },
      { code: 'QC-DBO-ACC', title: 'Accelerograph (Seismic) Permit', status: 'For Approval' },
      { code: 'QC-DBO-COA', title: 'Certificate to Operate — Accelerograph', status: 'For Approval' },
    ],
  },
  {
    id: 'QC-REG-2026-004',
    fullName: 'Engr. Ferdinand M. Santos',
    entityName: 'Santos Structural Design & Construction',
    category: 'Building / Contractor',
    barangay: 'Barangay Fairview',
    address: '14 Jasmine Street, Brgy. Fairview, Quezon City',
    contactNo: '09206614420',
    email: 'engr.fsantos@gmail.com',
    validIdType: 'PRC Civil Engineer License',
    validIdNo: 'PRC-0118942',
    verificationStatus: 'Verified',
    registeredDate: 'Apr 05, 2026',
    permitsHeld: [
      { code: 'QC-DBO-OP', title: 'Certificate of Occupancy Permit', status: 'Active' },
    ],
  },
  {
    id: 'QC-REG-2026-005',
    fullName: 'Ramon S. Dela Cruz',
    entityName: 'Fairview-Regalado TODA Federation Inc.',
    category: 'Transport Operator',
    barangay: 'Barangay Fairview',
    address: 'Block 14, Lot 22, Dahlia St., Brgy. Fairview, Quezon City',
    contactNo: '09174448899',
    email: 'ramon.delacruz.toda@gmail.com',
    validIdType: "LTO Professional Driver's License",
    validIdNo: 'N02-14-884920',
    verificationStatus: 'Verified',
    registeredDate: 'May 11, 2026',
    permitsHeld: [
      { code: 'QC-TRB-MTOP', title: 'Motorized Tricycle Franchise (4829-QC)', status: 'For Approval' },
    ],
  },
  {
    id: 'QC-REG-2026-006',
    fullName: 'Mateo G. Reyes',
    entityName: 'Commonwealth-Cubao Transport Cooperative',
    category: 'Transport Operator',
    barangay: 'Barangay Holy Spirit',
    address: '88 Commonwealth Avenue, Brgy. Holy Spirit, Quezon City',
    contactNo: '09208881122',
    email: 'm.reyes@commonwealthcoop.ph',
    validIdType: 'Unified Multi-Purpose ID (UMID)',
    validIdNo: 'CRN-0033-991204-1',
    verificationStatus: 'Verified',
    registeredDate: 'Jun 22, 2026',
    permitsHeld: [
      { code: 'QC-TRB-PUJ', title: 'Modern PUJ Franchise (NBE-8821)', status: 'For Approval' },
    ],
  },
  {
    id: 'QC-REG-2026-007',
    fullName: 'Teresa Santos Alcantara',
    entityName: 'Batasan Supermart & Convenience Corp.',
    category: 'Barangay Resident',
    barangay: 'Barangay Batasan Hills',
    address: '142 Batasan-San Mateo Road, Brgy. Batasan Hills, Quezon City',
    contactNo: '09175553321',
    email: 'teresa.alcantara@batasansupermart.ph',
    validIdType: 'Philippine National ID (PhilSys)',
    validIdNo: '8821-4901-3310-8841',
    verificationStatus: 'Verified',
    registeredDate: 'Aug 19, 2026',
    permitsHeld: [
      { code: 'QC-BRGY-CLR', title: 'Barangay Business Clearance — Retail', status: 'For Approval' },
    ],
  },
  {
    id: 'QC-REG-2026-008',
    fullName: 'Marianne L. Castillo',
    entityName: 'Resident — Barangay San Isidro',
    category: 'Barangay Resident',
    barangay: 'Barangay San Isidro',
    address: 'Block 5 Lot 12, Katipunan Ave., Brgy. San Isidro, Quezon City',
    contactNo: '09193341082',
    email: 'marianne.castillo@gmail.com',
    validIdType: 'Philippine Postal ID',
    validIdNo: 'PRN-2025-774102',
    verificationStatus: 'Pending',
    registeredDate: 'Dec 12, 2026',
    permitsHeld: [
      { code: 'QC-BRGY-RES', title: 'Certificate of Residency', status: 'For Approval' },
    ],
  },
];

export const AdminApplicantDirectory: React.FC<AdminApplicantDirectoryProps> = ({ applications = [] }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ApplicantCategory>('ALL');
  const [statusFilter, setStatusFilter] = useState<'All' | VerificationStatus>('All');
  const [records, setRecords] = useState<ApplicantDirectoryRecord[]>(() => INITIAL_DIRECTORY_RECORDS);
  const [modalId, setModalId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync live Citizen submissions from the 4 permitting services into Applicant & Business Directory
  useEffect(() => {
    if (!applications.length) return;
    const validApps = applications.filter((app) => {
      if (LEGACY_SEED_IDS.has(app.id)) return false;
      const typeLower = (app.type || '').toLowerCase();
      if (typeLower.includes('verification') && !typeLower.includes('ctc')) return false;
      const idUpper = (app.id || '').toUpperCase();
      return (
        app.category === 'business' ||
        app.category === 'building' ||
        app.category === 'transport' ||
        app.category === 'barangay' ||
        idUpper.startsWith('BP-') ||
        idUpper.startsWith('BC-') ||
        idUpper.startsWith('FT-') ||
        idUpper.startsWith('BR-') ||
        idUpper.startsWith('QC-')
      );
    });
    if (!validApps.length) return;

    setRecords((prev) => {
      const updated = prev.map((rec) => ({ ...rec, permitsHeld: [...rec.permitsHeld] }));
      let nextSeq = updated.length + 1;

      for (const app of validApps) {
        const idUpper = (app.id || '').toUpperCase();
        const category: ApplicantCategory =
          app.category === 'business' || idUpper.startsWith('BP-') || idUpper.startsWith('QC-BPLD')
            ? 'Business Owner'
            : app.category === 'building' || idUpper.startsWith('BC-') || idUpper.startsWith('QC-DBO')
            ? 'Building / Contractor'
            : app.category === 'transport' || idUpper.startsWith('FT-') || idUpper.startsWith('QC-TRB')
            ? 'Transport Operator'
            : 'Barangay Resident';

        const applicantName = (app.applicant || 'Citizen Applicant').trim();
        const permitCode = app.permitNumber || app.id;
        const permitStatus: HeldPermitItem['status'] = (app.status || '').toLowerCase().includes('approved')
          ? 'Active'
          : 'For Approval';

        const existingIdx = updated.findIndex(
          (r) => r.fullName.trim().toLowerCase() === applicantName.toLowerCase()
        );

        if (existingIdx >= 0) {
          const existing = updated[existingIdx];
          const heldIdx = existing.permitsHeld.findIndex((p) => p.code === permitCode);
          if (heldIdx >= 0) {
            existing.permitsHeld[heldIdx] = {
              ...existing.permitsHeld[heldIdx],
              status: permitStatus,
            };
          } else {
            existing.permitsHeld.unshift({
              code: permitCode,
              title: app.type || `${category} Permit`,
              status: permitStatus,
            });
          }
        } else {
          const fd = app.formData || {};
          const barangayRaw = fd.barangay || fd.applicantBarangay || 'Quezon City';
          const barangay = barangayRaw.toLowerCase().startsWith('barangay')
            ? barangayRaw
            : `Barangay ${barangayRaw}`;

          updated.unshift({
            id: `QC-REG-2026-${String(nextSeq++).padStart(3, '0')}`,
            fullName: applicantName,
            entityName: app.businessName || fd.tradeName || fd.businessName || `${category} — ${barangay}`,
            category,
            barangay,
            address: app.address || `${barangay}, Quezon City`,
            contactNo: app.contact || fd.mobileNo || fd.contactNo || '0917-000-0000',
            email: app.email || fd.email || 'citizen@govserve.ph',
            validIdType: fd.validIdType || 'Philippine National ID (PhilSys)',
            validIdNo: fd.validIdNo || fd.idNumber || 'Verified Online Submission',
            verificationStatus: permitStatus === 'Active' ? 'Verified' : 'Pending',
            registeredDate: app.date || 'Dec 16, 2026',
            permitsHeld: [
              {
                code: permitCode,
                title: app.type || `${category} Permit`,
                status: permitStatus,
              },
            ],
          });
        }
      }

      return updated;
    });
  }, [applications]);

  const activeRecord = useMemo(
    () => (modalId ? records.find((r) => r.id === modalId) || null : null),
    [records, modalId]
  );

  useEffect(() => {
    if (!modalId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalId]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const matchesCat = categoryFilter === 'ALL' ? true : rec.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' ? true : rec.verificationStatus === statusFilter;
      const matchesQuery =
        !q ||
        rec.id.toLowerCase().includes(q) ||
        rec.fullName.toLowerCase().includes(q) ||
        rec.entityName.toLowerCase().includes(q) ||
        rec.barangay.toLowerCase().includes(q) ||
        rec.email.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [records, searchQuery, categoryFilter, statusFilter]);

  const totalCount = records.length;
  const businessCount = records.filter((r) => r.category === 'Business Owner').length;
  const transportCount = records.filter((r) => r.category === 'Transport Operator').length;
  const contractorResidentCount = records.filter(
    (r) => r.category === 'Building / Contractor' || r.category === 'Barangay Resident'
  ).length;

  const handleVerifyProfile = (id: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, verificationStatus: 'Verified' } : r))
    );
    showToast(`Applicant profile ${id} marked as Verified.`);
  };

  return (
    <div className="space-y-6 max-w-[1460px] mx-auto animate-in fade-in pb-12">
      {/* Top-Center Toast Notification */}
      {toastMsg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[10000] max-w-[92vw] bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2.5 text-xs">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span className="font-medium">{toastMsg}</span>
          </div>,
          document.body
        )}

      {/* ROW 1: 4 CLEAN KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            TOTAL REGISTERED
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Users size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {totalCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            BUSINESS OWNERS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Building2 size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {businessCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            TRANSPORT OPERATORS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Bus size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {transportCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            CONTRACTORS &amp; RESIDENTS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-cyan-50 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-500/30 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
              <HardHat size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {contractorResidentCount}
            </p>
          </div>
        </div>
      </div>

      {/* ROW 2: FULL-WIDTH DIRECTORY TABLE */}
      <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Registered Applicants &amp; Business Directory
            </h3>
            <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800/60">
              {filteredRecords.length} of {records.length} Profiles
            </span>
          </div>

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
                  placeholder="Search ID, applicant name, business, barangay..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080D1A] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="relative">
                <Filter
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'ALL' | ApplicantCategory)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080D1A] text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option value="ALL">All Applicant Categories</option>
                  <option value="Business Owner">Business Owner</option>
                  <option value="Building / Contractor">Building / Contractor</option>
                  <option value="Transport Operator">Transport Operator</option>
                  <option value="Barangay Resident">Barangay Resident</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'Verified', 'Pending'] as const).map((pill) => (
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
                <th className="py-3.5 px-5">Applicant ID</th>
                <th className="py-3.5 px-5">Name &amp; Entity</th>
                <th className="py-3.5 px-5">Category &amp; Barangay</th>
                <th className="py-3.5 px-5">Permits Held</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    No registered applicants match your current search or filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    onClick={() => setModalId(rec.id)}
                    className="transition-colors cursor-pointer hover:bg-blue-50/60 dark:hover:bg-[#16233B]/70"
                  >
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <span className="inline-block font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded border border-blue-200 dark:border-blue-800/60">
                        {rec.id}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 align-middle">
                      <p className="font-bold text-slate-900 dark:text-white leading-snug">
                        {rec.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rec.entityName}
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <p className="font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                        {rec.category}
                      </p>
                      <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5">
                        {rec.barangay}
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          {rec.permitsHeld.length} {rec.permitsHeld.length === 1 ? 'Permit' : 'Permits'}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            rec.verificationStatus === 'Verified'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                              : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                          }`}
                        >
                          {rec.verificationStatus}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CENTERED MODAL: APPLICANT PROFILE & LINKED PERMITS */}
      {activeRecord &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setModalId(null)}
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
                      Registered Applicant &amp; Entity Profile
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {activeRecord.fullName}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800/60">
                      {activeRecord.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalId(null)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold">
                    {activeRecord.category}
                  </span>
                  <span>Registered {activeRecord.registeredDate}</span>
                  <span
                    className={`ml-auto inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${
                      activeRecord.verificationStatus === 'Verified'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {activeRecord.verificationStatus}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 overflow-y-auto space-y-4 scrollbar-thin flex-1 text-xs">
                <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/50 space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    IDENTIFICATION &amp; CONTACT INFORMATION
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="sm:col-span-2 p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                        Business / Organization / Entity
                      </span>
                      <span className="font-bold text-blue-700 dark:text-blue-300 mt-0.5 block">
                        {activeRecord.entityName}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Phone size={11} /> Contact Number
                      </span>
                      <span className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 block">
                        {activeRecord.contactNo}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Mail size={11} /> Email Address
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white mt-0.5 block break-all">
                        {activeRecord.email}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                        Valid Government ID
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white mt-0.5 block">
                        {activeRecord.validIdType}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                        ID Reference Number
                      </span>
                      <span className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 block">
                        {activeRecord.validIdNo}
                      </span>
                    </div>
                    <div className="sm:col-span-2 p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800">
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <MapPin size={11} /> Registered Address
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white mt-0.5 block">
                        {activeRecord.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Linked Permits Held */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-slate-800/80 space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    LINKED PERMITS &amp; APPLICATIONS ({activeRecord.permitsHeld.length})
                  </p>
                  <div className="space-y-2">
                    {activeRecord.permitsHeld.map((permit, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText size={14} className="text-blue-500 shrink-0" />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 dark:text-white truncate">
                              {permit.title}
                            </p>
                            <p className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                              {permit.code}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            permit.status === 'Active'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                              : permit.status === 'Expired'
                                ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                          }`}
                        >
                          {permit.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B1222] shrink-0 flex items-center justify-end gap-2.5">
                {activeRecord.verificationStatus === 'Pending' && (
                  <button
                    type="button"
                    onClick={() => handleVerifyProfile(activeRecord.id)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <ShieldCheck size={15} />
                    <span>Mark Profile as Verified</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setModalId(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
