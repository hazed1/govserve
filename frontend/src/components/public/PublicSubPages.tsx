import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Clock,
  ArrowRight,
  ArrowLeft,
  Scale,
  FileText,
  ShieldCheck,
  Lock,
  Search,
  Copy,
  Check,
  Printer,
  BookOpen
} from 'lucide-react';
import { ConstellationBackground } from './ConstellationBackground';
import {
  PUBLIC_ANNOUNCEMENTS,
  LEGAL_DOCUMENTS,
  LegalDocumentItem
} from '../../data/publicPortalData';
import { UserRole } from '../../types';

const containerCls =
  'mx-auto w-[calc(100%-32px)] sm:w-[min(1180px,calc(100%-40px))] 2xl:w-[min(1360px,calc(100%-64px))]';

/* ========================================================================= */
/* 1. ANNOUNCEMENTS VIEW (/announcements)                                    */
/* ========================================================================= */
interface AnnouncementsViewProps {
  isTl: boolean;
}

export const AnnouncementsView: React.FC<AnnouncementsViewProps> = ({ isTl }) => {
  const getBadgeStyle = (tone: 'emerald' | 'amber' | 'blue' | 'slate') => {
    switch (tone) {
      case 'emerald':
        return 'border-emerald-200 bg-emerald-50 text-emerald-700';
      case 'amber':
        return 'border-[#f6e6a6] bg-[#fdf6d9] text-[#8a6a08]';
      case 'blue':
        return 'border-[#cde0fa] bg-[#eaf2fd] text-[#1870d5]';
      default:
        return 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569]';
    }
  };

  return (
    <section className="relative min-h-[72vh] overflow-hidden bg-[#f8fafc] py-12 lg:py-16">
      <ConstellationBackground />

      <div className={`${containerCls} relative z-10`}>
        {/* Page Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#cde0fa] bg-[#eaf2fd] px-3.5 py-1 text-[11.5px] font-bold text-[#0f2c59]">
            {isTl ? 'Mga Opisyal na Abiso' : 'Official Advisories'}
          </span>
          <h1 className="mt-4 text-[clamp(32px,3.8vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0f2c59]">
            {isTl ? 'Mga Anunsyo' : 'Announcements'}
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#5b6b7f]">
            {isTl
              ? 'Opisyal na iskedyul ng BPLO business permit renewal, OBO inspection advisories, at mga abiso sa MTOP prangkisa.'
              : 'Official LGU BPLO permit renewal schedules, OBO building inspection notices, and transport franchising advisories.'}
          </p>
        </div>

        {/* Vertical Stack of Official Advisory Cards */}
        <div className="mt-10 space-y-5">
          {PUBLIC_ANNOUNCEMENTS.map((item) => (
            <article
              key={item.id}
              className="relative overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(15,44,89,0.12)] transition-all hover:shadow-[0_14px_34px_-14px_rgba(15,44,89,0.18)]"
            >
              {/* Signature Blue-to-Gold Top Accent Strip */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1870d5] via-[#3b82f6] to-[#f1c40f]" />

              {/* Category Badge with Bell Icon */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-bold ${getBadgeStyle(
                    item.tone
                  )}`}
                >
                  <Bell className="h-3.5 w-3.5" />
                  <span>{isTl ? item.categoryTl : item.categoryEn}</span>
                </span>
              </div>

              {/* Headline */}
              <h2 className="mt-4 text-[19px] sm:text-[20px] font-bold leading-snug tracking-[-0.015em] text-[#0f2c59]">
                {isTl ? item.titleTl : item.titleEn}
              </h2>

              {/* Body Copy */}
              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#5b6b7f]">
                {isTl ? item.bodyTl : item.bodyEn}
              </p>

              {/* Timestamp + Source Footer */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#7a8595]">
                <Clock className="h-3.5 w-3.5 text-[#7a8595]" />
                <span>{item.timestamp}</span>
                <span>·</span>
                <span>{isTl ? item.sourceTl : item.sourceEn}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ========================================================================= */
/* 2. HOW IT WORKS VIEW (/how-it-works)                                      */
/* ========================================================================= */
interface HowItWorksViewProps {
  isTl: boolean;
  onGoToSignIn: (role?: UserRole) => void;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ isTl, onGoToSignIn }) => {
  const steps = [
    {
      badge: 'Step 01',
      title: isTl ? 'Mag-sign in at i-verify ang iyong profile' : 'Sign in & verify your Citizen profile',
      body: isTl
        ? 'Pumasok sa iyong Citizen account upang maging handa ang iyong personal at pang-negosyong impormasyon para sa anumang aplikasyon ng permit.'
        : 'Sign in to your citizen account and verify your identity and business profile so your details are ready for any municipal permit application.',
    },
    {
      badge: 'Step 02',
      title: isTl ? 'Pumili ng permit at mag-upload ng requirements' : 'Choose a permit & upload requirements',
      body: isTl
        ? 'Piliin kung Business Permit, Building Permit, MTOP Franchise, o Barangay Clearance at i-upload ang malilinaw na kopya ng iyong dokumento.'
        : 'Select Business Permit, Building Permit, Franchise & Transport (MTOP), or Barangay Clearance and attach clear copies of your required documents.',
    },
    {
      badge: 'Step 03',
      title: isTl ? 'Subaybayan ang bawat update at inspeksyon' : 'Follow every update & inspection',
      body: isTl
        ? 'Makikita mo nang live sa Application Tracker ang bawat hakbang: AI OCR Screening, For Evaluation, Site Inspection, at Ready for Release.'
        : 'Application History shows each milestone in real time: AI Document Validation, Technical Evaluation, Inspection Scheduled, and Approved.',
    },
    {
      badge: 'Step 04',
      title: isTl ? 'I-download ang iyong opisyal na QR E-Permit' : 'Download your official QR E-Permit',
      body: isTl
        ? 'I-download ang aprubadong Digital E-Permit na may opisyal na QR code, o i-verify ito anumang oras gamit ang Public Reference Tracker.'
        : 'Download your approved digital Business, Building, or Transport E-Permit complete with a tamper-proof QR code verifiable anytime online.',
    },
  ];

  return (
    <section className="relative min-h-[72vh] overflow-hidden bg-[#f8fafc] py-12 lg:py-16">
      <ConstellationBackground />

      <div className={`${containerCls} relative z-10`}>
        {/* Page Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#cde0fa] bg-[#eaf2fd] px-3.5 py-1 text-[11.5px] font-bold text-[#0f2c59]">
            {isTl ? 'Paano gumagana' : 'How it works'}
          </span>
          <h1 className="mt-4 text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0f2c59]">
            {isTl
              ? 'Mula aplikasyon hanggang e-permit, sa apat na hakbang'
              : 'From application to e-permit, in four steps'}
          </h1>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#5b6b7f]">
            {isTl
              ? 'Pabilisin ang Business Permit registration at renewal, Building Permit filing, MTOP transport franchise, at Barangay clearance sa iisang digital na plataporma.'
              : 'Streamline Business Permit registration and renewals, Building Permit filings, Franchise & Transport clearances, and Barangay endorsements all in one unified platform.'}
          </p>
        </div>

        {/* 4-Column Horizontal Step Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.badge}
              className="flex flex-col rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-7 shadow-[0_8px_26px_-16px_rgba(15,44,89,0.12)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(15,44,89,0.16)]"
            >
              <div>
                <span className="inline-flex rounded-full bg-[#eaf2fd] px-3 py-1 font-mono text-[11px] font-bold text-[#1870d5]">
                  {step.badge}
                </span>
              </div>
              <h2 className="mt-5 text-[17px] font-bold leading-snug text-[#0f2c59]">
                {step.title}
              </h2>
              <p className="mt-3 text-[13.8px] leading-[1.68] text-[#5b6b7f]">{step.body}</p>
            </div>
          ))}
        </div>

        {/* Bottom Clean White CTA Card */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[18px] border border-[#e2e8f0] bg-white p-7 sm:flex-row sm:items-center sm:p-9 shadow-[0_10px_30px_-16px_rgba(15,44,89,0.12)]">
          <div>
            <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#0f2c59]">
              {isTl ? 'Handa ka na bang magsimula?' : 'Ready to start?'}
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#5b6b7f]">
              {isTl
                ? 'Mag-sign in upang magsumite ng aplikasyon at subaybayan ang iyong mga permit online.'
                : 'Sign in to submit a permit application and track your clearances and e-permits online.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onGoToSignIn()}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1870d5] px-7 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(24,112,213,0.6)] transition-all hover:bg-[#1563bb] active:scale-[0.98] cursor-pointer"
          >
            <span>{isTl ? 'Mag-sign In' : 'Sign In'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

/* ========================================================================= */
/* 3. LEGALS DIRECTORY VIEW (/legal)                                         */
/* ========================================================================= */
interface LegalsDirectoryViewProps {
  isTl: boolean;
}

export const LegalsDirectoryView: React.FC<LegalsDirectoryViewProps> = ({ isTl }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LEGAL_DOCUMENTS;
    return LEGAL_DOCUMENTS.filter((doc) => {
      const haystack = [
        doc.titleEn,
        doc.titleTl,
        doc.categoryEn,
        doc.categoryTl,
        doc.summaryEn,
        doc.summaryTl,
        ...doc.highlightsEn,
        ...doc.highlightsTl,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery]);

  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-[#f8fafc] py-12 lg:py-16">
      <ConstellationBackground />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[960px]">
        {/* Hero / Header Light-Blue Gradient Card */}
        <div
          className="relative overflow-hidden rounded-[20px] border border-[#e2e8f0] p-7 sm:p-10 shadow-[0_14px_38px_-18px_rgba(15,44,89,0.12)]"
          style={{
            backgroundImage: `
              radial-gradient(380px 260px at 90% 10%, rgba(24, 112, 213, 0.14), transparent 72%),
              linear-gradient(145deg, #ffffff 0%, #f1f7ff 100%)
            `,
          }}
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#cde0fa] bg-white/85 px-3.5 py-1.5">
            <Scale className="h-3.5 w-3.5 text-[#1870d5]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0f2c59]">
              {isTl ? 'LEGAL AT PAMANTAYAN SA PAGSUNOD' : 'LEGAL & COMPLIANCE FRAMEWORK'}
            </span>
          </div>

          <h1 className="mt-5 text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0f2c59]">
            {isTl ? 'Mga tuntunin, privacy at patakaran ng sistema' : 'Terms, privacy & system policies'}
          </h1>

          <p className="mt-3 max-w-2xl text-[14.5px] leading-[1.7] text-[#5b6b7f]">
            {isTl
              ? 'Ipinaliliwanag ng mga dokumentong ito kung paano gumagana ang GovServe Permits & Licensing Management, paano pinoprotektahan ang iyong data sa ilalim ng Republic Act 10173, at ang mga patakaran sa pag-apply at paglalabas ng e-permit.'
              : 'These documents explain how GovServe Permits & Licensing Management works, how your personal and business information is protected under Republic Act 10173, and the rules for filing permits and verifying official QR e-permits.'}
          </p>

          {/* 3 Mini Highlight Stat Cards */}
          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="flex items-center gap-3.5 rounded-[14px] border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fd] text-[#1870d5]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[15px] font-extrabold text-[#0f2c59]">
                  {isTl ? '6 na dokumento' : '6 documents'}
                </p>
                <p className="text-[11.5px] text-[#5b6b7f]">
                  {isTl ? 'Mga opisyal na patakaran' : 'Governing documents'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-[14px] border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[15px] font-extrabold text-[#0f2c59]">RA 10173</p>
                <p className="text-[11.5px] text-[#5b6b7f]">
                  {isTl ? 'Data Privacy Act of 2012' : 'Data Privacy Act of 2012'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-[14px] border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fdf6d9] text-[#b45309]">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[15px] font-extrabold text-[#0f2c59]">HTTPS</p>
                <p className="text-[11.5px] text-[#5b6b7f]">
                  {isTl ? 'Ligtas at naka-encrypt' : 'Encrypted in transit'}
                </p>
              </div>
            </div>
          </div>

          {/* Live Search Input */}
          <div className="relative mt-6 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#7a8595]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isTl
                  ? 'Maghanap ng legal na paksa, privacy, o patakaran...'
                  : 'Search legal topics, data policies, or permit rules...'
              }
              className="w-full rounded-full border border-[#d9dee7] bg-white py-2.5 pr-4 pl-10 text-[13.5px] text-[#1e293b] placeholder:text-[#7a8595] shadow-xs transition-all focus:border-[#1870d5] focus:outline-none focus:ring-3 focus:ring-[#1870d5]/12"
            />
          </div>
        </div>

        {/* Governing Documents Header Row */}
        <div className="mt-10 flex items-center justify-between">
          <h2 className="text-[19px] font-bold text-[#0f2c59]">
            {isTl ? 'Mga Opisyal na Dokumento' : 'Governing documents'}
          </h2>
          <span className="text-[13px] font-medium text-[#5b6b7f]">
            {isTl
              ? `Ipinapakita ang ${filteredDocs.length} sa ${LEGAL_DOCUMENTS.length}`
              : `Showing ${filteredDocs.length} of ${LEGAL_DOCUMENTS.length}`}
          </span>
        </div>

        {/* Stacked Document Cards */}
        <div className="mt-4 space-y-4">
          {filteredDocs.length === 0 ? (
            <div className="rounded-[16px] border border-[#e2e8f0] bg-white p-10 text-center">
              <p className="text-[15px] font-semibold text-[#0f2c59]">
                {isTl ? 'Walang nahanap na dokumento.' : 'No matching legal documents found.'}
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 text-[13px] font-semibold text-[#1870d5] hover:underline cursor-pointer"
              >
                {isTl ? 'Ipakita lahat ng dokumento' : 'Show all 6 documents'}
              </button>
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <article
                key={doc.slug}
                className="rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-7 shadow-[0_8px_24px_-16px_rgba(15,44,89,0.1)] transition-all hover:border-[#cde0fa] hover:shadow-[0_14px_32px_-16px_rgba(15,44,89,0.16)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fd] text-[#1870d5]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#f1f5f9] px-2 py-0.5 font-mono text-[11px] font-bold text-[#475569]">
                          Doc {doc.docNumber}
                        </span>
                        <h3 className="text-[18px] font-bold text-[#0f2c59]">
                          {isTl ? doc.titleTl : doc.titleEn}
                        </h3>
                        <span className="rounded-full bg-[#eaf2fd] px-2.5 py-0.5 text-[11px] font-semibold text-[#1870d5]">
                          {isTl ? doc.categoryTl : doc.categoryEn}
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#5b6b7f]">
                        {isTl ? doc.summaryTl : doc.summaryEn}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(`/legal/${doc.slug}`)}
                    className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#1870d5] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(24,112,213,0.55)] transition-all hover:bg-[#1563bb] cursor-pointer self-start"
                  >
                    <span>{isTl ? 'Basahin' : 'Read document'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                {/* 4 Bulleted Key Highlights */}
                <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#eef2f7] pt-4 sm:grid-cols-2">
                  {(isTl ? doc.highlightsTl : doc.highlightsEn).map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#5b6b7f]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1870d5]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Metadata Footer */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11.5px] font-medium text-[#7a8595]">
                  <span>Version: {doc.version}</span>
                  <span>•</span>
                  <span>Last updated: {doc.lastUpdated}</span>
                  <span>•</span>
                  <span>{isTl ? doc.readTimeTl : doc.readTimeEn}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

/* ========================================================================= */
/* 4. LEGAL DOCUMENT READER VIEW (/legal/:slug)                              */
/* ========================================================================= */
interface LegalDocumentReaderViewProps {
  slug: string;
  isTl: boolean;
}

export const LegalDocumentReaderView: React.FC<LegalDocumentReaderViewProps> = ({
  slug,
  isTl,
}) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState<boolean>(false);

  const docIndex = LEGAL_DOCUMENTS.findIndex((d) => d.slug === slug);
  const currentDoc: LegalDocumentItem =
    docIndex >= 0 ? LEGAL_DOCUMENTS[docIndex] : LEGAL_DOCUMENTS[0];
  const nextDoc: LegalDocumentItem =
    LEGAL_DOCUMENTS[(docIndex >= 0 ? docIndex + 1 : 1) % LEGAL_DOCUMENTS.length];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const scrollToSectionId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-[#f8fafc] py-10 lg:py-12">
      <ConstellationBackground />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1040px]">
        {/* Top Utility Row: Breadcrumb + Copy Link / Print */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px]">
            <button
              type="button"
              onClick={() => navigate('/legal')}
              className="inline-flex items-center gap-1.5 font-medium text-[#5b6b7f] underline underline-offset-2 transition-colors hover:text-[#1870d5] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isTl ? 'Mga legal na dokumento' : 'Legal documents'}</span>
            </button>
            <span className="text-[#94a3b8]">/</span>
            <span className="font-semibold text-[#0f2c59]">
              {isTl ? currentDoc.titleTl : currentDoc.titleEn}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#475569] shadow-xs transition-colors hover:border-[#1870d5]/40 hover:text-[#1870d5] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{isTl ? 'Nakopya!' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{isTl ? 'Kopyahin ang link' : 'Copy link'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#475569] shadow-xs transition-colors hover:border-[#1870d5]/40 hover:text-[#1870d5] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{isTl ? 'I-print' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Horizontal 6-Doc Switcher Pill Bar */}
        <div className="mt-5 flex items-center gap-1.5 overflow-x-auto rounded-full border border-[#e2e8f0] bg-white/95 p-1.5 shadow-xs scrollbar-thin">
          <button
            type="button"
            onClick={() => navigate('/legal')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#475569] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f2c59] cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{isTl ? 'Lahat ng dokumento' : 'All documents'}</span>
          </button>

          {LEGAL_DOCUMENTS.map((doc) => {
            const isActive = doc.slug === currentDoc.slug;
            return (
              <button
                key={doc.slug}
                type="button"
                onClick={() => navigate(`/legal/${doc.slug}`)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${isActive
                    ? 'bg-[#1870d5] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-[#eaf2fd]/70 hover:text-[#1870d5]'
                  }`}
              >
                {isTl ? doc.shortLabelTl : doc.shortLabelEn}
              </button>
            );
          })}
        </div>

        {/* Document Hero Card */}
        <div
          className="mt-6 rounded-[18px] border border-[#e2e8f0] p-7 sm:p-9 shadow-[0_10px_30px_-18px_rgba(15,44,89,0.12)]"
          style={{
            backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)',
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#eaf2fd] px-3 py-1 text-[11.5px] font-bold text-[#1870d5]">
              {isTl ? currentDoc.categoryTl : currentDoc.categoryEn}
            </span>
            <span className="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[11.5px] font-semibold text-[#475569]">
              Document {currentDoc.docNumber} of {LEGAL_DOCUMENTS.length}
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(28px,3.4vw,40px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0f2c59]">
            {isTl ? currentDoc.titleTl : currentDoc.titleEn}
          </h1>

          <p className="mt-2.5 max-w-2xl text-[14.5px] leading-[1.68] text-[#5b6b7f]">
            {isTl ? currentDoc.summaryTl : currentDoc.summaryEn}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[12px] text-[#5b6b7f]">
            <span>
              <strong className="text-[#0f2c59]">Version:</strong> {currentDoc.version}
            </span>
            <span>•</span>
            <span>
              <strong className="text-[#0f2c59]">Last updated:</strong> {currentDoc.lastUpdated}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {isTl ? currentDoc.readTimeTl : currentDoc.readTimeEn}
            </span>
            <span>•</span>
            <span>
              <strong className="text-[#0f2c59]">Prepared by:</strong> {currentDoc.preparedBy}
            </span>
          </div>
        </div>

        {/* 2-Column Reading Layout */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)] items-start">
          {/* Left Sticky Sidebar: Document Outline */}
          <aside className="rounded-[16px] border border-[#e2e8f0] bg-white p-5 shadow-xs lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0f2c59]">
              <BookOpen className="h-3.5 w-3.5 text-[#1870d5]" />
              <span>{isTl ? 'BALANGKAS NG DOKUMENTO' : 'DOCUMENT OUTLINE'}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {currentDoc.sections.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSectionId(sec.id)}
                    className="w-full rounded-lg px-2.5 py-1.5 text-left text-[13px] font-medium text-[#5b6b7f] transition-colors hover:bg-[#eaf2fd]/70 hover:text-[#1870d5] cursor-pointer"
                  >
                    {isTl ? sec.headingTl : sec.headingEn}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Main Reading Card */}
          <div className="rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-8 shadow-xs">
            {/* Key Highlights Callout */}
            <div className="rounded-xl border border-[#cde0fa] bg-[#f5f9ff] p-5">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[#1870d5]">
                {isTl ? 'MAHAHALAGANG PUNTO' : 'Key highlights'}
              </p>
              <ul className="mt-3 space-y-2">
                {(isTl ? currentDoc.highlightsTl : currentDoc.highlightsEn).map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[#334155]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1870d5]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Numbered Sections with § Badges */}
            <div className="mt-8 space-y-8 divide-y divide-[#eef2f7]">
              {currentDoc.sections.map((sec, idx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className={`scroll-mt-24 ${idx > 0 ? 'pt-7' : ''}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center rounded-md bg-[#eaf2fd] px-2 py-0.5 font-mono text-[12px] font-bold text-[#1870d5]">
                      § {idx + 1}
                    </span>
                    <h2 className="text-[18.5px] font-bold tracking-[-0.015em] text-[#0f2c59]">
                      {isTl ? sec.headingTl : sec.headingEn}
                    </h2>
                  </div>

                  <div className="mt-3.5 space-y-3.5 text-[14.5px] leading-[1.78] text-[#475569]">
                    {(isTl ? sec.paragraphsTl : sec.paragraphsEn).map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Bottom Next Document Navigation */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef2f7] pt-6">
              <button
                type="button"
                onClick={() => navigate('/legal')}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5b6b7f] hover:text-[#1870d5] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{isTl ? 'Lahat ng Legal Docs' : 'Back to all documents'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  navigate(`/legal/${nextDoc.slug}`);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#eaf2fd] px-5 py-2.5 text-[13px] font-bold text-[#1870d5] transition-colors hover:bg-[#1870d5] hover:text-white cursor-pointer"
              >
                <span>
                  {isTl ? 'Susunod:' : 'Next document:'}{' '}
                  {isTl ? nextDoc.shortLabelTl : nextDoc.shortLabelEn}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


