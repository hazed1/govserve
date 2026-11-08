import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  FileCheck2, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Building2,
  Building,
  Bus,
  FileText,
  Download,
  Scale,
  Zap,
  Target,
  UserCheck,
  ShieldCheck,
  Activity,
  Cpu,
  Lightbulb,
  ChevronDown
} from 'lucide-react';

export const AIComplianceAnalytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | 'year'>('30d');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleExportReport = () => {
    const csvContent = 
`Metric,Value,Benchmark,Status
Average Processing Velocity,1.8 mins,72.0 hours (RA 11032),97.5% Faster than Mandate
Straight-Through Approval Rate,76.4%,70.0% National Target,Exceeds Target
Human Manual Override Rate,8.2%,< 15.0% Discretion Target,Well Controlled
OCR & Vision Model Accuracy,99.2%,> 98.0% COA Threshold,Ground Truth Validated

Department,Volume,AI Endorsement Rate,Processing Status
Barangay Integration Network,1850,91%,Optimal
Business Permits (BPLO),1248,82%,Optimal
Franchise & Transport (MTOP),310,74%,Normal
Building & Construction (OBO),420,68%,High Complexity Checks

Root Cause Deficiencies,Percentage,Cases,Severity
Blurry or Skewed Barangay Clearance Scan,38%,142,Moderate (Mobile Image Drift)
Expired Fire Safety Evaluation (FSEC),28%,104,High (Regulatory Expiration)
Missing Structural Engineer PRC Dry Seal,19%,71,Critical (Engineering Mandate)
Mismatched Lessor Property Tax Declaration,15%,56,Moderate (Address Discrepancy)
`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AI_Compliance_Analytics_Report_${timeframe}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported AI Compliance & Performance Report (CSV).');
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

      {/* Top Header Bar (Matching Admin Theme) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            AI Compliance & Performance Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time municipal performance dashboard highlighting processing velocity, automated pass rates, and root-cause deficiency diagnostics.
          </p>
        </div>

        {/* Right Header Controls: Timeframe Pills & Export Button */}
        <div className="flex items-center space-x-2.5 self-start sm:self-center">
          <div className="flex items-center space-x-1 bg-white dark:bg-[#0F172A] p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold shadow-xs">
            {(['7d', '30d', '90d', 'year'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  timeframe === tf
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tf.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportReport}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <Download size={14} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Row 1: 4 Modern KPI Cards (Matching Pic 3 Reference Style) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Processing Velocity */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Avg Processing Time
            </p>
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center">
              <Clock size={15} />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-1">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">1.8</span>
            <span className="text-xs font-medium text-slate-400">mins</span>
          </div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center space-x-1">
            <TrendingUp size={12} />
            <span>94% faster than manual audit</span>
          </p>
        </div>

        {/* Card 2: Auto-Approval Rate */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Auto-Approval Rate
            </p>
            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center">
              <Sparkles size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            76.4%
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1">
            Passed with zero deficiencies
          </p>
        </div>

        {/* Card 3: Manual Overrides */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Manual Overrides
            </p>
            <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900/40 flex items-center justify-center">
              <UserCheck size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            8.2%
          </p>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 font-medium mt-1">
            100% with justification note
          </p>
        </div>

        {/* Card 4: Accuracy Benchmark */}
        <div className="p-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xs relative">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Accuracy Benchmark
            </p>
            <div className="w-8 h-8 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-900/40 flex items-center justify-center">
              <Target size={15} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            99.2%
          </p>
          <p className="text-[11px] text-cyan-600 dark:text-cyan-400 font-medium mt-1">
            Validated against ground truth
          </p>
        </div>
      </div>

      {/* Row 2: Anti-Red Tape Act (RA 11032) SLA Speed Benchmark Banner */}
      <div className="p-4 sm:p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
              <Scale size={16} />
            </span>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                ARTA RA 11032 Ease of Doing Business Compliance Monitor
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Official statutory velocity compared against national government standard
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-900 self-start sm:self-center">
            ✓ 100% ARTA SLA Compliant (40x Faster)
          </span>
        </div>

        {/* Visual Benchmark Comparison Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs">
          {/* AI Automated Speed */}
          <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-xl space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center space-x-1">
                <Zap size={13} className="text-emerald-500" />
                <span>GovServe Autonomous AI Engine</span>
              </span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-sm">1.8 Mins</span>
            </div>
            <div className="w-full h-2 bg-emerald-200 dark:bg-emerald-900/60 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full w-full" />
            </div>
            <p className="text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
              Instant document optical analysis, automated LGU tax cross-check, and cryptographic permit signature.
            </p>
          </div>

          {/* Legal Mandate Limit */}
          <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5">
            <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
              <span className="font-bold">RA 11032 Statutory Ceiling (Simple Transactions)</span>
              <span className="font-mono font-bold text-slate-700 dark:text-slate-200 text-sm">72.0 Hours</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full w-[85%]" />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Legal mandate maximum allowed for municipal permit verification without penalty of constructive approval.
            </p>
          </div>
        </div>
      </div>

      {/* Row 3: 2-Column Analytics Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Department Throughput Comparison */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Permit Volume & AI Endorsement Rate
              </h3>
              <p className="text-xs text-slate-400">
                Comparative breakdown by LGU Licensing Department
              </p>
            </div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-900/40">
              Live Feed
            </span>
          </div>

          <div className="space-y-4 pt-1">
            {[
              { 
                name: 'Barangay Integration Network', 
                total: 1850, 
                autoRate: 91, 
                color: 'bg-cyan-500', 
                icon: FileText,
                badgeColor: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/80 dark:text-cyan-300'
              },
              { 
                name: 'Business Permits (BPLO)', 
                total: 1248, 
                autoRate: 82, 
                color: 'bg-blue-500', 
                icon: Building2,
                badgeColor: 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300'
              },
              { 
                name: 'Franchise & Transport (MTOP)', 
                total: 310, 
                autoRate: 74, 
                color: 'bg-emerald-500', 
                icon: Bus,
                badgeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
              },
              { 
                name: 'Building & Construction (OBO)', 
                total: 420, 
                autoRate: 68, 
                color: 'bg-amber-500', 
                icon: Building,
                badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300'
              },
            ].map(dept => {
              const IconComp = dept.icon;
              return (
                <div key={dept.name} className="space-y-1.5 p-3 rounded-xl bg-slate-50/60 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/60">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2">
                      <span className={`p-1 rounded-lg ${dept.badgeColor}`}>
                        <IconComp size={13} />
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{dept.name}</span>
                    </div>
                    <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                      <strong className="text-slate-800 dark:text-slate-200">{dept.autoRate}%</strong> AI Pass ({dept.total} records)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${dept.color}`} style={{ width: `${dept.autoRate}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Most Frequent Document Deficiencies (Citizen Error Root Causes) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Top Document Deficiencies
            </h3>
            <p className="text-xs text-slate-400">
              Primary root causes for return / revision requests from citizen uploads
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {[
              { 
                cause: 'Blurry or Skewed Barangay Clearance scan', 
                pct: 38, 
                count: 142,
                severity: 'Moderate',
                tagColor: 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300'
              },
              { 
                cause: 'Expired Fire Safety Evaluation (FSEC)', 
                pct: 28, 
                count: 104,
                severity: 'High',
                tagColor: 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border-rose-300'
              },
              { 
                cause: 'Missing Structural Engineer PRC Dry Seal', 
                pct: 19, 
                count: 71,
                severity: 'Critical',
                tagColor: 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border-rose-300'
              },
              { 
                cause: 'Mismatched Lessor Property Tax Declaration', 
                pct: 15, 
                count: 56,
                severity: 'Moderate',
                tagColor: 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 border-blue-300'
              },
            ].map((def) => (
              <div key={def.cause} className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-1.5">
                <div className="flex justify-between items-start text-xs gap-2">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs leading-snug">
                    {def.cause}
                  </span>
                  <span className="font-mono text-rose-600 dark:text-rose-400 font-bold text-xs shrink-0">
                    {def.pct}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${def.pct}%` }} />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                  <span className={`px-1.5 py-0.2 rounded border font-bold text-[9px] ${def.tagColor}`}>
                    {def.severity} Severity
                  </span>
                  <span>{def.count} flagged cases</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 4: AI Engine Diagnostics & Policy Recommendations */}
      <div className="p-5 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
              <Cpu size={16} />
            </span>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                AI System Health & Continuous Improvement Diagnostics
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Underlying vision model stability and algorithmic recommendation for municipal officers
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-3 text-xs font-mono text-slate-500">
            <span>Model Drift: <strong className="text-emerald-500">0.02% (Stable)</strong></span>
            <span>•</span>
            <span>False Positives: <strong className="text-emerald-500">0.8%</strong></span>
            <span>•</span>
            <span>Vision Engine: <strong className="text-slate-700 dark:text-slate-300">v4.2 Pro</strong></span>
          </div>
        </div>

        {/* Actionable Policy Recommendation Box */}
        <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-xl flex items-start space-x-3 text-xs">
          <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
            <Lightbulb size={16} />
          </div>
          <div className="space-y-1">
            <p className="font-bold text-blue-800 dark:text-blue-300 text-xs">
              Algorithmic Recommendation for BPLO & IT Administration:
            </p>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
              <strong>38% of all applicant returns are caused by skewed or low-contrast mobile phone scans</strong> of Barangay Clearances. 
              We recommend deploying an integrated auto-crop and contrast normalization filter in the Citizen Mobile Upload Wizard to reduce document rejection velocity by an estimated <strong>24.6%</strong> next month.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
