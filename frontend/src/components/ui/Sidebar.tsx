import React from 'react';
import { 
  Home, 
  Building2, 
  Building,
  Bus,
  QrCode,
  ClipboardCheck,
  Landmark, 
  ChevronRight, 
  ChevronLeft,
  ShieldCheck,
  Users,
  Receipt
} from 'lucide-react';
import { TabType } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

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
  const { t } = useLanguage();
  const isAdmin = user?.role === 'admin';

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
        className={`fixed lg:static inset-y-0 left-0 z-50 ${isAdmin ? 'bg-white dark:bg-[#080D1A] border-r border-slate-200 dark:border-slate-800/60' : 'bg-white dark:bg-[#0B192C] border-r border-slate-200 dark:border-slate-800/80'} text-slate-700 dark:text-slate-300 flex flex-col h-full max-h-screen transition-all duration-300 ease-in-out overflow-hidden flex-shrink-0 ${
          sidebarOpen 
            ? 'w-72 translate-x-0 opacity-100' 
            : isAdmin
              ? 'w-0 -translate-x-full lg:translate-x-0 lg:w-[78px] lg:opacity-100 opacity-0 pointer-events-none lg:pointer-events-auto'
              : 'w-0 -translate-x-full lg:translate-x-0 lg:w-0 opacity-0 pointer-events-none border-none'
        }`}
      >
        {/* Brand Header with Integrated Collapse / Expand Button (h-16 flush with Top Header) */}
        {isAdmin && !sidebarOpen ? (
          <div className="h-16 px-2.5 shrink-0 border-b border-slate-200 dark:border-slate-800/60 flex items-center justify-center gap-1.5 transition-colors">
            <div className="w-7 h-7 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-white/20 shrink-0 select-none">
              <img src="/government-logo.png" alt="Government Logo" className="w-full h-full object-contain rounded" />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSidebarOpen(true);
              }}
              className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-lg transition-colors cursor-pointer shrink-0"
              title="Expand Sidebar"
              aria-label="Expand Sidebar"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        ) : (
          <div 
            className={`h-16 px-4 shrink-0 border-b ${isAdmin ? 'border-slate-200 dark:border-slate-800/60' : 'border-slate-200 dark:border-slate-800/80'} flex items-center justify-between min-w-[288px] transition-colors`}
          >
            <div className="flex items-center space-x-3 select-none">
              <div className="w-9 h-9 rounded-xl bg-white p-0.5 flex items-center justify-center overflow-hidden flex-shrink-0 border border-slate-200 dark:border-white/20">
                <img src="/government-logo.png" alt="Government Logo" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <h1 className="font-extrabold text-slate-900 dark:text-white text-base leading-tight tracking-wide">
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
              className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-xl transition-colors cursor-pointer shrink-0"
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
        )}

        {/* Navigation Modules */}
        <div className={`flex-1 min-h-0 overflow-y-auto py-4 text-xs font-medium scrollbar-thin ${isAdmin && !sidebarOpen ? 'px-2 flex flex-col items-center space-y-2' : 'px-3 space-y-1.5 min-w-[288px]'}`}>
          
          {/* ========================================================== */}
          {/* PERSPECTIVE B: LGU ADMINISTRATOR NAVIGATION                */}
          {/* ========================================================== */}
          {isAdmin ? (
            !sidebarOpen ? (
              /* COLLAPSED MINI ICON-RAIL MODE (4 Permitting Portals Only) */
              <div className="w-full flex flex-col items-center space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Business Permit Portal')}
                  title="Business Permits & Licensing"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Business Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Building2 size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Building Permit Portal')}
                  title="Building Permit & Construction"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Building Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Building size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Transport Permit Portal')}
                  title="Franchise & Transportation Portal"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Transport Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Bus size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Barangay Permit Portal')}
                  title="Barangay Clearance & Community Services"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Barangay Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Landmark size={20} />
                </button>

                <div className="w-9 border-t border-slate-200 dark:border-slate-800/80 my-1" />

                {/* INSPECTIONS & DIRECTORY */}
                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Inspection Schedules')}
                  title="Inspection & Field Schedules"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Inspection Schedules'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <ClipboardCheck size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Applicant Directory')}
                  title="Applicant & Business Directory"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Applicant Directory'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Users size={20} />
                </button>

                <div className="w-9 border-t border-slate-200 dark:border-slate-800/80 my-1" />

                {/* OPERATIONS & TREASURY */}
                <button
                  type="button"
                  onClick={() => handleSubItemClick('Admin Payments Treasury')}
                  title="Payments & Official Receipts"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    activeTab === 'Admin Payments Treasury'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/35 shadow-sm'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Receipt size={20} />
                </button>
              </div>
            ) : (
            <div className="space-y-4">
              {/* PERMITTING PORTALS */}
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  PERMITTING PORTALS
                </p>

                {/* Business Permits & Licensing */}
                <button
                  onClick={() => handleSubItemClick('Admin Business Permit Portal')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Business Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Building2 size={18} className={`shrink-0 ${activeTab === 'Admin Business Permit Portal' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Business Permits &amp; Licensing
                  </p>
                </button>

                {/* Building Permit & Construction */}
                <button
                  onClick={() => handleSubItemClick('Admin Building Permit Portal')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Building Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Building size={18} className={`shrink-0 ${activeTab === 'Admin Building Permit Portal' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Building Permit &amp; Construction
                  </p>
                </button>

                {/* Franchise & Transportation Portal */}
                <button
                  onClick={() => handleSubItemClick('Admin Transport Permit Portal')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Transport Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Bus size={18} className={`shrink-0 ${activeTab === 'Admin Transport Permit Portal' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Franchise &amp; Transportation
                  </p>
                </button>

                {/* Barangay Clearance & Community Services */}
                <button
                  onClick={() => handleSubItemClick('Admin Barangay Permit Portal')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Barangay Permit Portal'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Landmark size={18} className={`shrink-0 ${activeTab === 'Admin Barangay Permit Portal' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Barangay Clearance &amp; Services
                  </p>
                </button>
              </div>

              {/* SECTION 2: INSPECTIONS & DIRECTORY */}
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  INSPECTIONS &amp; DIRECTORY
                </p>

                {/* Inspection & Field Schedules */}
                <button
                  onClick={() => handleSubItemClick('Admin Inspection Schedules')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Inspection Schedules'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <ClipboardCheck size={18} className={`shrink-0 ${activeTab === 'Admin Inspection Schedules' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Inspection &amp; Field Schedules
                  </p>
                </button>

                {/* Applicant & Business Directory */}
                <button
                  onClick={() => handleSubItemClick('Admin Applicant Directory')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Applicant Directory'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Users size={18} className={`shrink-0 ${activeTab === 'Admin Applicant Directory' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Applicant &amp; Business Directory
                  </p>
                </button>
              </div>

              {/* SECTION 3: OPERATIONS & TREASURY */}
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  OPERATIONS &amp; TREASURY
                </p>

                {/* Payments & Official Receipts */}
                <button
                  onClick={() => handleSubItemClick('Admin Payments Treasury')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative ${
                    activeTab === 'Admin Payments Treasury'
                      ? 'bg-blue-50 dark:bg-[#16233B] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Receipt size={18} className={`shrink-0 ${activeTab === 'Admin Payments Treasury' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold leading-tight truncate min-w-0 flex-1">
                    Payments &amp; Official Receipts
                  </p>
                </button>
              </div>
            </div>
            )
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
      </aside>
    </>
  );
};