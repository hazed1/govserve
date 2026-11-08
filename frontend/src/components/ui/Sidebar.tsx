import React, { useState } from 'react';
import { 
  Home, 
  FileText, 
  Building2, 
  Building,
  Truck, 
  Bus,
  QrCode,
  Landmark, 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft,
  X,
  Menu,
  Bot,
  User,
  Shield,
  ShieldCheck,
  BarChart3,
  Layers,
  FileCheck,
  Calendar,
  Sparkles,
  Zap,
  Compass,
  Key
} from 'lucide-react';
import { TabType } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { AISettingsModal } from './AISettingsModal';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
}) => {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const isAdmin = user?.role === 'admin';

  // AI Governance accordion state
  const [aiHubOpen, setAiHubOpen] = useState(true);
  const [showAISettingsModal, setShowAISettingsModal] = useState(false);

  const handleSubItemClick = (tab: TabType) => {
    setActiveTab(tab);
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 ${isAdmin ? 'bg-white dark:bg-[#080D1A] border-r border-slate-200 dark:border-slate-800/60' : 'bg-white dark:bg-[#0B192C] border-r border-slate-200 dark:border-slate-800/80'} text-slate-700 dark:text-slate-300 flex flex-col h-full max-h-screen transition-all duration-300 ease-in-out shadow-xs overflow-hidden flex-shrink-0 ${
          sidebarOpen 
            ? 'w-72 translate-x-0 opacity-100' 
            : 'w-0 -translate-x-full lg:translate-x-0 lg:w-0 opacity-0 pointer-events-none border-none'
        }`}
      >
        {/* Brand Header with Integrated Burger / Collapse Button */}
        <div 
          className={`p-4 border-b ${isAdmin ? 'border-slate-100 dark:border-slate-800/50' : 'border-slate-100 dark:border-slate-800/80'} flex items-center justify-between min-w-[288px] transition-colors`}
        >
          <div 
            onClick={() => handleSubItemClick('Home')}
            className="flex items-center space-x-3 cursor-pointer group"
            title="Return to Home Dashboard"
          >
            <div className="w-9 h-9 rounded-xl bg-white p-0.5 shadow-xs flex items-center justify-center overflow-hidden flex-shrink-0 border border-slate-200 dark:border-white/20 group-hover:scale-105 transition-transform">
              <img src="/government-logo.png" alt="Government Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="font-extrabold text-slate-900 dark:text-white text-base leading-tight tracking-wide group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  GovServe
                </h1>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-600/40 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-500/30">
                  {isAdmin ? 'Admin Console' : 'Citizen Portal'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-normal">
                {isAdmin ? 'Regulatory & Licensing Hub' : 'Citizen & Business E-Permits'}
              </p>
            </div>
          </div>

          {/* Admin Integrated Collapse Toggle */}
          <button
            type="button"
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-xl transition-colors cursor-pointer shrink-0"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen(false);
            }}
            title="Collapse Sidebar"
            aria-label="Collapse Sidebar"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Navigation Modules */}
        <div className="flex-1 min-h-0 overflow-y-auto px-3 py-4 space-y-1.5 text-xs font-medium scrollbar-thin min-w-[288px]">
          
          {/* ========================================================== */}
          {/* PERSPECTIVE B: LGU ADMINISTRATOR NAVIGATION (PIC 3 STYLE)   */}
          {/* ========================================================== */}
          {isAdmin ? (
            <div className="space-y-4">
              
              {/* SECTION 1: CORE */}
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  CORE
                </p>

                {/* Executive Dashboard */}
                <button
                  onClick={() => handleSubItemClick('Home')}
                  className={`w-full flex items-start space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Home' || activeTab === 'Dashboard'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <BarChart3 size={18} className={`shrink-0 mt-0.5 ${activeTab === 'Home' || activeTab === 'Dashboard' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold leading-tight truncate">
                      Executive Dashboard
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5 truncate">
                      Municipal overview & key metrics
                    </p>
                  </div>
                </button>
              </div>

              {/* SECTION 2: AI INTELLIGENCE & GOVERNANCE */}
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  AI INTELLIGENCE & GOVERNANCE
                </p>

                {/* 1. AI Smart Risk & Fraud Detection */}
                <button
                  onClick={() => handleSubItemClick('AI Smart Risk & Fraud Detection')}
                  className={`w-full flex items-start space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'AI Smart Risk & Fraud Detection'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Shield size={18} className={`shrink-0 mt-0.5 ${activeTab === 'AI Smart Risk & Fraud Detection' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold leading-tight truncate">
                        Smart Risk & Fraud Detection
                      </p>
                      <span className="bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 text-[9px] px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ml-1">
                        AI
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5 truncate">
                      Multimodal forensic & tampering scan
                    </p>
                  </div>
                </button>

                {/* 2. AI Audit Trail & Decision Logs */}
                <button
                  onClick={() => handleSubItemClick('AI Audit Trail & Decision Logs')}
                  className={`w-full flex items-start space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'AI Audit Trail & Decision Logs'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <FileText size={18} className={`shrink-0 mt-0.5 ${activeTab === 'AI Audit Trail & Decision Logs' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold leading-tight truncate">
                        AI Audit Trail & Decision Logs
                      </p>
                      <span className="bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 text-[9px] px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ml-1">
                        AI
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5 truncate">
                      Historical AI decisions & COA export
                    </p>
                  </div>
                </button>

                {/* 3. AI Compliance & Performance Analytics */}
                <button
                  onClick={() => handleSubItemClick('AI Compliance & Performance Analytics')}
                  className={`w-full flex items-start space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'AI Compliance & Performance Analytics'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <BarChart3 size={18} className={`shrink-0 mt-0.5 ${activeTab === 'AI Compliance & Performance Analytics' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold leading-tight truncate">
                        AI Compliance & Analytics
                      </p>
                      <span className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[9px] px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ml-1">
                        AI
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5 truncate">
                      Velocity, accuracy & deficiency rates
                    </p>
                  </div>
                </button>

                {/* 4. Customizable AI Rules & Thresholds */}
                <button
                  onClick={() => handleSubItemClick('Customizable AI Rules & Thresholds')}
                  className={`w-full flex items-start space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Customizable AI Rules & Thresholds'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Sparkles size={18} className={`shrink-0 mt-0.5 ${activeTab === 'Customizable AI Rules & Thresholds' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold leading-tight truncate">
                        Customizable AI Rules
                      </p>
                      <span className="bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 text-[9px] px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ml-1">
                        AI
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5 truncate">
                      OCR precision & auto-approval limits
                    </p>
                  </div>
                </button>

              </div>
            </div>
          ) : (
            <>
              {/* Main Citizen Hub Navigation */}
              <div className="space-y-1">
                <button
                  onClick={() => handleSubItemClick('Dashboard')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                    activeTab === 'Dashboard' || activeTab === 'My Applications' || activeTab === 'Application Status Tracking'
                      ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/25'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Home size={18} className="text-amber-500 dark:text-amber-400 flex-shrink-0" />
                  <span className="truncate">{t('Dashboard & Tracker', 'Dashboard & Tracker')}</span>
                </button>
              </div>

              {/* SECTION: 5 CORE PERMIT MODULES FOR CITIZEN */}
              <div className="pt-2 space-y-4">
                <div className="space-y-1">
                  <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {t('Permit Applications', 'Permit Modules')}
                  </p>

                  {/* Module 1: Business Permit */}
                  <button
                    onClick={() => handleSubItemClick('Business Registration (New / Renewal)')}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer ${
                      activeTab === 'Business Registration (New / Renewal)' || activeTab === 'New Registration' || activeTab === 'Business Permit Application'
                        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/25'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Building2 size={17} className="text-blue-500 dark:text-blue-400 flex-shrink-0" />
                    <span className="truncate">{t('card_business_title', 'Business Permit')}</span>
                  </button>

                  {/* Module 2: Building and Construction Permit */}
                  <button
                    onClick={() => handleSubItemClick('Building Permit Filing')}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer ${
                      activeTab === 'Building Permit Filing' || activeTab === 'Building & Construction Permits' || activeTab === 'Plan & Blueprint Upload'
                        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/25'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Building size={17} className="text-amber-500 dark:text-amber-400 flex-shrink-0" />
                    <span className="truncate">{t('card_building_title', 'Building and Construction Permit')}</span>
                  </button>

                  {/* Module 3: Franchise & Transport Permit */}
                  <button
                    onClick={() => handleSubItemClick('Franchise & Transport Permits')}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer ${
                      activeTab === 'Franchise & Transport Permits' || activeTab === 'Franchise Permit Filing'
                        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/25'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Bus size={17} className="text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                    <span className="truncate">{t('card_transport_title', 'Franchise & Transport Permit')}</span>
                  </button>

                  {/* Module 4: Barangay Clearance Application & Integration */}
                  <button
                    onClick={() => handleSubItemClick('Barangay Clearance Filing')}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer ${
                      activeTab === 'Barangay Clearance Filing' || activeTab === 'Apply for Barangay Clearance' || activeTab === 'Barangay Permit Integration'
                        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/25'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <ShieldCheck size={17} className="text-purple-500 dark:text-purple-400 flex-shrink-0" />
                    <span className="truncate">{t('Apply for Barangay Clearance', 'Barangay Clearance Application')}</span>
                  </button>

                  {/* Module 5: E-Permit tracker */}
                  <button
                    onClick={() => handleSubItemClick('E-Permit Tracker')}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer ${
                      activeTab === 'E-Permit Tracker' || activeTab === 'Public Reference Code Tracker' || activeTab === 'QR Code Authenticity Verification'
                        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/25'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <QrCode size={17} className="text-teal-500 dark:text-teal-400 flex-shrink-0" />
                    <span className="truncate">{t('card_tracking_title', 'E-Permit tracker')}</span>
                  </button>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Sidebar Footer with Language Switcher */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between min-w-[288px] flex-shrink-0">
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
            {language === 'tl' ? 'Piliin ang Wika:' : 'Language:'}
          </span>
          <LanguageToggle />
        </div>
      </aside>
    </>
  );
};