import React, { useState } from 'react';
import { useApp, NavTab } from '../../context/AppContext';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ShieldCheck, 
  ChevronDown, 
  Plus, 
  Scale, 
  Gavel, 
  Check,
  Sparkles,
  LogOut
} from 'lucide-react';
import { NotificationDrawer } from '../notifications/NotificationDrawer';

export const Navbar: React.FC = () => {
  const { 
    currentTab, 
    setCurrentTab, 
    darkMode, 
    toggleDarkMode, 
    currentUser, 
    setCurrentUser, 
    personas, 
    cases, 
    activeCaseId, 
    setActiveCaseId, 
    activeCase,
    notifications,
    setIsSearchOpen,
    logoutUser
  } = useApp();

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showCaseDropdown, setShowCaseDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getBreadcrumbTitle = (tab: NavTab) => {
    const titles: Record<NavTab, string> = {
      landing: 'Overview',
      login: 'Encrypted Judicial Auth',
      dashboard: 'Executive Dashboard',
      cases: 'Case Management Vault',
      upload: 'Smart Evidence Upload',
      analyzer: 'AI Evidence Studio',
      chat: 'Legal AI Copilot Assistant',
      report: 'Court Report Generator',
      analytics: 'Analytics & Court Statistics',
      notifications: 'Notification Center',
      admin: 'Enterprise Administration',
      settings: 'System Preferences'
    };
    return titles[tab] || 'Dashboard';
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Breadcrumbs */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentTab('dashboard')} 
            className="flex items-center gap-2.5 text-left group transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Gavel className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-indigo-600 to-slate-900 dark:from-blue-400 dark:via-indigo-300 dark:to-white">
                Smart Court
              </span>
              <span className="block text-[10px] uppercase font-bold tracking-widest text-amber-600 dark:text-amber-400">
                AI Evidence Analyzer
              </span>
            </div>
          </button>

          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 hidden md:block" />

          {/* Breadcrumbs */}
          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Smart Court</span>
            <span>/</span>
            <span className="text-slate-900 dark:text-slate-100 font-semibold">
              {getBreadcrumbTitle(currentTab)}
            </span>
          </div>
        </div>

        {/* Center: Active Case Selector & Global Search Trigger */}
        <div className="flex-1 max-w-md hidden lg:flex items-center gap-3">
          
          {/* Active Case Selector Pill */}
          <div className="relative">
            <button
              onClick={() => setShowCaseDropdown(!showCaseDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
            >
              <Scale className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="max-w-[140px] truncate">{activeCase?.caseNumber || 'Select Case'}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showCaseDropdown && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-soft-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Switch Active Matter
                </div>
                {cases.map(c => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveCaseId(c.id);
                      setShowCaseDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors ${c.id === activeCaseId ? 'bg-blue-50/70 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-semibold' : 'text-slate-700 dark:text-slate-300'}`}
                  >
                    <div>
                      <div className="font-semibold">{c.caseNumber}</div>
                      <div className="text-[10px] text-slate-500 truncate max-w-[200px]">{c.title}</div>
                    </div>
                    {c.id === activeCaseId && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Trigger Input */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 text-xs text-slate-400 hover:text-slate-600 transition-all shadow-inner"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="flex-1 text-left">Search FIR, Person, Date, Evidence...</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded text-slate-400">
              ⌘K
            </kbd>
          </button>

        </div>

        {/* Right: Actions, Theme, Notifications & Judicial Badge + Logout Button */}
        <div className="flex items-center gap-2.5">

          {/* Quick Upload Button */}
          <button
            onClick={() => setCurrentTab('upload')}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 hover:shadow-lg transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Upload Evidence</span>
          </button>

          {/* AI Studio Quick Button */}
          <button
            onClick={() => setCurrentTab('analyzer')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>AI Studio</span>
          </button>

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              )}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.2 text-[9px] font-bold bg-red-600 text-white rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <NotificationDrawer onClose={() => setShowNotifications(false)} />
            )}
          </div>

          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800" />

          {/* Enterprise Judicial Portal Badge */}
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <div className="hidden xl:block">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight">
                  Judicial Portal
                </div>
                <div className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                  {currentUser.role} Access
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden xl:block" />
            </button>

            {showRoleDropdown && (
              <div className="absolute top-full right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-soft-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Judicial Role Selector</p>
                  <p className="text-xs text-slate-500">Select active court access persona</p>
                </div>
                
                {personas.map(persona => (
                  <button
                    key={persona.id}
                    onClick={() => {
                      setCurrentUser(persona);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between hover:bg-blue-50 dark:hover:bg-slate-800/80 transition-colors ${persona.id === currentUser.id ? 'bg-blue-50/80 dark:bg-slate-800 font-bold text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-blue-100 dark:bg-slate-800 flex items-center justify-center text-blue-600 font-bold text-[10px]">
                        <Scale className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold">{persona.role} Portal</div>
                        <div className="text-[10px] text-slate-500">{persona.title}</div>
                      </div>
                    </div>
                    {persona.id === currentUser.id && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Explicit Logout Button */}
          <button
            onClick={logoutUser}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/80 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs font-bold hover:bg-red-100 transition-all"
            title="Sign Out & Lock Portal"
          >
            <LogOut className="w-3.5 h-3.5 text-red-600" />
            <span className="hidden sm:inline">Logout</span>
          </button>

        </div>

      </div>
    </header>
  );
};
