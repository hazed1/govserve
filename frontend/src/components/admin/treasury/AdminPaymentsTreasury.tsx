import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Receipt,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  Filter,
  X,
  Printer,
  Banknote,
  Layers
} from 'lucide-react';
import { ApplicationItem } from '../../../types';

interface AdminPaymentsTreasuryProps {
  applications?: ApplicationItem[];
}

const LEGACY_SEED_IDS = new Set([
  'BP-2025-00045',
  'BP-2025-00044',
  'BC-2025-00125',
  'FT-2025-00078',
  'BR-2025-00033',
]);

type PaymentStatus = 'Paid' | 'Pending' | 'Exempted';
type TreasuryPortalCategory = 'Business' | 'Building' | 'Franchise & Transportation' | 'Barangay';

interface OfficialReceiptRecord {
  id: string;
  orNo: string;
  permitCode: string;
  portal: TreasuryPortalCategory;
  feeTitle: string;
  payerName: string;
  entityName: string;
  amount: number;
  paymentChannel: string;
  transactionDate: string;
  transactionTime: string;
  status: PaymentStatus;
  breakdown: { label: string; amount: number }[];
  exemptionNote?: string;
}

const INITIAL_PAYMENTS: OfficialReceiptRecord[] = [
  {
    id: 'PAY-001',
    orNo: 'OR-2026-88412',
    permitCode: 'QC-BPLD-NEW',
    portal: 'Business',
    feeTitle: "Mayor's Business Permit Assessment (New)",
    payerName: 'Juan Dela Cruz',
    entityName: 'Apex Innovations Retail Hub',
    amount: 4450.0,
    paymentChannel: 'QC Pay Easy — GCash',
    transactionDate: 'Dec 09, 2026',
    transactionTime: '10:22 AM',
    status: 'Paid',
    breakdown: [
      { label: "Mayor's Permit Regulatory Fee", amount: 2500.0 },
      { label: 'Sanitary & Health Inspection Fee', amount: 850.0 },
      { label: 'Zoning / Locational Clearance Fee', amount: 750.0 },
      { label: 'Garbage Collection & Legal Doc Stamp', amount: 350.0 },
    ],
  },
  {
    id: 'PAY-002',
    orNo: 'OR-2026-88419',
    permitCode: 'QC-BPLD-OCC',
    portal: 'Business',
    feeTitle: 'Occupational / Work Permit (Regular Tariff)',
    payerName: 'Mark Anthony Reyes',
    entityName: 'SM North EDSA Commercial Center',
    amount: 170.0,
    paymentChannel: 'QC Pay Easy — GCash',
    transactionDate: 'Dec 07, 2026',
    transactionTime: '09:35 AM',
    status: 'Paid',
    breakdown: [
      { label: 'QC Occupational Permit Standard Fee', amount: 150.0 },
      { label: 'Documentary Stamp Tax', amount: 20.0 },
    ],
  },
  {
    id: 'PAY-003',
    orNo: 'EXEMPT-RA11261-01',
    permitCode: 'QC-BPLD-OCC-FT',
    portal: 'Business',
    feeTitle: 'Occupational / Work Permit (First-Time Jobseeker)',
    payerName: 'Angela Grace Villanueva',
    entityName: 'BeanCraft Specialty Coffee Inc.',
    amount: 0.0,
    paymentChannel: 'RA 11261 Fee Waiver',
    transactionDate: 'Dec 06, 2026',
    transactionTime: '04:18 PM',
    status: 'Exempted',
    breakdown: [
      { label: 'Occupational Permit Fee (Waived — RA 11261)', amount: 0.0 },
    ],
    exemptionNote: '100% Free under Republic Act No. 11261 (First-Time Jobseekers Assistance Act) with verified Barangay/PESO Certificate.',
  },
  {
    id: 'PAY-004',
    orNo: 'OR-2026-88425',
    permitCode: 'QC-BPLD-CTC',
    portal: 'Business',
    feeTitle: 'Certified True Copy (CTC) — Business Certification',
    payerName: 'Juan Santos Dela Cruz',
    entityName: 'ABC Computer Shop & Trading',
    amount: 220.0,
    paymentChannel: 'QC Pay Easy — Maya',
    transactionDate: 'Dec 06, 2026',
    transactionTime: '01:50 PM',
    status: 'Paid',
    breakdown: [
      { label: 'BPLD Certified True Copy Fee', amount: 190.0 },
      { label: 'Legal Research & Doc Stamp', amount: 30.0 },
    ],
  },
  {
    id: 'PAY-005',
    orNo: 'TOP-2026-51042',
    permitCode: 'QC-DBO-BP',
    portal: 'Building',
    feeTitle: 'Building Permit & Structural Assessment Fee',
    payerName: 'Roberto Alcantara',
    entityName: 'Vertex Prime Real Estate Corp.',
    amount: 14850.0,
    paymentChannel: 'Landbank Link.Biz Portal',
    transactionDate: 'Dec 08, 2026',
    transactionTime: '10:02 AM',
    status: 'Pending',
    breakdown: [
      { label: 'NBC Building Permit & Line/Grade Fee', amount: 9500.0 },
      { label: 'Structural Plan Review & Filing Fee', amount: 3850.0 },
      { label: 'Fire Safety Evaluation Assessment', amount: 1500.0 },
    ],
  },
  {
    id: 'PAY-006',
    orNo: 'OR-2026-88433',
    permitCode: 'QC-TRB-MTOP',
    portal: 'Franchise & Transportation',
    feeTitle: 'Transport & Vehicle Permit (MTOP Franchise)',
    payerName: 'Ramon S. Dela Cruz',
    entityName: 'Fairview-Regalado TODA (4829-QC)',
    amount: 1350.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 10, 2026',
    transactionTime: '09:42 AM',
    status: 'Paid',
    breakdown: [
      { label: 'Base Regulatory Franchise Tariff', amount: 1100.0 },
      { label: 'Route Clearance & Roadworthiness Audit', amount: 250.0 },
    ],
  },
  {
    id: 'PAY-007',
    orNo: 'TOP-2026-51089',
    permitCode: 'QC-TRB-REN',
    portal: 'Franchise & Transportation',
    feeTitle: 'Annual Vehicle Franchise Renewal Regulatory Tariff',
    payerName: 'Rodrigo M. Alcantara',
    entityName: 'Novaliches Bayan TODA (MTOP-2024-0099)',
    amount: 1250.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 09, 2026',
    transactionTime: '03:45 PM',
    status: 'Pending',
    breakdown: [
      { label: 'Annual MTOP Franchise Renewal Fee', amount: 1000.0 },
      { label: 'Franchise Sticker / QR Decal & Verification', amount: 250.0 },
    ],
  },
  {
    id: 'PAY-008',
    orNo: 'TOP-2026-51095',
    permitCode: 'QC-TRB-SUB',
    portal: 'Franchise & Transportation',
    feeTitle: 'Amendment & Vehicle Unit Substitution Fee',
    payerName: 'Juan Dela Cruz',
    entityName: 'MTOP-2025-0412 (Unit Substitution)',
    amount: 900.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 08, 2026',
    transactionTime: '11:02 AM',
    status: 'Pending',
    breakdown: [
      { label: 'Legal Tariff & Deed Endorsement', amount: 500.0 },
      { label: 'Vehicle Unit Substitution & Inspection Fee', amount: 400.0 },
    ],
  },
  {
    id: 'PAY-009',
    orNo: 'OR-2026-88441',
    permitCode: 'QC-TRB-STP',
    portal: 'Franchise & Transportation',
    feeTitle: 'Special Trip Clearance (Standard Pass Fee)',
    payerName: 'Eduardo L. Soriano',
    entityName: 'Batasan Hills TODA (QC-78321)',
    amount: 350.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 07, 2026',
    transactionTime: '08:45 AM',
    status: 'Paid',
    breakdown: [
      { label: 'Out-of-Zone Special Transit Pass', amount: 350.0 },
    ],
  },
  {
    id: 'PAY-010',
    orNo: 'OR-2026-88496',
    permitCode: 'QC-BRGY-CLR',
    portal: 'Barangay',
    feeTitle: 'Barangay Permit Integration / Business Clearance',
    payerName: 'Teresa Santos Alcantara',
    entityName: 'Batasan Supermart & Convenience Corp.',
    amount: 350.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 13, 2026',
    transactionTime: '04:15 PM',
    status: 'Paid',
    breakdown: [
      { label: 'Barangay Clearance Standard Tariff', amount: 295.0 },
      { label: 'Cedula CTC Integration Fee', amount: 55.0 },
    ],
  },
  {
    id: 'PAY-011',
    orNo: 'TOP-2026-51104',
    permitCode: 'QC-BRGY-CON',
    portal: 'Barangay',
    feeTitle: 'Barangay Construction Regulatory Fee',
    payerName: 'Engr. Jason Taccad',
    entityName: '2-Storey Residential — Brgy. San Isidro',
    amount: 800.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 13, 2026',
    transactionTime: '03:25 PM',
    status: 'Pending',
    breakdown: [
      { label: 'Barangay Construction Endorsement Tariff', amount: 800.0 },
    ],
  },
  {
    id: 'PAY-012',
    orNo: 'OR-2026-88502',
    permitCode: 'QC-BRGY-CTC',
    portal: 'Barangay',
    feeTitle: 'Community Tax Certificate (Cedula CTC)',
    payerName: 'Jason Taccad',
    entityName: 'Barangay San Isidro, Quezon City',
    amount: 55.0,
    paymentChannel: 'GovServe Online Portal',
    transactionDate: 'Dec 13, 2026',
    transactionTime: '11:08 AM',
    status: 'Paid',
    breakdown: [
      { label: 'Basic Community Tax', amount: 5.0 },
      { label: 'Gross Income Assessment', amount: 50.0 },
    ],
  },
  {
    id: 'PAY-013',
    orNo: 'EXEMPT-INDIGENT-04',
    permitCode: 'QC-BRGY-RES',
    portal: 'Barangay',
    feeTitle: 'Barangay Residency Clearance (Indigent Waiver)',
    payerName: 'Marianne L. Castillo',
    entityName: 'Resident — Barangay San Isidro',
    amount: 0.0,
    paymentChannel: 'RA 11261 Fee Waiver',
    transactionDate: 'Dec 12, 2026',
    transactionTime: '01:44 PM',
    status: 'Exempted',
    breakdown: [
      { label: 'Certificate of Residency Fee (Exempted — RA 11261)', amount: 0.0 },
    ],
    exemptionNote: 'Exempted from ₱150.00 standard fee upon Barangay Indigency / RA 11261 verification.',
  },
];

const mapApplicationToPayment = (app: ApplicationItem): OfficialReceiptRecord | null => {
  if (LEGACY_SEED_IDS.has(app.id)) return null;
  const typeLower = (app.type || '').toLowerCase();
  if (typeLower.includes('verification') && !typeLower.includes('ctc')) return null;

  const idUpper = (app.id || '').toUpperCase();
  let portal: TreasuryPortalCategory | null = null;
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
  const isExempt =
    typeLower.includes('first-time') ||
    typeLower.includes('first time') ||
    typeLower.includes('indigent') ||
    typeLower.includes('ra 11261') ||
    fd.isFirstTimeJobseeker === true ||
    fd.isIndigent === true;

  let permitCode = app.permitNumber || app.id;
  let amount = typeof app.assessmentFee === 'number' ? app.assessmentFee : 0;
  let feeTitle = app.type || `${portal} Permit Fee`;
  let breakdown: { label: string; amount: number }[] = [];

  if (portal === 'Business') {
    if (typeLower.includes('occupational')) {
      permitCode = isExempt ? 'QC-BPLD-OCC-FT' : 'QC-BPLD-OCC';
      amount = isExempt ? 0 : 170;
      feeTitle = isExempt
        ? 'Occupational / Work Permit (First-Time Jobseeker)'
        : 'Occupational / Work Permit (Regular Tariff)';
      breakdown = isExempt
        ? [{ label: 'Occupational Permit Fee (Waived — RA 11261)', amount: 0 }]
        : [
            { label: 'QC Occupational Permit Standard Fee', amount: 150 },
            { label: 'Documentary Stamp Tax', amount: 20 },
          ];
    } else if (typeLower.includes('ctc') || typeLower.includes('certified true copy')) {
      permitCode = 'QC-BPLD-CTC';
      amount = 220;
      feeTitle = 'Certified True Copy (CTC) — Business Certification';
      breakdown = [
        { label: 'BPLD Certified True Copy Fee', amount: 190 },
        { label: 'Legal Research & Doc Stamp', amount: 30 },
      ];
    } else {
      permitCode = typeLower.includes('renewal')
        ? 'QC-BPLD-REN'
        : typeLower.includes('amend')
        ? 'QC-BPLD-AMD'
        : typeLower.includes('special')
        ? 'QC-BPLD-SPL'
        : 'QC-BPLD-NEW';
      amount = amount > 0 ? amount : 4450;
      breakdown = [{ label: "Mayor's Business Permit Assessment", amount }];
    }
  } else if (portal === 'Building') {
    permitCode = fd.permitCode || 'QC-DBO-BP';
    amount = amount > 0 ? amount : 6500;
    breakdown = [{ label: 'National Building Code Assessment Fee (per sqm)', amount }];
  } else if (portal === 'Franchise & Transportation') {
    if (typeLower.includes('renewal')) {
      permitCode = 'QC-TRB-REN';
      amount = 1250;
      breakdown = [
        { label: 'Annual Vehicle Franchise Renewal Tariff', amount: 1000 },
        { label: 'QR Decal & Verification Fee', amount: 250 },
      ];
    } else if (typeLower.includes('amend') || typeLower.includes('substitut') || typeLower.includes('plate') || typeLower.includes('transfer')) {
      permitCode = 'QC-TRB-SUB';
      amount = 900;
      breakdown = [{ label: 'Legal Tariff & Vehicle Unit Substitution Fee', amount: 900 }];
    } else if (typeLower.includes('special trip')) {
      permitCode = 'QC-TRB-STP';
      amount = 350;
      breakdown = [{ label: 'Special Trip Standard Pass Fee', amount: 350 }];
    } else {
      permitCode = 'QC-TRB-MTOP';
      amount = 1350;
      breakdown = [
        { label: 'Base Regulatory Franchise Tariff', amount: 1100 },
        { label: 'Route Clearance Fee', amount: 250 },
      ];
    }
  } else {
    if (typeLower.includes('construction')) {
      permitCode = 'QC-BRGY-CON';
      amount = 800;
      breakdown = [{ label: 'Barangay Construction Regulatory Fee', amount: 800 }];
    } else if (typeLower.includes('cedula') || typeLower.includes('ctc')) {
      permitCode = 'QC-BRGY-CTC';
      amount = amount > 0 ? amount : 55;
      breakdown = [{ label: 'Community Tax Certificate (Cedula CTC)', amount }];
    } else if (typeLower.includes('residency')) {
      permitCode = 'QC-BRGY-RES';
      amount = isExempt ? 0 : 150;
      breakdown = [
        {
          label: isExempt ? 'Barangay Residency Fee (Exempted — RA 11261)' : 'Barangay Residency Standard Fee',
          amount,
        },
      ];
    } else {
      permitCode = 'QC-BRGY-CLR';
      amount = amount > 0 ? amount : 350;
      breakdown = [{ label: 'Barangay Clearance Tariff + Cedula CTC', amount }];
    }
  }

  const rawChannel = String(fd.paymentMethod || fd.paymentChannel || '').toLowerCase();
  const paymentChannel = isExempt
    ? 'RA 11261 Fee Waiver'
    : rawChannel.includes('maya')
    ? 'QC Pay Easy — Maya'
    : rawChannel.includes('landbank')
    ? 'Landbank Link.Biz Portal'
    : rawChannel.includes('gcash')
    ? 'QC Pay Easy — GCash'
    : 'GovServe Online Portal';

  const statusLower = (app.status || '').toLowerCase();
  const status: PaymentStatus = isExempt
    ? 'Exempted'
    : statusLower.includes('approved') || statusLower.includes('paid')
    ? 'Paid'
    : 'Pending';

  const cleanSuffix = app.id.replace(/[^0-9A-Za-z]/g, '').slice(-5).toUpperCase();
  const orNo =
    status === 'Exempted'
      ? `EXEMPT-RA11261-${cleanSuffix}`
      : status === 'Paid'
      ? `OR-2026-${cleanSuffix}`
      : `TOP-2026-${cleanSuffix}`;

  return {
    id: `LIVE-PAY-${app.id}`,
    orNo,
    permitCode,
    portal,
    feeTitle,
    payerName: app.applicant || 'Citizen Applicant',
    entityName: app.businessName || app.address || `${portal} Application`,
    amount,
    paymentChannel,
    transactionDate: app.date || 'Dec 16, 2026',
    transactionTime: 'Just now',
    status,
    breakdown,
    exemptionNote: isExempt
      ? '100% Free under Republic Act No. 11261 (First-Time Jobseeker / Indigent Fee Waiver).'
      : undefined,
  };
};

const formatPeso = (amount: number) =>
  `₱${amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const AdminPaymentsTreasury: React.FC<AdminPaymentsTreasuryProps> = ({ applications = [] }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [portalFilter, setPortalFilter] = useState<'ALL' | TreasuryPortalCategory>('ALL');
  const [statusFilter, setStatusFilter] = useState<'All' | PaymentStatus>('All');
  const [records, setRecords] = useState<OfficialReceiptRecord[]>(() => INITIAL_PAYMENTS);
  const [modalId, setModalId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync live Citizen submissions from the 4 permitting services into Payments & Official Receipts
  useEffect(() => {
    if (!applications.length) return;
    const liveMapped = applications
      .map(mapApplicationToPayment)
      .filter((item): item is OfficialReceiptRecord => item !== null);
    if (!liveMapped.length) return;

    setRecords((prev) => {
      const prevMap = new Map(prev.map((r) => [r.id, r]));
      const nextLive: OfficialReceiptRecord[] = [];
      for (const item of liveMapped) {
        const existing = prevMap.get(item.id);
        if (existing) {
          // Preserve manual Paid verification while syncing status if approved upstream
          nextLive.push(existing.status === 'Paid' ? existing : { ...item, status: item.status });
        } else {
          nextLive.push(item);
        }
      }
      const baseNonLive = prev.filter((r) => !r.id.startsWith('LIVE-PAY-'));
      return [...nextLive, ...baseNonLive];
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
      const matchesPortal = portalFilter === 'ALL' ? true : rec.portal === portalFilter;
      const matchesStatus = statusFilter === 'All' ? true : rec.status === statusFilter;
      const matchesQuery =
        !q ||
        rec.orNo.toLowerCase().includes(q) ||
        rec.permitCode.toLowerCase().includes(q) ||
        rec.feeTitle.toLowerCase().includes(q) ||
        rec.payerName.toLowerCase().includes(q) ||
        rec.entityName.toLowerCase().includes(q) ||
        rec.paymentChannel.toLowerCase().includes(q);
      return matchesPortal && matchesStatus && matchesQuery;
    });
  }, [records, searchQuery, portalFilter, statusFilter]);

  const totalCollected = records
    .filter((r) => r.status === 'Paid')
    .reduce((sum, r) => sum + r.amount, 0);
  const paidCount = records.filter((r) => r.status === 'Paid').length;
  const pendingCount = records.filter((r) => r.status === 'Pending').length;
  const exemptedCount = records.filter((r) => r.status === 'Exempted').length;

  const handleMarkAsPaid = (rec: OfficialReceiptRecord) => {
    const generatedOr = rec.orNo.startsWith('OR-')
      ? rec.orNo
      : `OR-2026-${Math.floor(88600 + Math.random() * 900)}`;
    setRecords((prev) =>
      prev.map((r) =>
        r.id === rec.id
          ? {
              ...r,
              orNo: generatedOr,
              status: 'Paid',
            }
          : r
      )
    );
    showToast(`Official Receipt ${generatedOr} verified & marked as Paid (${formatPeso(rec.amount)})!`);
  };

  const getStatusBadge = (status: PaymentStatus) => {
    switch (status) {
      case 'Paid':
        return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
      case 'Pending':
        return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
      case 'Exempted':
        return 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30';
    }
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
            TOTAL COLLECTED
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Banknote size={18} />
            </div>
            <p className="text-2xl xl:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              {formatPeso(totalCollected)}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            PAID RECEIPTS
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Receipt size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {paidCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            PENDING PAYMENT
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Clock size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {pendingCount}
            </p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            EXEMPTED (RA 11261)
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-cyan-50 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-500/30 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
              <ShieldCheck size={18} />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {exemptedCount}
            </p>
          </div>
        </div>
      </div>

      {/* ROW 2: FULL-WIDTH TREASURY & OFFICIAL RECEIPTS TABLE */}
      <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Payments &amp; Official Receipts Registry
            </h3>
            <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800/60">
              {filteredRecords.length} of {records.length} Transactions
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
                  placeholder="Search O.R. No., permit code, payer, channel..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080D1A] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="relative">
                <Filter
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <select
                  value={portalFilter}
                  onChange={(e) => setPortalFilter(e.target.value as 'ALL' | TreasuryPortalCategory)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080D1A] text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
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
              {(['All', 'Paid', 'Pending', 'Exempted'] as const).map((pill) => (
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
                <th className="py-3.5 px-5">O.R. / Ref No.</th>
                <th className="py-3.5 px-5">Fee Type &amp; Payer</th>
                <th className="py-3.5 px-5">Amount &amp; Channel</th>
                <th className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    No payment transactions match your current search or filter.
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
                        {rec.orNo}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 align-middle">
                      <p className="font-bold text-slate-900 dark:text-white leading-snug">
                        {rec.feeTitle}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rec.payerName} ({rec.entityName})
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-middle whitespace-nowrap">
                      <p className="font-mono font-bold text-slate-900 dark:text-white leading-tight">
                        {formatPeso(rec.amount)}
                      </p>
                      <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5">
                        {rec.paymentChannel}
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

      {/* CENTERED MODAL: ELECTRONIC OFFICIAL RECEIPT (e-OR) */}
      {activeRecord &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setModalId(null)}
          >
            <div
              className="w-full max-w-xl max-h-[90vh] flex flex-col bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Electronic Official Receipt &amp; Assessment Breakdown
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {activeRecord.feeTitle}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800/60">
                      {activeRecord.orNo}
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
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold">
                    <Layers size={11} className="text-blue-500" />
                    {activeRecord.portal}
                  </span>
                  <span className="font-mono">{activeRecord.permitCode}</span>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-slate-800/80">
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                      Payor / Taxpayer
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white mt-0.5 block">
                      {activeRecord.payerName}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                      Entity / Establishment
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white mt-0.5 block">
                      {activeRecord.entityName}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                      Payment Channel
                    </span>
                    <span className="font-semibold text-blue-700 dark:text-blue-300 mt-0.5 block">
                      {activeRecord.paymentChannel}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                      Transaction Timestamp
                    </span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 block">
                      {activeRecord.transactionDate} · {activeRecord.transactionTime}
                    </span>
                  </div>
                </div>

                {/* Line-item Breakdown */}
                <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/50 space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    FEE ASSESSMENT BREAKDOWN
                  </p>
                  <div className="space-y-2">
                    {activeRecord.breakdown.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white/85 dark:bg-[#0B1222] border border-slate-200/80 dark:border-slate-800"
                      >
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {row.label}
                        </span>
                        <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0">
                          {formatPeso(row.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-blue-200/70 dark:border-blue-900/60 flex items-center justify-between">
                    <span className="font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      Total Amount
                    </span>
                    <span className="text-base font-mono font-extrabold text-blue-700 dark:text-blue-300">
                      {formatPeso(activeRecord.amount)}
                    </span>
                  </div>
                </div>

                {activeRecord.exemptionNote && (
                  <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-800 dark:text-cyan-200">
                    <p className="font-bold">Legal Exemption Basis:</p>
                    <p className="opacity-90 mt-0.5">{activeRecord.exemptionNote}</p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B1222] shrink-0">
                {activeRecord.status === 'Pending' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleMarkAsPaid(activeRecord)}
                      className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <CheckCircle2 size={15} />
                      <span>Verify &amp; Mark Paid</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalId(null)}
                      className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        window.print();
                        showToast(`Printing Official Receipt ${activeRecord.orNo}...`);
                      }}
                      className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <Printer size={15} />
                      <span>Print Official Receipt</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalId(null)}
                      className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
