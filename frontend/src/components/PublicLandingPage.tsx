import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Building2,
  Building,
  Bus,
  QrCode,
  Sparkles,
  FileCheck2,
  Users,
  Globe,
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UserRole } from '../types';
import { LEGAL_DOCUMENTS } from '../data/publicPortalData';
import {
  AnnouncementsView,
  HowItWorksView,
  LegalsDirectoryView,
  LegalDocumentReaderView
} from './public/PublicSubPages';

interface PublicLandingPageProps {
  onNavigateToLogin?: (role?: UserRole) => void;
}

type PublicNavKey = 'home' | 'announcements' | 'how-it-works' | 'legals';

export const PublicLandingPage: React.FC<PublicLandingPageProps> = ({ onNavigateToLogin }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, setLanguage } = useLanguage();
  const isTl = language === 'tl';

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Derive active page directly from the real browser URL
  const pathname = location.pathname;
  const isAnnouncements = pathname === '/announcements';
  const isHowItWorks = pathname === '/how-it-works';
  const isLegalDirectory = pathname === '/legal';
  const isLegalReader = pathname.startsWith('/legal/') && pathname.length > '/legal/'.length;
  const legalSlug = isLegalReader ? pathname.replace('/legal/', '').split('/')[0] : '';

  const activeNav: PublicNavKey = isAnnouncements
    ? 'announcements'
    : isHowItWorks
      ? 'how-it-works'
      : isLegalDirectory || isLegalReader
        ? 'legals'
        : 'home';

  // Maintain crisp civic light mode & standard 16px root scale on all public pages
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains('dark');
    const applyLightAndScale = () => {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      root.style.fontSize = '16px';
    };
    applyLightAndScale();
    const rafId = window.requestAnimationFrame(applyLightAndScale);

    return () => {
      window.cancelAnimationFrame(rafId);
      root.style.fontSize = '';
      try {
        const saved = localStorage.getItem('govserve_theme_mode');
        if (saved === 'dark' || (!saved && hadDark)) {
          root.classList.add('dark');
          root.style.colorScheme = 'dark';
        }
      } catch {
        // Ignore storage errors
      }
    };
  }, []);

  // Scroll smoothly to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const handleGoToSignIn = (role?: UserRole) => {
    setMobileMenuOpen(false);
    if (onNavigateToLogin) {
      onNavigateToLogin(role);
    } else {
      navigate('/login');
    }
  };

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(path);
    }
  };

  const handleGoToFeatures = () => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems: { id: PublicNavKey; path: string; label: string }[] = [
    { id: 'home', path: '/', label: isTl ? 'Tahanan' : 'Home' },
    { id: 'announcements', path: '/announcements', label: isTl ? 'Mga Anunsyo' : 'Announcements' },
    { id: 'how-it-works', path: '/how-it-works', label: isTl ? 'Paano Gumagana' : 'How It Works' },
    { id: 'legals', path: '/legal', label: isTl ? 'Legal' : 'Legals' },
  ];

  const stats = [
    {
      index: '01',
      value: '100%',
      label: isTl ? 'Digital na Proseso' : 'Digital Process',
    },
    {
      index: '02',
      value: '24/7',
      label: isTl ? 'Akses sa Sistema' : 'System Access',
    },
    {
      index: '03',
      value: '5',
      label: isTl ? 'Pangunahing Permit Modules' : 'Core Permit Modules',
    },
    {
      index: '04',
      value: 'Real-time',
      label: isTl ? 'Status at Updates' : 'Updates',
    },
  ];

  const features = [
    {
      index: '01',
      title: isTl ? 'Business Permit & Paglilisensya' : 'Business Permit & Licensing',
      description: isTl
        ? 'Online na rehistro ng bagong negosyo, taunang renewal, BPLO clearance, at awtomatikong tax assessment.'
        : 'Online new business registrations, annual renewals, BPLO clearance endorsements, and transparent tax assessments.',
      icon: Building2,
    },
    {
      index: '02',
      title: isTl ? 'Aplikasyon sa Building Permit' : 'Building Permit Filing',
      description: isTl
        ? 'Pagsusumite ng architectural plans, structural blueprints, at teknikal na pagsusuri mula sa Office of the Building Official.'
        : 'Digital submission of architectural plans, structural blueprints, and OBO technical evaluations in one workspace.',
      icon: Building,
    },
    {
      index: '03',
      title: isTl ? 'Prangkisa at Transportasyon (MTOP)' : 'Franchise & Transport Permits',
      description: isTl
        ? 'Aplikasyon ng prangkisa ng traysikel at pampublikong sasakyan, taunang renewal, route amendment, at special trip clearance.'
        : 'MTOP tricycle and public transport franchise applications, annual renewals, route amendments, and special trip permits.',
      icon: Bus,
    },
    {
      index: '04',
      title: isTl ? 'Barangay Clearance Integration' : 'Barangay Clearance Integration',
      description: isTl
        ? 'Pinag-isang pag-file ng Barangay Business Clearance at digital na beripikasyon ng fiscal year endorsement.'
        : 'Unified Barangay Business Clearance filing with digital endorsement routing and fiscal year verification.',
      icon: ShieldCheck,
    },
    {
      index: '05',
      title: isTl ? 'E-Permit at QR Code Tracker' : 'E-Permit & QR Verification',
      description: isTl
        ? 'Subaybayan ang status ng aplikasyon nang live at i-verify ang pagiging lehitimo ng mga digital QR e-permit.'
        : 'Track permit applications in real time and verify official tamper-proof municipal permits using QR authenticity codes.',
      icon: QrCode,
    },
    {
      index: '06',
      title: isTl ? 'AI Document Verification' : 'AI Document Verification',
      description: isTl
        ? 'Awtomatikong OCR document reading, pagsusuri laban sa pekeng dokumento, at ARTA-compliant audit logs.'
        : 'Automated OCR scanning, forensic tampering detection, and ARTA RA 11032 compliant evaluation audit trails.',
      icon: Sparkles,
    },
  ];

  const containerCls =
    'mx-auto w-[calc(100%-32px)] sm:w-[min(1180px,calc(100%-40px))] 2xl:w-[min(1360px,calc(100%-64px))]';

  return (
    <div
      id="home"
      className="govserve-public-light govserve-civic-font min-h-screen bg-[#f8fafc] text-[#1e293b] antialiased selection:bg-[#1870d5]/15 selection:text-[#0f2c59]"
    >
      {/* ================================================================= */}
      {/* STICKY TOP NAVIGATION BAR (SHARED ACROSS ALL PUBLIC PAGES)        */}
      {/* ================================================================= */}
      <header className="sticky top-0 z-30 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-md">
        <div
          className={`${containerCls} flex h-[71px] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]`}
        >
          {/* Left: Official Seal & Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="h-[48px] w-[48px] shrink-0 overflow-hidden rounded-full border border-[#e2e8f0] bg-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              <img
                src="/government-logo.png"
                alt="GovServe Official Seal"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="text-[16px] font-semibold leading-[21.6px] tracking-[-0.01em] text-[#1e293b]">
                GOVSERVE
              </div>
              <div className="text-[12px] font-normal leading-[16.2px] text-[#5b6b7f]">
                {isTl ? 'Pamamahala ng Permit at Lisensya' : 'Permits & Licensing Management'}
              </div>
            </div>
          </button>

          {/* Center: Exact 4-Tab Pill Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.path)}
                  className={`rounded-full px-[13.6px] py-[8px] text-[14.4px] leading-[22px] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1870d5]/12 font-semibold text-[#1870d5]'
                      : 'font-medium text-[#1e293b] hover:bg-[#1870d5]/8 hover:text-[#1870d5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Language Switcher + Sign In CTA */}
          <div className="hidden lg:flex items-center justify-end gap-2.5">
            <div
              className="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-white px-[4px] py-[3px] shadow-[0_1px_2px_rgba(15,44,89,0.04)]"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-[#5b6b7f]" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-full px-[9.6px] py-[5.4px] text-[12.5px] leading-none font-semibold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#1870d5] text-white shadow-xs'
                    : 'text-[#5b6b7f] hover:text-[#0f2c59]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('tl')}
                className={`rounded-full px-[9.6px] py-[5.4px] text-[12.5px] leading-none font-semibold transition-all cursor-pointer ${
                  language === 'tl'
                    ? 'bg-[#1870d5] text-white shadow-xs'
                    : 'text-[#5b6b7f] hover:text-[#0f2c59]'
                }`}
              >
                Filipino
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleGoToSignIn()}
              className="inline-flex items-center justify-center rounded-full bg-[#1870d5] px-[14px] py-[7px] text-[13.4px] leading-[16.8px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(24,112,213,0.58)] transition-all hover:bg-[#1563bb] active:scale-[0.98] cursor-pointer"
            >
              {isTl ? 'Mag-sign In' : 'Sign In'}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#0f2c59] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#e2e8f0] bg-white px-5 py-4 space-y-3 shadow-lg">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.path)}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    activeNav === item.id
                      ? 'bg-[#1870d5]/12 text-[#1870d5]'
                      : 'text-[#1e293b] hover:bg-[#f8fbff]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#eef2f7]">
              <div className="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#f8fafc] p-1">
                <Globe className="ml-2 h-3.5 w-3.5 text-[#5b6b7f]" />
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    language === 'en' ? 'bg-[#1870d5] text-white' : 'text-[#5b6b7f]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('tl')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    language === 'tl' ? 'bg-[#1870d5] text-white' : 'text-[#5b6b7f]'
                  }`}
                >
                  Filipino
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleGoToSignIn()}
                className="rounded-full bg-[#1870d5] px-5 py-2 text-xs font-semibold text-white shadow-sm cursor-pointer"
              >
                {isTl ? 'Mag-sign In' : 'Sign In'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ================================================================= */}
      {/* DYNAMIC ROUTE CONTENT                                             */}
      {/* ================================================================= */}
      {isAnnouncements ? (
        <AnnouncementsView isTl={isTl} />
      ) : isHowItWorks ? (
        <HowItWorksView isTl={isTl} onGoToSignIn={handleGoToSignIn} />
      ) : isLegalDirectory ? (
        <LegalsDirectoryView isTl={isTl} />
      ) : isLegalReader ? (
        <LegalDocumentReaderView slug={legalSlug} isTl={isTl} />
      ) : (
        <>
          {/* =============================================================== */}
          {/* HOME: HERO SECTION + EMBEDDED 4-COLUMN STATS STRIP              */}
          {/* =============================================================== */}
          <section
            className="relative overflow-hidden border-b border-[#e2e8f0]"
            style={{
              backgroundImage: `
                radial-gradient(640px 440px at 78% 14%, rgba(24, 112, 213, 0.13), transparent 68%),
                radial-gradient(500px 320px at 8% 0%, rgba(241, 196, 15, 0.08), transparent 68%),
                linear-gradient(180deg, #f8fbff 0%, #f8fafc 100%)
              `,
            }}
          >
            {/* Subtle Editorial Blueprint Grid */}
            <div className="landing-blueprint-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className={`${containerCls} relative z-10 pt-12 pb-12 lg:pt-16 lg:pb-16`}>
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(400px,0.84fr)] lg:gap-[clamp(40px,6vw,96px)]">
                {/* Hero Left Column */}
                <div className="animate-landing-card-in">
                  {/* Eyebrow Pill */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#1870d5]/20 bg-white/75 px-[14px] py-[10px] backdrop-blur-sm shadow-[0_2px_10px_-4px_rgba(15,44,89,0.08)]">
                    <ShieldCheck className="h-4 w-4 text-[#1870d5]" />
                    <span className="text-[11.5px] leading-none font-extrabold uppercase tracking-[0.13em] text-[#0f2c59]">
                      {isTl ? 'PAMAMAHALA NG PERMIT AT LISENSYA' : 'GOVERNMENT PERMITS & LICENSING'}
                    </span>
                  </div>

                  {/* Display H1 */}
                  <h1 className="mt-6 max-w-[13ch] text-[clamp(48px,5.8vw,84px)] font-extrabold leading-[1.02] tracking-[-0.055em] text-[#0f2c59]">
                    {isTl ? (
                      <>
                        Permit at Lisensya,
                        <span className="block text-[#1870d5]">mabilis at simple.</span>
                      </>
                    ) : (
                      <>
                        Permits &amp; Licensing,
                        <span className="block text-[#1870d5]">beautifully simple.</span>
                      </>
                    )}
                  </h1>

                  {/* Subheadline */}
                  <p className="mt-6 max-w-[54ch] text-[17.5px] leading-[1.7] text-[#5b6b7f]">
                    {isTl
                      ? 'Pabilisin ang rehistro at renewal ng Business Permit, aplikasyon sa Building Permit, prangkisa ng transportasyon (MTOP), at Barangay Clearance sa iisang digital na plataporma.'
                      : 'Streamline Business Permit registrations and renewals, Building Permit filings, Franchise & Transport clearances, and Barangay clearances all in one unified digital platform.'}
                  </p>

                  {/* Primary CTA */}
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleGoToSignIn()}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#1870d5] px-[27px] py-[13.5px] text-[16px] leading-[20px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(24,112,213,0.68)] transition-all hover:bg-[#1563bb] hover:shadow-[0_18px_36px_-12px_rgba(24,112,213,0.78)] active:scale-[0.98] cursor-pointer"
                    >
                      <span>{isTl ? 'Mag-sign In' : 'Sign In'}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

                {/* Hero Right Column: 3D Tilted Showcase Card + 2 Floating Badges */}
                <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center py-10 lg:min-h-[460px] [perspective:1100px]">
                  <div
                    className="animate-landing-orb pointer-events-none absolute top-[6%] right-[2%] h-[350px] w-[350px] rounded-full blur-[1.5px]"
                    style={{
                      background:
                        'radial-gradient(circle at 35% 35%, rgba(210, 228, 252, 0.92) 0%, rgba(190, 215, 248, 0.78) 65%, rgba(180, 208, 246, 0.55) 100%)',
                    }}
                  />

                  <div className="pointer-events-none absolute bottom-[6%] left-[4%] h-28 w-28 rounded-full border-[14px] border-[#dbe7f7]/90" />

                  <div className="animate-landing-card-tilt relative z-10 w-[min(412px,86%)] rounded-[20px] border border-white bg-white/95 p-[19px] backdrop-blur-[18px] shadow-[0_32px_80px_-24px_rgba(15,44,89,0.38),0_0_0_8px_rgba(214,226,244,0.75)]">
                    <div className="flex items-center justify-between text-[11.5px] leading-[18.4px]">
                      <span className="font-bold text-[#067647]">
                        {isTl ? '24/7 Akses sa Sistema' : '24/7 System Access'}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[#7a8595]">
                        GOVSERVE / BPLO
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fd] text-[#1870d5]">
                        <FileCheck2 className="h-[18px] w-[18px]" />
                      </div>
                      <div>
                        <p className="text-[11.8px] font-medium text-[#5b6b7f]">
                          {isTl ? 'Ang iyong online na permitting desk' : 'Your municipal permitting desk, online'}
                        </p>
                        <h2 className="text-[16.8px] leading-[21.8px] font-bold tracking-[-0.015em] text-[#0f2c59]">
                          {isTl ? 'Ano ang nais mong gawin?' : 'What would you like to do?'}
                        </h2>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <button
                        type="button"
                        onClick={() => handleGoToSignIn('user')}
                        className="group flex w-full items-center justify-between rounded-[14px] border border-[#eef2f7] bg-[#f8fbff] px-[11.2px] py-[11px] text-left transition-all hover:border-[#1870d5]/25 hover:bg-[#eef5ff] cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-bold text-[#1870d5]">01</span>
                          <span className="text-[13.4px] leading-[21.4px] font-semibold text-[#0f2c59]">
                            {isTl ? 'Mag-apply ng permit o lisensya' : 'Apply for a permit or license'}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#1870d5] transition-transform duration-200 group-hover:translate-x-1" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('/track')}
                        className="group flex w-full items-center justify-between rounded-[14px] border border-[#eef2f7] bg-[#f8fbff] px-[11.2px] py-[11px] text-left transition-all hover:border-[#1870d5]/25 hover:bg-[#eef5ff] cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-bold text-[#1870d5]">02</span>
                          <span className="text-[13.4px] leading-[21.4px] font-semibold text-[#0f2c59]">
                            {isTl ? 'Subaybayan ang aplikasyon at QR' : 'Track application & QR permit'}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#1870d5] transition-transform duration-200 group-hover:translate-x-1" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleNavClick('/how-it-works')}
                        className="group flex w-full items-center justify-between rounded-[14px] border border-[#eef2f7] bg-[#f8fbff] px-[11.2px] py-[11px] text-left transition-all hover:border-[#1870d5]/25 hover:bg-[#eef5ff] cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-bold text-[#1870d5]">03</span>
                          <span className="text-[13.4px] leading-[21.4px] font-semibold text-[#0f2c59]">
                            {isTl ? 'Tingnan ang mga kinakailangan' : 'Check eligibility & requirements'}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#1870d5] transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#eef2f7] pt-3">
                      <span className="text-[11px] font-medium text-[#7a8595]">
                        {isTl ? '100% Digital na Proseso · Live Updates' : '100% Digital Process · Real-time Updates'}
                      </span>
                      <div className="h-7 w-7 rounded-full border border-[#f1c40f]/70 bg-white p-0.5 shadow-xs">
                        <img
                          src="/government-logo.png"
                          alt="GovServe Seal"
                          className="h-full w-full rounded-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Floating Badge 1: Top-Right */}
                  <div className="animate-landing-float absolute top-[10%] right-0 z-20 flex items-center gap-2.5 rounded-[14px] border border-white/90 bg-white/95 px-[12.8px] py-[11.2px] backdrop-blur-md shadow-[0_18px_40px_-14px_rgba(15,44,89,0.22)]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fd] text-[#1870d5]">
                      <QrCode className="h-4 w-4" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[12.5px] font-bold text-[#0f2c59]">E-Permit &amp; QR Tracking</p>
                      <p className="mt-0.5 text-[10.9px] text-[#5b6b7f]">
                        {isTl ? 'Live status at release updates' : 'Permit status & release updates'}
                      </p>
                    </div>
                  </div>

                  {/* Floating Badge 2: Bottom-Left */}
                  <div className="animate-landing-float-reverse absolute bottom-[8%] left-0 z-20 flex items-center gap-2.5 rounded-[14px] border border-white/90 bg-white/95 px-[12.8px] py-[11.2px] backdrop-blur-md shadow-[0_18px_40px_-14px_rgba(15,44,89,0.22)]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fdf6d9] text-[#8a6a08]">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[12.5px] font-bold text-[#0f2c59]">
                        {isTl ? 'Portal ng Mamamayan' : 'Citizen Portal'}
                      </p>
                      <p className="mt-0.5 text-[10.9px] text-[#5b6b7f]">
                        {isTl ? 'Personal na dashboard' : 'Personal dashboard'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded 4-Column Stats Strip */}
              <div className="mt-14 border-t border-[#e2e8f0] pt-8 lg:mt-20">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e2e8f0]">
                  {stats.map((stat, idx) => (
                    <div
                      key={stat.index}
                      className={`py-4 md:py-1 ${idx === 0 ? 'md:pr-6' : 'md:px-6'}`}
                    >
                      <div className="font-mono text-[11px] font-bold text-[#1870d5]">
                        {stat.index}
                      </div>
                      <div className="mt-1 text-[23px] font-extrabold tracking-[-0.02em] text-[#0f2c59]">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-[12px] font-medium text-[#5b6b7f]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* HOME: FEATURES SECTION (6-CARD HAIRLINE GRID)                   */}
          {/* =============================================================== */}
          <section id="features" className="bg-white py-20 lg:py-24">
            <div className={containerCls}>
              <div className="max-w-2xl">
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#0f2c59]">
                  {isTl ? 'MGA SERBISYO' : 'FEATURES'}
                </p>
                <h2 className="mt-3 text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0f2c59]">
                  {isTl
                    ? 'Kumpletong Sistema ng Permits & Licensing'
                    : 'Complete Permits & Licensing Management Suite'}
                </h2>
                <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#5b6b7f]">
                  {isTl
                    ? 'Lahat ng kailangan mo upang mag-apply, magpa-verify, at sumubaybay sa mga municipal permit at lisensya ng negosyo.'
                    : 'Everything you need to apply for, verify, and track local government permits, business licenses, and regulatory clearances.'}
                </p>
              </div>

              <div className="mt-12 overflow-hidden rounded-[18px] border border-[#e2e8f0] bg-[#e2e8f0] grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-3">
                {features.map((feat) => {
                  const IconComp = feat.icon;
                  return (
                    <div
                      key={feat.index}
                      className="group flex min-h-[244px] flex-col justify-between bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fbfdff]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[12px] font-bold text-[#1870d5]">
                            {feat.index}
                          </span>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1870d5]/12 text-[#1870d5] transition-colors group-hover:bg-[#1870d5] group-hover:text-white">
                            <IconComp className="h-5 w-5" />
                          </div>
                        </div>

                        <h3 className="mt-7 text-[19px] font-bold tracking-[-0.015em] text-[#0f2c59]">
                          {feat.title}
                        </h3>
                        <p className="mt-2.5 text-[14.2px] leading-[1.65] text-[#5b6b7f]">
                          {feat.description}
                        </p>
                      </div>

                      <div className="mt-6 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#1870d5] to-[#f1c40f] transition-all duration-300 group-hover:w-20" />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* HOME: CITIZEN PORTAL CTA BANNER                                 */}
          {/* =============================================================== */}
          <section className="bg-white pb-20">
            <div className={containerCls}>
              <div
                className="flex flex-col items-start justify-between gap-8 rounded-[18px] p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14 shadow-[0_28px_70px_-34px_rgba(15,44,89,0.65)]"
                style={{
                  backgroundImage: 'linear-gradient(120deg, #0d2b58, #17447e 58%, #2469ad)',
                }}
              >
                <div className="max-w-2xl">
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.15em] text-[#a9c9ef]">
                    {isTl ? 'PORTAL NG MAMAMAYAN' : 'CITIZEN PORTAL'}
                  </p>
                  <h2 className="mt-3 text-[clamp(26px,3.2vw,42px)] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                    {isTl
                      ? 'Personal na permitting dashboard para sa bawat mamamayan at negosyante.'
                      : 'A personal permitting dashboard for every citizen and business owner.'}
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-[1.65] text-[#cfe0f6]">
                    {isTl
                      ? 'Pamahalaan ang lahat ng iyong permit applications, subaybayan ang mga renewal, at i-download ang QR-verified e-permits kahit kailan.'
                      : 'Manage all your permit filings, monitor evaluation milestones, and access official QR-verified e-permits anytime, anywhere.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleGoToSignIn()}
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-[#0f2c59] shadow-lg transition-all hover:bg-[#eef5ff] active:scale-[0.98] cursor-pointer"
                >
                  <span>{isTl ? 'Mag-sign In' : 'Sign In'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ================================================================= */}
      {/* EDITORIAL FOOTER (SHARED ACROSS ALL PUBLIC PAGES)                 */}
      {/* ================================================================= */}
      <footer className="relative overflow-hidden bg-white pt-16 pb-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#f1c40f]/90 via-[#1870d5] to-[#f1c40f]/90" />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'radial-gradient(900px 120px at 50% 0%, rgba(24, 112, 213, 0.14), transparent)',
          }}
        />

        <div className={`${containerCls} relative z-10`}>
          {/* Footer Brand Header Row */}
          <div className="flex flex-col gap-5 border-b border-[#e2e8f0] pb-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-[54px] w-[54px] shrink-0 rounded-full border-2 border-[#f1c40f]/75 bg-white p-0.5 shadow-[0_0_24px_rgba(241,196,15,0.28)]">
                <img
                  src="/government-logo.png"
                  alt="GovServe Seal"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[19px] font-extrabold tracking-[-0.02em] text-[#0f2c59]">
                    GOVSERVE
                  </span>
                  <span className="rounded-full border border-[#f6e6a6] bg-[#fdf6d9] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#8a6a08]">
                    PERMITS &amp; LICENSING MANAGEMENT
                  </span>
                </div>
                <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-[#5b6b7f]">
                  {isTl
                    ? 'Opisyal na digital na plataporma ng Lokal na Pamahalaan para sa mabilis, malinaw, at ligtas na pagproseso ng mga permit at lisensya.'
                    : 'Unified local government digital platform delivering fast, transparent, and tamper-proof business, building, transport, and barangay permitting.'}
                </p>
              </div>
            </div>
          </div>

          {/* 3-Column Link Directory */}
          <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Column 1: Features */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0f2c59]">
                {isTl ? 'MGA SERBISYO' : 'FEATURES'}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {features.map((feat) => (
                  <li key={feat.index}>
                    <button
                      type="button"
                      onClick={handleGoToFeatures}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] text-[#5b6b7f] transition-colors hover:text-[#1870d5] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-[#1870d5]/70 transition-transform group-hover:translate-x-0.5" />
                      <span>{feat.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: System Access */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0f2c59]">
                {isTl ? 'AKSES SA SISTEMA' : 'SYSTEM ACCESS'}
              </h4>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => handleGoToSignIn()}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] text-[#5b6b7f] transition-colors hover:text-[#1870d5] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#1870d5]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{isTl ? 'Mag-sign In' : 'Sign In'}</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/how-it-works')}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] text-[#5b6b7f] transition-colors hover:text-[#1870d5] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#1870d5]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{isTl ? 'Paano Gumagana' : 'How It Works'}</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/announcements')}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] text-[#5b6b7f] transition-colors hover:text-[#1870d5] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#1870d5]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{isTl ? 'Mga Anunsyo' : 'Announcements'}</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/track')}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] text-[#5b6b7f] transition-colors hover:text-[#1870d5] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#1870d5]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{isTl ? 'E-Permit & QR Tracker' : 'Public E-Permit Tracker'}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Legals (Direct URL Links to All 6 Docs + Directory) */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0f2c59]">
                {isTl ? 'MGA LEGAL NA DOKUMENTO' : 'LEGALS'}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {LEGAL_DOCUMENTS.map((doc) => (
                  <li key={doc.slug}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(`/legal/${doc.slug}`)}
                      className="group inline-flex items-center gap-1.5 text-left text-[13.5px] text-[#5b6b7f] transition-colors hover:text-[#1870d5] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#1870d5]/70 transition-transform group-hover:translate-x-0.5" />
                      <span>{isTl ? doc.titleTl : doc.titleEn}</span>
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/legal')}
                    className="group inline-flex items-center gap-1.5 text-left text-[13.5px] font-semibold text-[#1870d5] transition-colors hover:text-[#1563bb] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    <span>{isTl ? 'Lahat ng legal na dokumento' : 'All legal documents'}</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#eef2f7] pt-6 sm:flex-row">
            <p className="text-[12.5px] font-medium text-[#7a8595]">
              © 2026 GOVSERVE. {isTl ? 'Lahat ng karapatan ay nakalaan.' : 'All rights reserved.'}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-4 py-1.5 text-[12px] font-semibold text-[#0f2c59] transition-colors hover:border-[#1870d5]/40 hover:bg-[#eaf2fd] hover:text-[#1870d5] cursor-pointer"
            >
              <span>{isTl ? 'Bumalik sa itaas' : 'Back to top'}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
