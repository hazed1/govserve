import React, { useState, useEffect, useRef } from 'react';
import {
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Globe,
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  Check
} from 'lucide-react';
import {
  useAuth,
  checkLoginLockout,
  getLoginAttempts,
  resetLoginAttempts,
  MAX_LOGIN_ATTEMPTS
} from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserRole } from '../../types';

interface LoginPageProps {
  onNavigateToLanding?: () => void;
  initialRole?: UserRole;
  initialMode?: 'signin' | 'signup';
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const CITIES = [
  'Caloocan City',
  'Quezon City',
  'Manila',
  'Makati City',
  'Pasig City',
  'Taguig City',
  'Mandaluyong City',
  'Marikina City',
  'Valenzuela City',
  'Malabon City',
  'Navotas City',
  'Others'
];

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigateToLanding,
  initialRole,
  initialMode = 'signin'
}) => {
  const {
    login,
    register,
    checkEmailExists,
    verifyOTP,
    sendOTPEmail,
    isLoading
  } = useAuth();
  const { language, setLanguage } = useLanguage();
  const isTl = language === 'tl';

  // View Modes: signin, otp, signup, forgot
  const [authMode, setAuthMode] = useState<'signin' | 'otp' | 'signup' | 'forgot'>(initialMode);

  // Sign In Form State
  const [identifier, setIdentifier] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe] = useState<boolean>(true);
  const [selectedRolePreset] = useState<UserRole>(() => initialRole || 'user');

  // OTP Verification State
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [targetEmail] = useState<string>('');
  const [targetName] = useState<string>('');
  const [isSendingOtp, setIsSendingOtp] = useState<boolean>(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState<boolean>(false);
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [expirySeconds, setExpirySeconds] = useState<number>(300);
  const [pendingRegData, setPendingRegData] = useState<any>(null);
  const [devOtpCode, setDevOtpCode] = useState<string | null>(null);

  // Sign Up Form State
  const [regFirstName, setRegFirstName] = useState<string>('');
  const [regLastName, setRegLastName] = useState<string>('');
  const [regMiddleName, setRegMiddleName] = useState<string>('');
  const [regSuffix, setRegSuffix] = useState<string>('');
  const [regBirthMonth, setRegBirthMonth] = useState<string>('');
  const [regBirthDay, setRegBirthDay] = useState<string>('');
  const [regBirthYear, setRegBirthYear] = useState<string>('');
  const [regCity, setRegCity] = useState<string>('');
  const [regCustomCity, setRegCustomCity] = useState<string>('');
  const [regHouseNo, setRegHouseNo] = useState<string>('');
  const [regStreet, setRegStreet] = useState<string>('');
  const [regBarangay, setRegBarangay] = useState<string>('');
  const [regWorking, setRegWorking] = useState<string>('no');
  const [regOccupation, setRegOccupation] = useState<string>('');
  const [regSex, setRegSex] = useState<string>('');
  const [regPhone, setRegPhone] = useState<string>('');
  const [regEmail, setRegEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [regPassword, setRegPassword] = useState<string>('');
  const [regConfirmPassword, setRegConfirmPassword] = useState<string>('');
  const [showRegPassword, setShowRegPassword] = useState<boolean>(false);

  // Status & Error Messages
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Login Lockout & Cooldown State
  const [loginCooldown, setLoginCooldown] = useState<number>(0);
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null);

  // Maintain crisp light mode & standard 16px root scale on the split-screen login page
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

  // Check lockout when identifier changes
  useEffect(() => {
    if (identifier.trim()) {
      const lockout = checkLoginLockout(identifier.trim());
      if (lockout.locked) {
        setLoginCooldown(lockout.remainingSeconds);
        setErrorMessage(
          `Too many failed login attempts (3/3). Please wait ${lockout.remainingSeconds} seconds before trying again.`
        );
      } else {
        const attempts = getLoginAttempts(identifier.trim());
        if (attempts.count > 0 && attempts.count < MAX_LOGIN_ATTEMPTS) {
          setRemainingAttempts(MAX_LOGIN_ATTEMPTS - attempts.count);
        } else {
          setRemainingAttempts(null);
        }
      }
    } else {
      setLoginCooldown(0);
      setRemainingAttempts(null);
    }
  }, [identifier]);

  // Cooldown countdown timer
  useEffect(() => {
    let timer: any;
    if (loginCooldown > 0) {
      timer = setInterval(() => {
        setLoginCooldown((prev) => {
          if (prev <= 1) {
            setErrorMessage(null);
            setRemainingAttempts(MAX_LOGIN_ATTEMPTS);
            if (identifier.trim()) {
              resetLoginAttempts(identifier.trim());
            }
            return 0;
          }
          const nextVal = prev - 1;
          setErrorMessage(
            `Too many failed login attempts (3/3). Please wait ${nextVal} second${nextVal === 1 ? '' : 's'} before trying again.`
          );
          return nextVal;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [loginCooldown, identifier]);

  // Resend Cooldown countdown
  useEffect(() => {
    let timer: any;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // 5-Minute OTP Expiry countdown
  useEffect(() => {
    let timer: any;
    if (authMode === 'otp' && expirySeconds > 0) {
      timer = setInterval(() => {
        setExpirySeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [authMode, expirySeconds]);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const switchMode = (mode: 'signin' | 'otp' | 'signup' | 'forgot') => {
    setAuthMode(mode);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (loginCooldown > 0) {
      setErrorMessage(
        `Too many failed login attempts (3/3). Please wait ${loginCooldown} seconds before trying again.`
      );
      return;
    }

    if (!identifier.trim()) {
      setErrorMessage(
        isTl
          ? 'Pakilagay ang iyong Email Address o Citizen / LGU ID.'
          : 'Please enter your email address.'
      );
      return;
    }
    if (!password) {
      setErrorMessage(isTl ? 'Pakilagay ang iyong password.' : 'Please enter your password.');
      return;
    }

    try {
      const result = await login(
        {
          identifier: identifier.trim(),
          password,
          rememberMe,
          role: selectedRolePreset
        },
        false
      );

      if (!result.success) {
        if (result.cooldownSeconds) {
          setLoginCooldown(result.cooldownSeconds);
          setRemainingAttempts(0);
        } else if (result.remainingAttempts !== undefined) {
          setRemainingAttempts(result.remainingAttempts);
        }
        setErrorMessage(
          result.message ||
            (isTl
              ? 'Hindi nakarehistro ang account na ito o mali ang password.'
              : 'Invalid email or password. Please try again or create a Citizen account.')
        );
        return;
      }

      setRemainingAttempts(null);
      setLoginCooldown(0);
      setSuccessMessage(
        isTl ? 'Matagumpay ang pag-sign in! Nagre-redirect...' : 'Sign in successful! Redirecting...'
      );
    } catch (err: any) {
      setErrorMessage(err?.message || 'Authentication failed. Please verify credentials.');
    }
  };

  const handleDigitChange = (index: number, value: string) => {
    const cleaned = value.replace(/[^0-9]/g, '');
    const updated = [...otpDigits];
    if (!cleaned) {
      updated[index] = '';
      setOtpDigits(updated);
      return;
    }
    updated[index] = cleaned.slice(-1);
    setOtpDigits(updated);
    setErrorMessage(null);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (!pasted) return;
    const updated = [...otpDigits];
    for (let i = 0; i < 6; i++) {
      updated[i] = pasted[i] || '';
    }
    setOtpDigits(updated);
    setErrorMessage(null);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanCode = otpDigits.join('').trim();
    if (cleanCode.length < 6) {
      setErrorMessage('Please enter the complete 6-digit verification code.');
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const res = await verifyOTP(cleanCode, targetEmail);
      if (!res.success) {
        setErrorMessage(res.message || 'Invalid verification code.');
        setIsVerifyingOtp(false);
        return;
      }

      if (pendingRegData) {
        const regRes = await register(pendingRegData);
        if (regRes.success) {
          setSuccessMessage('Email verified & account registered! Welcome to GovServe.');
        } else {
          setErrorMessage(regRes.message || 'Registration failed after verification.');
        }
        setPendingRegData(null);
      } else {
        setSuccessMessage('Account verified successfully! Opening your dashboard...');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to verify OTP code.');
      setIsVerifyingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isSendingOtp) return;
    setIsSendingOtp(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await sendOTPEmail(
        targetEmail,
        targetName,
        pendingRegData ? 'registration' : 'resend'
      );
      if (!res.success) {
        setErrorMessage(res.message || 'Failed to resend verification email.');
        if (res.cooldown) setResendCooldown(res.cooldown);
      } else {
        setResendCooldown(60);
        setExpirySeconds(300);
        setOtpDigits(['', '', '', '', '', '']);
        setDevOtpCode(res.code || null);
        setSuccessMessage(`A 6-digit verification code has been sent to ${targetEmail}`);
        setTimeout(() => inputRefs.current[0]?.focus(), 150);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to resend verification email.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleEmailChange = (val: string) => {
    setRegEmail(val);
    if (emailError) setEmailError(null);
  };

  const handleEmailBlur = async () => {
    const clean = regEmail.trim();
    if (!clean) {
      setEmailError(null);
      return;
    }
    const exists = await checkEmailExists(clean);
    if (exists) {
      setEmailError(
        isTl
          ? 'Ang email address na ito ay nakarehistro na.'
          : 'This email address is already registered. Please sign in instead.'
      );
    } else {
      setEmailError(null);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!regFirstName.trim() || !regLastName.trim()) {
      setErrorMessage('First name and Last name are required.');
      return;
    }
    if (!regBirthMonth || !regBirthDay || !regBirthYear) {
      setErrorMessage('Please provide your complete Birth Date.');
      return;
    }
    const parsedDay = parseInt(regBirthDay, 10);
    if (isNaN(parsedDay) || parsedDay < 1 || parsedDay > 31) {
      setErrorMessage('Please provide a valid Day (1-31).');
      return;
    }
    if (regBirthYear.length !== 4) {
      setErrorMessage('Please provide a valid 4-digit Year (e.g. 1998).');
      return;
    }
    if (!regCity || (regCity === 'Others' && !regCustomCity.trim())) {
      setErrorMessage('Please select or specify your City.');
      return;
    }
    if (!regStreet.trim() || !regBarangay.trim()) {
      setErrorMessage('Street and Barangay are required.');
      return;
    }
    if (!regSex) {
      setErrorMessage('Please select your Sex.');
      return;
    }
    if (!regPhone.trim() || regPhone.trim().length !== 11) {
      setErrorMessage('Please provide a valid 11-digit Mobile Number.');
      return;
    }
    if (!regEmail.trim()) {
      setErrorMessage('Email Address is required.');
      return;
    }

    const isAlreadyTaken = await checkEmailExists(regEmail.trim());
    if (isAlreadyTaken) {
      const msg = isTl
        ? 'Ang email address na ito ay nakarehistro na.'
        : 'This email address is already registered. Please sign in or use a different email.';
      setErrorMessage(msg);
      setEmailError(msg);
      return;
    }

    const hasLower = /[a-z]/.test(regPassword);
    const hasUpper = /[A-Z]/.test(regPassword);
    const hasNumber = /[0-9]/.test(regPassword);
    const hasMinLen = regPassword.length >= 8;
    if (!hasLower || !hasUpper || !hasNumber || !hasMinLen) {
      setErrorMessage(
        'Password must include a lowercase letter, an uppercase letter, a number, and at least 8 characters.'
      );
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage('Confirm password does not match.');
      return;
    }

    const finalCity = regCity === 'Others' ? regCustomCity.trim() : regCity;
    const constructedFullName = `${regFirstName.trim()} ${
      regMiddleName.trim() ? regMiddleName.trim() + ' ' : ''
    }${regLastName.trim()}${regSuffix ? ' ' + regSuffix : ''}`.trim();
    const constructedAddress = `${
      regHouseNo.trim() ? regHouseNo.trim() + ' ' : ''
    }${regStreet.trim()}, ${regBarangay.trim()}, ${finalCity}`.trim();
    const constructedBirthDate = `${regBirthMonth} ${regBirthDay}, ${regBirthYear}`;

    const regData = {
      fullName: constructedFullName,
      email: regEmail.trim(),
      citizenId: `PH-CITIZEN-${Math.floor(10000 + Math.random() * 90000)}`,
      phone: regPhone.trim(),
      role: 'user' as UserRole,
      password: regPassword,
      firstName: regFirstName.trim(),
      lastName: regLastName.trim(),
      middleName: regMiddleName.trim(),
      suffix: regSuffix,
      birthDate: constructedBirthDate,
      city: finalCity,
      houseNo: regHouseNo.trim(),
      street: regStreet.trim(),
      barangay: regBarangay.trim(),
      working: regWorking === 'yes',
      occupation: regOccupation.trim(),
      sex: regSex,
      address: constructedAddress
    };

    setIsSendingOtp(true);
    try {
      const regResult = await register(regData);
      if (regResult.success) {
        setSuccessMessage(
          isTl
            ? 'Matagumpay ang pagpaparehistro! Papasok na sa portal...'
            : 'Registration successful! Redirecting to portal...'
        );
      } else {
        setErrorMessage(regResult.message || 'Registration failed. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Registration failed. Please try again.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setErrorMessage(
        isTl ? 'Pakilagay ang iyong email address.' : 'Please enter your email address.'
      );
      return;
    }
    setErrorMessage(null);
    setSuccessMessage(
      isTl
        ? `Naipadala na ang password recovery instructions sa ${identifier}.`
        : `Password recovery instructions have been sent to ${identifier}.`
    );
    setTimeout(() => {
      switchMode('signin');
    }, 3000);
  };

  const inputBaseCls =
    'w-full rounded-[8px] border border-[#d9dee7] bg-[#fbfcfe] px-3.5 py-2.5 text-[14px] text-[#1b2436] placeholder:text-[#94a3b8] transition-all focus:border-[#1870d5] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#1870d5]/12';

  const pwHasLower = /[a-z]/.test(regPassword);
  const pwHasUpper = /[A-Z]/.test(regPassword);
  const pwHasNum = /[0-9]/.test(regPassword);
  const pwHasLen = regPassword.length >= 8;

  return (
    <div className="govserve-public-light govserve-civic-font min-h-dvh w-full bg-[#f9fafc] text-[#1b2436] antialiased lg:grid lg:grid-cols-2">
      {/* ================================================================= */}
      {/* LEFT PANEL: DEEP CIVIC NAVY BRANDING + WATERMARK SEAL             */}
      {/* ================================================================= */}
      <aside
        className="relative flex flex-col justify-between overflow-hidden px-8 py-8 text-white sm:px-12 sm:py-10 lg:sticky lg:top-0 lg:h-dvh lg:px-14 lg:py-11"
        style={{
          backgroundImage: 'linear-gradient(180deg, #10305e 0%, #0f2c59 55%, #0b2348 100%)',
        }}
      >
        {/* Oversized Centered Official Seal Watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
          <img
            src="/government-logo.png"
            alt="GovServe Official Seal Watermark"
            className="w-[min(82%,520px)] max-w-none opacity-20 mix-blend-screen"
          />
        </div>

        {/* Top-Left Eyebrow */}
        <div className="relative z-10">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white/85">
            {isTl ? 'PAMAMAHALA NG PERMIT AT LISENSYA' : 'PERMITS & LICENSING MANAGEMENT'}
          </p>
        </div>

        {/* Center Hero Title & Description */}
        <div className="relative z-10 my-10 flex flex-col items-center text-center lg:my-auto">
          <h1 className="max-w-[16ch] text-[clamp(30px,3.2vw,45px)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white drop-shadow-xs">
            {isTl
              ? 'Pamamahala ng Permit at Lisensya'
              : 'Permits and Licensing Management'}
          </h1>
          <p className="mt-5 max-w-[44ch] text-[14.5px] leading-[1.7] text-[#e7eefc]/85">
            {isTl
              ? 'Isang sentralisadong digital na plataporma para sa ligtas na pamamahala ng mga business permit, building approval, prangkisa ng transportasyon, at opisyal na e-permit.'
              : 'A centralized digital platform for securely managing local government business permits, building approvals, transport franchises, and digital e-permit releases.'}
          </p>
        </div>

        {/* Bottom-Left Official LGU Footer */}
        <div className="relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-white/75">
            {isTl
              ? 'REPUBLIKA NG PILIPINAS • LOKAL NA PAMAHALAAN'
              : 'REPUBLIC OF THE PHILIPPINES • LOCAL GOVERNMENT UNIT'}
          </p>
        </div>
      </aside>

      {/* ================================================================= */}
      {/* RIGHT PANEL: LIGHT FORM AREA + ELEVATED WHITE CARD                */}
      {/* ================================================================= */}
      <main className="flex min-h-[calc(100dvh-260px)] flex-col items-center justify-center bg-[#f9fafc] px-5 py-10 sm:px-8 lg:min-h-dvh">
        <div
          className={`w-full transition-all duration-300 ${
            authMode === 'signup' ? 'max-w-[540px]' : 'max-w-[404px]'
          }`}
        >
          {/* Top-Right Language Switcher Pill */}
          <div className="mb-3.5 flex justify-end">
            <div
              className="inline-flex items-center gap-1 rounded-full border border-[#e5eaf2] bg-[#f8fafc] p-1 shadow-[0_1px_2px_rgba(15,44,89,0.04)]"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="ml-2 mr-0.5 h-3.5 w-3.5 text-[#61708a]" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#1870d5] text-white shadow-xs'
                    : 'text-[#61708a] hover:text-[#0f2c58]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('tl')}
                className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-all cursor-pointer ${
                  language === 'tl'
                    ? 'bg-[#1870d5] text-white shadow-xs'
                    : 'text-[#61708a] hover:text-[#0f2c58]'
                }`}
              >
                Filipino
              </button>
            </div>
          </div>

          {/* Elevated Crisp White Card */}
          <div className="rounded-[14px] border border-[#edf0f4] bg-white px-7 pt-7 pb-6 shadow-[0_18px_45px_rgba(15,44,88,0.09)]">
            {/* Back to Homepage Pill */}
            <div className="mb-5">
              {authMode === 'signin' ? (
                <button
                  type="button"
                  onClick={() => onNavigateToLanding?.()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e3eaf5] bg-[#f4f7fc] px-3.5 py-1.5 text-[12px] font-semibold text-[#1870d5] transition-colors hover:bg-[#eaf2fd] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{isTl ? 'Bumalik sa homepage' : 'Back to homepage'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e3eaf5] bg-[#f4f7fc] px-3.5 py-1.5 text-[12px] font-semibold text-[#1870d5] transition-colors hover:bg-[#eaf2fd] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{isTl ? 'Bumalik sa Sign in' : 'Back to Sign in'}</span>
                </button>
              )}
            </div>

            {/* Alerts */}
            {errorMessage && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-[12.5px] font-medium text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            )}
            {successMessage && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-[12.5px] font-medium text-emerald-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* ----------------------------------------------------------- */}
            {/* MODE 1: UNIFIED SIGN IN                                     */}
            {/* ----------------------------------------------------------- */}
            {authMode === 'signin' && (
              <div>
                <h2 className="text-[31px] font-extrabold leading-tight tracking-[-0.03em] text-[#0f2c58]">
                  {isTl ? 'Mag-sign in' : 'Sign in'}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#61708a]">
                  {isTl
                    ? 'Dito pumapasok ang mga Citizen at LGU Admin account — awtomatiko naming bubuksan ang tamang dashboard para sa iyo.'
                    : 'Citizen and LGU admin accounts all sign in here — we open the right dashboard for your account.'}
                </p>

                <form onSubmit={handleSignInSubmit} className="mt-6 space-y-4">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="login-email"
                      className="mb-1.5 block text-[13px] font-semibold text-[#1b2436]"
                    >
                      {isTl ? 'Email' : 'Email'}
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="name@example.com"
                      className={inputBaseCls}
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="login-password"
                      className="mb-1.5 block text-[13px] font-semibold text-[#1b2436]"
                    >
                      {isTl ? 'Password' : 'Password'}
                    </label>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`${inputBaseCls} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute inset-y-0 right-2.5 flex items-center text-[#61708a] hover:text-[#0f2c58] cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remaining Attempts & Forgot Password Row */}
                  <div className="flex items-center justify-between pt-0.5">
                    {remainingAttempts !== null && loginCooldown === 0 ? (
                      <span className="text-[11.5px] font-medium text-amber-700">
                        {remainingAttempts} attempt{remainingAttempts === 1 ? '' : 's'} remaining
                      </span>
                    ) : (
                      <span />
                    )}
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-[12.5px] font-semibold text-[#1870d5] underline underline-offset-2 hover:text-[#125bb0] cursor-pointer"
                    >
                      {isTl ? 'Nakalimutan ang password?' : 'Forgot password?'}
                    </button>
                  </div>

                  {/* Primary Sign In Pill Button */}
                  <button
                    type="submit"
                    disabled={isLoading || loginCooldown > 0}
                    className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#1870d5] px-5 py-3 text-[14.5px] font-bold text-white shadow-[0_8px_20px_rgba(24,112,213,0.28)] transition-all hover:bg-[#125bb0] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99] cursor-pointer"
                  >
                    {isLoading ? (
                      <span>{isTl ? 'Sinusuri...' : 'Signing in...'}</span>
                    ) : loginCooldown > 0 ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        Wait {loginCooldown}s
                      </span>
                    ) : (
                      <>
                        <span>{isTl ? 'Mag-sign in' : 'Sign in'}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>

                {/* Subtle Registration Switch */}
                <div className="mt-5 border-t border-[#eef2f7] pt-4 text-center text-[12.5px] text-[#61708a]">
                  {isTl ? 'Wala pang Citizen account?' : "Don't have a Citizen account yet?"}{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-[#1870d5] hover:text-[#125bb0] hover:underline cursor-pointer"
                  >
                    {isTl ? 'Mag-rehistro' : 'Create an account'}
                  </button>
                </div>
              </div>
            )}

            {/* ----------------------------------------------------------- */}
            {/* MODE 2: FORGOT PASSWORD                                     */}
            {/* ----------------------------------------------------------- */}
            {authMode === 'forgot' && (
              <div>
                <h2 className="text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#0f2c58]">
                  {isTl ? 'I-reset ang Password' : 'Forgot password'}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#61708a]">
                  {isTl
                    ? 'Ilagay ang iyong nakarehistrong email address upang makatanggap ng password recovery instructions.'
                    : 'Enter your registered email address and we will send password recovery instructions.'}
                </p>

                <form onSubmit={handleForgotPasswordSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="forgot-email"
                      className="mb-1.5 block text-[13px] font-semibold text-[#1b2436]"
                    >
                      Email
                    </label>
                    <input
                      id="forgot-email"
                      type="email"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="name@example.com"
                      className={inputBaseCls}
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1870d5] px-5 py-3 text-[14.5px] font-bold text-white shadow-[0_8px_20px_rgba(24,112,213,0.28)] transition-all hover:bg-[#125bb0] cursor-pointer"
                  >
                    <span>{isTl ? 'Ipadala ang Recovery Link' : 'Send recovery instructions'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            )}

            {/* ----------------------------------------------------------- */}
            {/* MODE 3: 6-DIGIT OTP VERIFICATION                            */}
            {/* ----------------------------------------------------------- */}
            {authMode === 'otp' && (
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2fd] text-[#1870d5]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#0f2c58]">
                  {isTl ? 'Beripikasyon ng OTP' : 'Verify your email'}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#61708a]">
                  {isTl
                    ? `Ilagay ang 6-digit code na ipinadala sa ${targetEmail || 'iyong email'}.`
                    : `Enter the 6-digit verification code sent to ${targetEmail || 'your email'}.`}
                </p>

                {devOtpCode && (
                  <div className="mt-3 rounded-lg border border-blue-200 bg-[#eaf2fd] px-3 py-2 text-[12px] font-semibold text-[#0f2c59]">
                    Demo OTP Code: <span className="font-mono tracking-widest">{devOtpCode}</span>
                  </div>
                )}

                <form onSubmit={handleVerifyOtpSubmit} className="mt-5 space-y-5">
                  <div className="grid grid-cols-6 gap-2">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          inputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                        onPaste={handleDigitPaste}
                        className="h-12 w-full rounded-[8px] border border-[#d9dee7] bg-[#fbfcfe] text-center font-mono text-lg font-bold text-[#0f2c58] focus:border-[#1870d5] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#1870d5]/12"
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[12px] text-[#61708a]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Expires in <strong className="font-mono text-[#0f2c58]">{formatTimer(expirySeconds)}</strong>
                    </span>
                    <button
                      type="button"
                      disabled={resendCooldown > 0 || isSendingOtp}
                      onClick={handleResendOtp}
                      className="inline-flex items-center gap-1 font-semibold text-[#1870d5] hover:underline disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isSendingOtp ? 'animate-spin' : ''}`} />
                      <span>{resendCooldown > 0 ? `Resend (${resendCooldown}s)` : 'Resend code'}</span>
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifyingOtp}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1870d5] px-5 py-3 text-[14.5px] font-bold text-white shadow-[0_8px_20px_rgba(24,112,213,0.28)] transition-all hover:bg-[#125bb0] disabled:opacity-60 cursor-pointer"
                  >
                    <span>{isVerifyingOtp ? 'Verifying...' : 'Verify & Continue'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            )}

            {/* ----------------------------------------------------------- */}
            {/* MODE 4: CITIZEN ACCOUNT REGISTRATION                        */}
            {/* ----------------------------------------------------------- */}
            {authMode === 'signup' && (
              <div>
                <h2 className="text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#0f2c58]">
                  {isTl ? 'Gumawa ng Citizen Account' : 'Create a Citizen account'}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#61708a]">
                  {isTl
                    ? 'Mag-rehistro upang makapag-apply at masubaybayan ang iyong mga Business, Building, at Transport permits.'
                    : 'Register to file and track Business, Building, Franchise, and Barangay permits online.'}
                </p>

                <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-3.5">
                  {/* Name Row */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={regFirstName}
                        onChange={(e) => setRegFirstName(e.target.value)}
                        placeholder="Juan"
                        className={inputBaseCls}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={regLastName}
                        onChange={(e) => setRegLastName(e.target.value)}
                        placeholder="Dela Cruz"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {/* Middle Name & Suffix */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Middle Name
                      </label>
                      <input
                        type="text"
                        value={regMiddleName}
                        onChange={(e) => setRegMiddleName(e.target.value)}
                        placeholder="Optional"
                        className={inputBaseCls}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Suffix
                      </label>
                      <input
                        type="text"
                        value={regSuffix}
                        onChange={(e) => setRegSuffix(e.target.value)}
                        placeholder="Jr., Sr., III"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {/* Birth Date */}
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                      Birth Date *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        value={regBirthMonth}
                        onChange={(e) => setRegBirthMonth(e.target.value)}
                        className={inputBaseCls}
                      >
                        <option value="">Month</option>
                        {MONTHS.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        value={regBirthDay}
                        onChange={(e) => setRegBirthDay(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="Day"
                        className={inputBaseCls}
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={regBirthYear}
                        onChange={(e) => setRegBirthYear(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="Year"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {/* Sex & Mobile */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Sex *
                      </label>
                      <select
                        value={regSex}
                        onChange={(e) => setRegSex(e.target.value)}
                        className={inputBaseCls}
                      >
                        <option value="">Select Sex</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Mobile Number (11 digits) *
                      </label>
                      <input
                        type="tel"
                        maxLength={11}
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="09171234567"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        City / Municipality *
                      </label>
                      <select
                        value={regCity}
                        onChange={(e) => setRegCity(e.target.value)}
                        className={inputBaseCls}
                      >
                        <option value="">Select City</option>
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Barangay *
                      </label>
                      <input
                        type="text"
                        value={regBarangay}
                        onChange={(e) => setRegBarangay(e.target.value)}
                        placeholder="Barangay"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {regCity === 'Others' && (
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Specify City *
                      </label>
                      <input
                        type="text"
                        value={regCustomCity}
                        onChange={(e) => setRegCustomCity(e.target.value)}
                        placeholder="Enter city / municipality"
                        className={inputBaseCls}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        House No.
                      </label>
                      <input
                        type="text"
                        value={regHouseNo}
                        onChange={(e) => setRegHouseNo(e.target.value)}
                        placeholder="Unit / Blk"
                        className={inputBaseCls}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Street *
                      </label>
                      <input
                        type="text"
                        value={regStreet}
                        onChange={(e) => setRegStreet(e.target.value)}
                        placeholder="Street Name"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {/* Working Status */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Currently Employed / Business Owner?
                      </label>
                      <select
                        value={regWorking}
                        onChange={(e) => setRegWorking(e.target.value)}
                        className={inputBaseCls}
                      >
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                      </select>
                    </div>
                    {regWorking === 'yes' && (
                      <div>
                        <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                          Occupation / Business
                        </label>
                        <input
                          type="text"
                          value={regOccupation}
                          onChange={(e) => setRegOccupation(e.target.value)}
                          placeholder="e.g. Retail Owner"
                          className={inputBaseCls}
                        />
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      onBlur={handleEmailBlur}
                      placeholder="name@example.com"
                      className={`${inputBaseCls} ${emailError ? 'border-rose-400' : ''}`}
                    />
                    {emailError && (
                      <p className="mt-1 text-[11.5px] font-medium text-rose-600">{emailError}</p>
                    )}
                  </div>

                  {/* Password & Confirm */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Password *
                      </label>
                      <div className="relative">
                        <input
                          type={showRegPassword ? 'text' : 'password'}
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="••••••••"
                          className={`${inputBaseCls} pr-9`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword((p) => !p)}
                          className="absolute inset-y-0 right-2.5 flex items-center text-[#61708a] cursor-pointer"
                        >
                          {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-[#1b2436]">
                        Confirm Password *
                      </label>
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className={inputBaseCls}
                      />
                    </div>
                  </div>

                  {/* Compact Password Rules */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#eef2f7] bg-[#f8fafc] px-3 py-2 text-[11px]">
                    <span className={`inline-flex items-center gap-1 ${pwHasLen ? 'text-emerald-700 font-semibold' : 'text-[#61708a]'}`}>
                      <Check className="h-3 w-3" /> 8+ characters
                    </span>
                    <span className={`inline-flex items-center gap-1 ${pwHasUpper ? 'text-emerald-700 font-semibold' : 'text-[#61708a]'}`}>
                      <Check className="h-3 w-3" /> Uppercase letter
                    </span>
                    <span className={`inline-flex items-center gap-1 ${pwHasLower ? 'text-emerald-700 font-semibold' : 'text-[#61708a]'}`}>
                      <Check className="h-3 w-3" /> Lowercase letter
                    </span>
                    <span className={`inline-flex items-center gap-1 ${pwHasNum ? 'text-emerald-700 font-semibold' : 'text-[#61708a]'}`}>
                      <Check className="h-3 w-3" /> Number (0-9)
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSendingOtp || isLoading}
                    className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#1870d5] px-5 py-3 text-[14.5px] font-bold text-white shadow-[0_8px_20px_rgba(24,112,213,0.28)] transition-all hover:bg-[#125bb0] disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {isSendingOtp
                        ? isTl
                          ? 'Inirerehistro...'
                          : 'Creating account...'
                        : isTl
                          ? 'Gumawa ng Account'
                          : 'Create Account'}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
