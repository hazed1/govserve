import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  Save, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  Cpu,
  Lock,
  Layers,
  FileCheck2,
  ShieldAlert,
  Scale,
  Sparkles,
  Building2,
  Building,
  Bus,
  FileText,
  HelpCircle,
  Check,
  Flame,
  Car
} from 'lucide-react';

export const AIRulesThresholdConfig: React.FC = () => {
  // Threshold & Policy States
  const [ocrConfidenceThreshold, setOcrConfidenceThreshold] = useState<number>(85);
  const [riskToleranceLevel, setRiskToleranceLevel] = useState<number>(30); // flag if risk > 30%
  const [strictNameMatching, setStrictNameMatching] = useState<boolean>(true);
  const [opticalSkewTolerance, setOpticalSkewTolerance] = useState<boolean>(true);
  const [prcDrySealHashCheck, setPrcDrySealHashCheck] = useState<boolean>(true);
  const [ltoChassisDuplicateCheck, setLtoChassisDuplicateCheck] = useState<boolean>(true);
  const [autoApprove100Pct, setAutoApprove100Pct] = useState<boolean>(true);
  const [fastTrackRenewal, setFastTrackRenewal] = useState<boolean>(true);
  const [maxCapitalizationForAutoApproval, setMaxCapitalizationForAutoApproval] = useState<number>(1000000);
  const [mandatoryBfpFsec, setMandatoryBfpFsec] = useState<boolean>(true);
  const [mtopRouteQuotaCap, setMtopRouteQuotaCap] = useState<boolean>(true);
  const [brgyFiscalYearCheck, setBrgyFiscalYearCheck] = useState<boolean>(true);
  
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleSave = () => {
    showToast('✅ AI Governance Rules & Policy Thresholds successfully deployed across municipal nodes!');
  };

  const handleResetDefaults = () => {
    setOcrConfidenceThreshold(85);
    setRiskToleranceLevel(30);
    setStrictNameMatching(true);
    setOpticalSkewTolerance(true);
    setPrcDrySealHashCheck(true);
    setLtoChassisDuplicateCheck(true);
    setAutoApprove100Pct(true);
    setFastTrackRenewal(true);
    setMaxCapitalizationForAutoApproval(1000000);
    setMandatoryBfpFsec(true);
    setMtopRouteQuotaCap(true);
    setBrgyFiscalYearCheck(true);
    showToast('🔄 Restored standard LGU regulatory compliance defaults.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in pb-12">
      {/* Toast Notification */}
      {feedbackMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2 text-xs">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Top Header Bar (Clean, Uncluttered, Pure Autonomous Design) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Customizable AI Rules & Threshold Configuration
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure algorithmic sensitivity, OCR confidence ceilings, and automated pass/fail boundaries enforcing municipal ordinances and regulatory compliance.
          </p>
        </div>

        {/* Action Controls: Clean Reset & Apply */}
        <div className="flex items-center space-x-2 self-start sm:self-center">
          <button
            onClick={handleResetDefaults}
            className="px-3.5 py-2 bg-white dark:bg-[#0F172A] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <RotateCcw size={13} />
            <span>Reset Defaults</span>
          </button>
          
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer"
          >
            <Save size={14} />
            <span>Apply Policies</span>
          </button>
        </div>
      </div>

      {/* Row 1: 4 Live Policy Status KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Rule Nodes */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Active Rule Nodes
            </p>
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center">
              <SlidersHorizontal size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            4 Departments
          </p>
          <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-1">
            BPLO, OBO, MTOP, Barangay
          </p>
        </div>

        {/* Card 2: Min OCR Confidence */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Min OCR Confidence
            </p>
            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center">
              <FileCheck2 size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            {ocrConfidenceThreshold}% Match
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            Standard readability threshold
          </p>
        </div>

        {/* Card 3: Fraud Alert Ceiling */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Fraud Alert Ceiling
            </p>
            <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 flex items-center justify-center">
              <ShieldAlert size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            &gt; {riskToleranceLevel}% Risk
          </p>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-1">
            Auto-reroute to Fraud Desk
          </p>
        </div>

        {/* Card 4: Capitalization Cap */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Capitalization Cap
            </p>
            <div className="w-8 h-8 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-900/40 flex items-center justify-center">
              <Scale size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2 font-mono">
            ₱{(maxCapitalizationForAutoApproval / 1000000).toFixed(1)}M
          </p>
          <p className="text-[11px] text-cyan-600 dark:text-cyan-400 font-medium mt-1">
            Autonomous permit ceiling
          </p>
        </div>
      </div>

      {/* Row 2: 2x2 Policy Panels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Panel 1: OCR & Precision Sensitivity */}
        <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                <FileCheck2 size={16} className="text-blue-500" />
                <span>OCR Confidence & Document Reading</span>
              </h3>
              <p className="text-xs text-slate-400">Tolerance levels for text recognition on scanned forms and IDs</p>
            </div>
            <span className="font-mono font-bold text-blue-600 dark:text-blue-400 text-xs bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-900/40">
              {ocrConfidenceThreshold}% Target
            </span>
          </div>

          <div className="space-y-4 pt-1">
            {/* Slider */}
            <div className="p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Minimum Character Match Confidence:</span>
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{ocrConfidenceThreshold}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="98"
                value={ocrConfidenceThreshold}
                onChange={(e) => setOcrConfidenceThreshold(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                Scans scoring below this value are automatically rerouted to a human evaluator for manual review.
              </p>
            </div>

            {/* Checkbox 1: Strict Name Matching */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={strictNameMatching}
                onChange={(e) => setStrictNameMatching(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-blue-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Strict Name Matching (Civil Registry / CTC / PSA)
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Cross-match middle initials, suffixes, and maiden names against national identity databases.
                </p>
              </div>
            </label>

            {/* Checkbox 2: Optical Skew & Tilt Tolerance */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={opticalSkewTolerance}
                onChange={(e) => setOpticalSkewTolerance(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-blue-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Optical Scan Skew & Perspective Auto-Correction
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Permit up to 15° rotation on mobile camera uploads without rejecting, auto-aligning document contours.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Panel 2: Fraud Detection & Forensic Tampering Bounds */}
        <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                <ShieldAlert size={16} className="text-rose-500" />
                <span>Fraud Detection & Forensic Tampering</span>
              </h3>
              <p className="text-xs text-slate-400">Automated triggers flagging suspicious or manipulated documents</p>
            </div>
            <span className="font-mono font-bold text-rose-600 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-900/40">
              Flag &gt; {riskToleranceLevel}% Risk
            </span>
          </div>

          <div className="space-y-4 pt-1">
            {/* Slider */}
            <div className="p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Risk Flag Threshold Ceiling:</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{riskToleranceLevel}% Risk Score</span>
              </div>
              <input
                type="range"
                min="10"
                max="70"
                value={riskToleranceLevel}
                onChange={(e) => setRiskToleranceLevel(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                Any document with estimated digital alteration score exceeding this limit triggers an immediate High Risk Alert in the Fraud Desk.
              </p>
            </div>

            {/* Checkbox 1: PRC Dry Seal Hash Guard */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={prcDrySealHashCheck}
                onChange={(e) => setPrcDrySealHashCheck(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-rose-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Civil Engineer PRC Dry Seal Cloned Vector Hash Guard
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Block structural blueprints if the engineer's dry seal contour hash matches blacklisted or recycled plans.
                </p>
              </div>
            </label>

            {/* Checkbox 2: LTO Chassis Duplicate Guard */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={ltoChassisDuplicateCheck}
                onChange={(e) => setLtoChassisDuplicateCheck(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-rose-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Central LTO Vehicle Chassis Serial Duplicate Guard
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Disallow franchise issuance if the tricycle or commuter engine/chassis number is active on another route cluster.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Panel 3: Autonomous Auto-Approval Policy Engine */}
        <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                <Sparkles size={16} className="text-emerald-500" />
                <span>Autonomous Auto-Approval Policy Engine</span>
              </h3>
              <p className="text-xs text-slate-400">Controls permitting autonomous release without manual officer sign-off</p>
            </div>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-xs bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-900/40">
              Autonomous Mode
            </span>
          </div>

          <div className="space-y-4 pt-1">
            {/* Checkbox 1: 100% Compliant Auto-Approval */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={autoApprove100Pct}
                onChange={(e) => setAutoApprove100Pct(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-emerald-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Auto-Approve 100% Compliant Submissions
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Instantly generate verifiable digital QR permit if all checklist items and clearances validate cleanly.
                </p>
              </div>
            </label>

            {/* Number Input: Capitalization Ceiling */}
            <div className="p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5">
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Capitalization Ceiling for Auto-Approval:
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-slate-500 bg-white dark:bg-slate-950 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                  PHP ₱
                </span>
                <input
                  type="number"
                  value={maxCapitalizationForAutoApproval}
                  onChange={(e) => setMaxCapitalizationForAutoApproval(Number(e.target.value))}
                  className="flex-1 p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-mono font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                Businesses declaring initial capital or revenue above this threshold require manual Mayor / BPLO Administrator approval.
              </p>
            </div>

            {/* Checkbox 2: FastTrack Renewal */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={fastTrackRenewal}
                onChange={(e) => setFastTrackRenewal(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-emerald-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  FastTrack Renewal for Good-Standing Merchants
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Automatic renewal authorization for businesses with zero sanitary, zoning, or tax penalties in the previous fiscal year.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Panel 4: Department-Specific Regulatory Safeguards */}
        <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                <Building2 size={16} className="text-cyan-500" />
                <span>Department Regulatory Safeguards</span>
              </h3>
              <p className="text-xs text-slate-400">Ordinance-specific enforcement for Building, Transport, and Barangay</p>
            </div>
            <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400 text-xs bg-cyan-50 dark:bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-200 dark:border-cyan-900/40">
              Ordinance Sync
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {/* OBO Building: BFP Check */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={mandatoryBfpFsec}
                onChange={(e) => setMandatoryBfpFsec(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-cyan-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                  <Flame size={13} className="text-amber-500" />
                  <span>Mandatory BFP Fire Safety (FSEC) Live API Verification</span>
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Disallow release of building permits unless Bureau of Fire Protection returns active cryptographic confirmation.
                </p>
              </div>
            </label>

            {/* MTOP Franchise: Route Quota */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={mtopRouteQuotaCap}
                onChange={(e) => setMtopRouteQuotaCap(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-cyan-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                  <Car size={13} className="text-emerald-500" />
                  <span>MTOP TODA Route Saturation Quota Cap</span>
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Hold franchise release if the target passenger route cluster has reached the 25-unit maximum fleet quota.
                </p>
              </div>
            </label>

            {/* Barangay: Fiscal Year */}
            <label className="flex items-start space-x-3 p-3 bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={brgyFiscalYearCheck}
                onChange={(e) => setBrgyFiscalYearCheck(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-cyan-600 rounded cursor-pointer shrink-0"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                  <FileText size={13} className="text-blue-500" />
                  <span>Barangay Clearance Fiscal Year (2026) Validity Window</span>
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Require official Barangay business clearances to be stamped within the current fiscal year cycle.
                </p>
              </div>
            </label>
          </div>
        </div>

      </div>

      {/* Row 3: Policy Sync Status Bar (Bottom) */}
      <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Rules Deployed & Synchronized across 4 Municipal AI Nodes (BPLO, OBO, MTOP, Barangay)
          </span>
        </div>

        <div className="flex items-center space-x-3 text-[11px] font-mono text-slate-400">
          <span>Policy: <strong>v3.4.2</strong></span>
          <span>•</span>
          <span>Autonomous AI Engine: <strong className="text-emerald-500 font-bold">Active</strong></span>
          <span>•</span>
          <span className="text-emerald-500 font-bold">Enforcement: Real-Time</span>
        </div>
      </div>

    </div>
  );
};
