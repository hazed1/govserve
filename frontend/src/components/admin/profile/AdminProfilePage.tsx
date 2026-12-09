import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Camera,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export const ADMIN_PHOTO_STORAGE_KEY = 'govserve_admin_profile_photo';

interface AdminProfilePageProps {
  onPhotoUpdated?: (photoDataUrl: string) => void;
}

export const AdminProfilePage: React.FC<AdminProfilePageProps> = ({ onPhotoUpdated }) => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'account' | 'personal'>('account');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Two-Factor Authentication (2FA) State
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(user?.mfaEnabled ?? true);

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

  // Saved Profile Photo (DataURL in localStorage)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ADMIN_PHOTO_STORAGE_KEY);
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
          localStorage.setItem(ADMIN_PHOTO_STORAGE_KEY, result);
        } catch {
          // Ignore quota errors
        }
        window.dispatchEvent(new CustomEvent('govserve:admin-photo-updated', { detail: result }));
        onPhotoUpdated?.(result);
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

  const displayName = (user?.name || 'System Admin').toUpperCase();
  const displayEmail = user?.email || 'admin@govserve.ph';
  const initials = (user?.name || 'SA')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const capabilities = [
    'Executive Dashboard & Permit Overview',
    'Building Permit & Construction Portal (17 QC-DBO Permits)',
    'Smart Risk, Fraud Detection & Forensic Review',
    'AI Audit Trail, Compliance Analytics & Policy Rules',
  ];

  return (
    <div className="max-w-4xl mx-auto py-2 pb-12 animate-in fade-in">
      {/* Toast Notification (Top-Center Viewport Portal) */}
      {toastMsg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] max-w-[92vw] bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2.5 text-xs pointer-events-auto">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span className="font-medium">{toastMsg}</span>
          </div>,
          document.body
        )}

      {/* Main Outer Profile Container (Matches Reference Dark-Navy Card Design) */}
      <div className="bg-white dark:bg-[#0D1629] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-lg overflow-hidden">
        {/* Top Profile Banner Header + 2-Tab Navigation */}
        <div className="bg-slate-50/80 dark:bg-[#101C36] border-b border-slate-200 dark:border-slate-800/80 px-6 pt-6">
          {/* Avatar + Name + Status + Change Photo */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#081022] border border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg border-2 border-slate-200 dark:border-slate-700 shrink-0 shadow-sm">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Admin Profile"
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
          {/* =============================================================== */}
          {/* TAB 1: ACCOUNT INFORMATION (PIC 1 DESIGN)                       */}
          {/* =============================================================== */}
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
                  {/* Current Password */}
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

                  {/* New Password & Confirm New Password */}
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

                  {/* Save New Password Button */}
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

          {/* =============================================================== */}
          {/* TAB 2: PERSONAL INFORMATION (PIC 2 DESIGN — PERMITS & LICENSING)*/}
          {/* =============================================================== */}
          {activeTab === 'personal' && (
            <div className="max-w-3xl mx-auto space-y-5">
              {/* Card 1: Official Identification & Office Details */}
              <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1326] border border-slate-200 dark:border-slate-800/90 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800/80">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck size={17} className="text-blue-500" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Admin Official Identification &amp; Office Details
                    </h3>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                    Verified Admin
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Designation / Role
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {user?.roleTitle || 'System Administrator'}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Department / Bureau
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {user?.department || 'Business Permits & Licensing / DBO'}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Local Government Unit
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      Quezon City Hall Complex — Regulatory &amp; Licensing Hub
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Official Email Address
                    </p>
                    <p className="mt-1 text-sm font-mono font-semibold text-blue-600 dark:text-blue-400">
                      {displayEmail}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Authorized Operational Capabilities */}
              <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1326] border border-slate-200 dark:border-slate-800/90 space-y-4">
                <div className="flex items-center space-x-2">
                  <Lock size={14} className="text-blue-500" />
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    AUTHORIZED OPERATIONAL CAPABILITIES
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center space-x-2.5 px-4 py-3 rounded-xl bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800/90 text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                      <span className="leading-snug">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
