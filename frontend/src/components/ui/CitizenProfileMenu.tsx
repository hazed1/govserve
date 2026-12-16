import React, { useState, useRef, useEffect } from 'react';
import { User as UserIcon, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const CITIZEN_PHOTO_STORAGE_KEY = 'govserve_citizen_profile_photo';
export const CITIZEN_PHOTO_UPDATED_EVENT = 'govserve:citizen-photo-updated';

interface CitizenProfileMenuProps {
  onOpenProfile?: () => void;
}

export const CitizenProfileMenu: React.FC<CitizenProfileMenuProps> = ({ onOpenProfile }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [citizenPhoto, setCitizenPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(CITIZEN_PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handlePhotoSync = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === 'string') {
        setCitizenPhoto(detail);
      } else {
        try {
          setCitizenPhoto(localStorage.getItem(CITIZEN_PHOTO_STORAGE_KEY));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener(CITIZEN_PHOTO_UPDATED_EVENT, handlePhotoSync);
    return () => window.removeEventListener(CITIZEN_PHOTO_UPDATED_EVENT, handlePhotoSync);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const initials = (user?.name || 'C')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center space-x-2.5 pl-2.5 pr-1 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
        aria-label="Open account menu"
      >
        <div className="text-right hidden sm:block">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight truncate max-w-[140px]">
            {user?.name || 'Citizen User'}
          </p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">
            Citizen
          </p>
        </div>
        <div className="w-9 h-9 rounded-full overflow-hidden bg-blue-600 text-white flex items-center justify-center font-bold text-xs border border-slate-200 dark:border-slate-700 shrink-0">
          {citizenPhoto ? (
            <img src={citizenPhoto} alt="Citizen Profile" className="w-full h-full object-cover" />
          ) : (
            <span>{initials}</span>
          )}
        </div>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#0D1629] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-1">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              if (onOpenProfile) {
                onOpenProfile();
              } else {
                navigate('/portal/profile');
              }
            }}
            className="w-full px-3 py-2.5 text-left text-xs font-bold text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#16233B] rounded-xl flex items-center space-x-2.5 transition-colors cursor-pointer"
          >
            <UserIcon size={15} className="text-slate-400 shrink-0" />
            <span>User Profile</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="w-full px-3 py-2.5 text-left text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50/70 dark:bg-rose-950/25 hover:bg-rose-100 dark:hover:bg-rose-950/45 rounded-xl flex items-center space-x-2.5 transition-colors cursor-pointer"
          >
            <LogOut size={15} className="shrink-0" />
            <span>Log Out</span>
          </button>
        </div>
      )}
    </div>
  );
};
