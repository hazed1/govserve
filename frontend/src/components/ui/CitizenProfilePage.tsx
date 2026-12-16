import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Camera,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  CitizenProfileMenu,
  CITIZEN_PHOTO_STORAGE_KEY,
  CITIZEN_PHOTO_UPDATED_EVENT
} from './CitizenProfileMenu';

interface CitizenProfilePageProps {
  onNavigateToDashboard: () => void;
}

export const CitizenProfilePage: React.FC<CitizenProfilePageProps> = ({
  onNavigateToDashboard,
}) => {
  const { user, updateProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'account' | 'personal'>('account');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync theme with document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [theme]);

  // Two-Factor Authentication (2FA) State
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(user?.mfaEnabled ?? true);

  // Saved Profile Photo (DataURL in localStorage)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(CITIZEN_PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  // Change Password Form State
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showCurrent, setShowCurrent] = useState<boolean>(false);
  const [showNew, setShowNew] = useState<boolean>(false);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);

  // Feedback Toast / Inline Error
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 3500);
  };

  const handleToggleMfa = () => {
    const next = !mfaEnabled;
    setMfaEnabled(next);
    updateProfile({ mfaEnabled: next });
    showToast(
      next
        ? 'Two-Factor Authentication (2FA) enabled — 6-digit OTP via Gmail is now required for logins.'
        : 'Two-Factor Authentication (2FA) disabled.'
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setErrorMsg('Image size must be under 3 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setProfilePhoto(result);
        try {
          localStorage.setItem(CITIZEN_PHOTO_STORAGE_KEY, result);
        } catch {
          // ignore quota errors
        }
        window.dispatchEvent(new CustomEvent(CITIZEN_PHOTO_UPDATED_EVENT, { detail: result }));
        setErrorMsg(null);
        showToast('Profile photo updated successfully!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!currentPassword.trim()) {
      setErrorMsg('Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('New password and confirmation do not match.');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showToast('Password updated successfully!');
  };

  const displayName = (user?.name || 'Citizen User').toUpperCase();
  const displayEmail = user?.email || 'citizen@govserve.ph';
  const initials = (user?.name || 'CU')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      {/* Top-Center Viewport Toast Portal */}
      {toastMsg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] max-w-[92vw] bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2.5 text-xs pointer-events-auto">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span className="font-medium">{toastMsg}</span>
          </div>,
          document.body
        )}

      {/* Standalone Citizen Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#081022]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3 select-none">
            <div className="w-9 h-9 rounded-xl bg-white p-0.5 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-white/20 shrink-0">
              <img src="/government-logo.png" alt="GovServe Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base tracking-wide text-slate-900 dark:text-white leading-tight">
                GOVSERVE
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight hidden sm:block">
                Citizen Account &amp; Profile Settings
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              aria-label="Toggle theme"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <CitizenProfileMenu />
          </div>
        </div>
      </header>

      {/* Main Profile Card Body */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-14 animate-in fade-in">
        <div className="mb-4 flex items-center">
          <button
            type="button"
            onClick={onNavigateToDashboard}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700/70 transition-colors cursor-pointer shadow-2xs"
            title="Back to Portal"
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>
        </div>
        <div className="bg-white dark:bg-[#0D1629] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-lg overflow-hidden">
          {/* Top Profile Banner Header + 2-Tab Bar */}
          <div className="bg-slate-50/80 dark:bg-[#101C36] border-b border-slate-200 dark:border-slate-800/80 px-6 pt-6">
            {/* Avatar + Name + Status + Change Photo */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#081022] border border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg border-2 border-slate-200 dark:border-slate-700 shrink-0 shadow-sm">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Citizen Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-extrabold tracking-wide text-slate-900 dark:text-white">
                    {displayName}
                  </h2>
                  <div className="mt-1 flex items-center space-x-2 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Status:</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Change Photo Button */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-[#17233B] hover:bg-slate-200 dark:hover:bg-[#1F2E4D] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Camera size={14} />
                  <span>Change Photo</span>
                </button>
              </div>
            </div>

            {/* Centered 2-Tab Bar (Account Information & Personal Information ONLY) */}
            <div className="mt-5 flex items-center justify-center space-x-8">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('account');
                  setErrorMsg(null);
                }}
                className={`pb-3.5 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                  activeTab === 'account'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Account Information
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('personal');
                  setErrorMsg(null);
                }}
                className={`pb-3.5 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                  activeTab === 'personal'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Personal Information
              </button>
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-6 sm:p-8">
            {/* TAB 1: ACCOUNT INFORMATION */}
            {activeTab === 'account' && (
              <div className="max-w-2xl mx-auto space-y-6">
                {/* Email Address Display */}
                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    EMAIL ADDRESS
                  </label>
                  <div className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#131F38] border border-slate-200 dark:border-slate-800 font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {displayEmail}
                  </div>
                </div>

                {/* Two-Factor Authentication (2FA) Card */}
                <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-[#0A1326] border border-slate-200 dark:border-slate-800/90 flex items-center justify-between gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck size={17} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          Two-Factor Authentication (2FA)
                        </h3>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            mfaEnabled
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                              : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {mfaEnabled ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Require 6-digit OTP via Gmail for logins
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={mfaEnabled}
                    aria-label="Toggle Two-Factor Authentication"
                    onClick={handleToggleMfa}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                      mfaEnabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                        mfaEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Change Password Card */}
                <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1326] border border-slate-200 dark:border-slate-800/90 space-y-5">
                  <div className="flex items-center space-x-2">
                    <KeyRound size={16} className="text-blue-500" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Change Password
                    </h3>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center space-x-2">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleSavePassword} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrent ? 'text' : 'password'}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white dark:bg-[#111D35] border border-slate-200 dark:border-slate-700/80 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrent((p) => !p)}
                          className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                          aria-label="Toggle current password visibility"
                        >
                          {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showNew ? 'text' : 'password'}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Min. 8 characters"
                            className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white dark:bg-[#111D35] border border-slate-200 dark:border-slate-700/80 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNew((p) => !p)}
                            className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                            aria-label="Toggle new password visibility"
                          >
                            {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirm ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Repeat new password"
                            className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white dark:bg-[#111D35] border border-slate-200 dark:border-slate-700/80 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirm((p) => !p)}
                            className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                            aria-label="Toggle confirm password visibility"
                          >
                            {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                      >
                        <KeyRound size={14} />
                        <span>Save New Password</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* TAB 2: PERSONAL INFORMATION (CLEAN SINGLE CARD) */}
            {activeTab === 'personal' && (
              <div className="max-w-3xl mx-auto">
                <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1326] border border-slate-200 dark:border-slate-800/90 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800/80">
                    <div className="flex items-center space-x-2">
                      <ShieldCheck size={17} className="text-blue-500" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Citizen Identification &amp; Account Details
                      </h3>
                    </div>

                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                      Verified Citizen
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Full Name
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {user?.name || 'Citizen User'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Citizen ID Number
                      </p>
                      <p className="mt-1 text-sm font-mono font-bold text-slate-900 dark:text-white">
                        {user?.citizenId || 'PH-CITIZEN-00001'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Mobile Contact Number
                      </p>
                      <p className="mt-1 text-sm font-mono font-bold text-slate-900 dark:text-white">
                        {user?.phone || '+63 917 000 0001'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Official Email Address
                      </p>
                      <p className="mt-1 text-sm font-mono font-semibold text-blue-600 dark:text-blue-400 break-all">
                        {displayEmail}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Registered Business / Organization
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {user?.organization || 'Individual / Citizen Applicant'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Local Government Unit
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        Quezon City E-Services Portal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
