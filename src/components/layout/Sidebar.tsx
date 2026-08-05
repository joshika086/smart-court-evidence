import React from 'react';
import { useApp, NavTab } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  FolderKanban, 
  UploadCloud, 
  Sparkles, 
  MessageSquareCode, 
  FileCheck2, 
  BarChart3, 
  ShieldAlert, 
  Settings, 
  Home, 
  ChevronRight,
  Gavel,
  CheckCircle2,
  Lock
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { currentTab, setCurrentTab, currentUser, activeCase } = useApp();

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: string; category: 'main' | 'ai' | 'management' }[] = [
    { id: 'landing', label: 'Public Homepage', icon: <Home className="w-4 h-4" />, category: 'main' },
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, category: 'main' },
    
    { id: 'cases', label: 'Case Management', icon: <FolderKanban className="w-4 h-4" />, badge: '3 Active', category: 'management' },
    { id: 'upload', label: 'Smart Upload Vault', icon: <UploadCloud className="w-4 h-4" />, category: 'management' },
    
    { id: 'analyzer', label: 'AI Evidence Studio', icon: <Sparkles className="w-4 h-4 text-indigo-500" />, badge: 'AI Engine', category: 'ai' },
    { id: 'chat', label: 'Legal AI Copilot', icon: <MessageSquareCode className="w-4 h-4 text-blue-500" />, category: 'ai' },
    { id: 'report', label: 'Court Report Generator', icon: <FileCheck2 className="w-4 h-4 text-amber-500" />, category: 'ai' },

    { id: 'analytics', label: 'Court Analytics', icon: <BarChart3 className="w-4 h-4" />, category: 'main' },
    { id: 'admin', label: 'Admin Panel & Logs', icon: <ShieldAlert className="w-4 h-4 text-red-500" />, category: 'main' },
    { id: 'settings', label: 'System Settings', icon: <Settings className="w-4 h-4" />, category: 'main' }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between flex-shrink-0 min-h-[calc(100vh-4rem)] transition-colors">
      
      {/* Top Navigation Items */}
      <div className="p-3 space-y-6">

        {/* Active Matter Snapshot Widget */}
        {activeCase && currentTab !== 'landing' && (
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>Active Investigation</span>
              <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
                {activeCase.priority}
              </span>
            </div>
            <div className="font-bold text-xs text-slate-900 dark:text-slate-100 mt-1 truncate">
              {activeCase.caseNumber}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
              {activeCase.title}
            </div>
          </div>
        )}

        {/* Navigation Group: Primary */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Core Workspace
          </div>
          <nav className="space-y-1">
            {navItems.filter(i => i.category === 'main').map(item => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Navigation Group: AI Legal Intelligence */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            <span>AI Intelligence Studio</span>
          </div>
          <nav className="space-y-1">
            {navItems.filter(i => i.category === 'ai').map(item => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-indigo-50/70 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full ${active ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Navigation Group: Case Management */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Case Vault
          </div>
          <nav className="space-y-1">
            {navItems.filter(i => i.category === 'management').map(item => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${active ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-700 dark:bg-slate-800 dark:text-blue-300'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

      </div>

      {/* Bottom User Role Status Footer */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-xs">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
                {currentUser.role} Portal
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>2FA Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </aside>
  );
};
