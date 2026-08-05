import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Lock, 
  ShieldAlert, 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase, 
  BadgeCheck, 
  ShieldCheck, 
  Globe, 
  Sun, 
  Bell, 
  Info,
  Building,
  Key
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { currentUser, showToast } = useApp();

  const handleBlockedAction = (e?: React.SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    showToast('Access Denied: Profile modifications are restricted. Please contact the System Administrator.', 'error');
  };

  // Block keyboard shortcuts like Ctrl+S, Ctrl+E, F2, etc. that might attempt profile edits
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'e' || e.key === 'u')) {
        e.preventDefault();
        handleBlockedAction();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div 
      className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto selection:bg-[#2563EB] selection:text-white"
      onClick={handleBlockedAction}
    >
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] uppercase tracking-widest">
            <User className="w-4 h-4" />
            <span>Judicial Account Registry</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] mt-1">
            User Profile Information
          </h1>
          <p className="text-xs text-[#64748B]">Read-only official court credential & identity sheet</p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 border border-[#E2E8F0] text-xs font-bold text-[#0F172A]">
          <Lock className="w-4 h-4 text-[#2563EB]" />
          <span>Strictly View-Only</span>
        </div>
      </div>

      {/* Requirement 8: Mandatory Banner */}
      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-900 flex items-start gap-3 shadow-soft-sm">
        <Info className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed font-bold">
          Profile information is managed by the System Administrator and cannot be modified by users.
        </div>
      </div>

      {/* Main Profile View (NO forms, NO inputs, NO edit buttons, NO file uploads) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-8 pointer-events-auto">
        
        {/* Profile Card Header (Read-Only Photo Display) */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-[#E2E8F0]">
          {/* Read-Only Photo Container (Uploads Completely Disabled) */}
          <div className="relative cursor-not-allowed">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-24 h-24 rounded-2xl object-cover ring-4 ring-blue-600/20 shadow-md select-none"
            />
            <div className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-blue-600 text-white shadow" title="Verified Profile Photo (Read-Only)">
              <Lock className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl font-extrabold text-[#0F172A]">{currentUser.name}</h2>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-[#2563EB]">
                {currentUser.role} Role
              </span>
            </div>
            <p className="text-xs font-semibold text-[#2563EB]">{currentUser.designation}</p>
            <p className="text-xs text-[#64748B]">{currentUser.department}</p>
            
            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-[11px] text-[#64748B]">
              <span className="font-mono bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-0.5 rounded-md font-bold">
                ID: {currentUser.employeeId}
              </span>
              <span className="flex items-center gap-1 font-semibold text-emerald-700">
                <BadgeCheck className="w-4 h-4 text-emerald-600" />
                <span>{currentUser.accountStatus}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Read-Only Information Fields (Static Display Components) */}
        <div className="space-y-6">
          <h3 className="font-extrabold text-sm text-[#0F172A] uppercase tracking-wider flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
            <Lock className="w-4 h-4 text-[#2563EB]" />
            <span>Official Identity & Security Details</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* 1. Full Name */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Full Name</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.name}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 2. Employee ID */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Employee ID / Token</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-mono font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.employeeId}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 3. Official Email Address */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Official Email Address</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.email}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 4. Phone Number */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Phone Number</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-mono font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.phoneNumber}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 5. Designation */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Official Designation</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BadgeCheck className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.designation}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 6. Department */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Department Division</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.department}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 7. Assigned Role */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Assigned System Role</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#2563EB] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                  <span>{currentUser.role} (Read-Only Access)</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 8. Assigned Office */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Assigned Office & Chamber</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Building className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.assignedOffice}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 9. Account Status */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Account Clearance Status</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-emerald-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  <span>{currentUser.accountStatus}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 10. Two-Factor Authentication Status */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Two-Factor Authentication (2FA)</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Key className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.twoFactorStatus}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 11. Notification Preferences */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Notification Preferences</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.notificationPrefs}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 12. Preferred Language */}
            <div className="space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Preferred System Language</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#64748B]" />
                  <span>{currentUser.preferredLanguage}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

            {/* 13. Theme Preference */}
            <div className="space-y-1 md:col-span-2">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Theme Preference</span>
              <div className="p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>{currentUser.themePreference}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
            </div>

          </div>

        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldAlert className="w-4 h-4 text-[#2563EB]" />
            <span>Profile modifications are strictly restricted to System Administrators via the Admin Panel.</span>
          </span>
          <span className="font-mono text-[10px] text-slate-400">Policy: SEC-MOD-001</span>
        </div>

      </div>

    </div>
  );
};
