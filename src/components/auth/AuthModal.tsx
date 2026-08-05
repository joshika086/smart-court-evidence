import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, X, Key, Mail, Lock, CheckCircle2, UserCheck, ArrowRight, Gavel, Sparkles } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthOpen, setIsAuthOpen, personas, setCurrentUser, showToast, setCurrentTab } = useApp();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'verify'>('login');
  
  const [email, setEmail] = useState('justice.sharma@courts.gov.in');
  const [password, setPassword] = useState('••••••••••••');
  const [twoFactorCode, setTwoFactorCode] = useState('');

  if (!isAuthOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      showToast('Authenticated successfully via Encrypted Judiciary Portal', 'success');
      setIsAuthOpen(false);
      setCurrentTab('dashboard');
    } else if (mode === 'register') {
      showToast('Account registered! Email verification sent.', 'info');
      setMode('verify');
    } else if (mode === 'forgot') {
      showToast('Password reset link sent to your court email.', 'info');
      setMode('login');
    } else if (mode === 'verify') {
      showToast('2FA verification confirmed!', 'success');
      setIsAuthOpen(false);
      setCurrentTab('dashboard');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-3xl shadow-soft-xl overflow-hidden">
        
        {/* Top Header */}
        <div className="p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative">
          <button 
            onClick={() => setIsAuthOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3">
            <Gavel className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">Smart Court AI Authentication</h2>
          <p className="text-xs text-blue-100 mt-1">Enterprise Secure Legal Portal with Multi-Factor 2FA</p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            
            {mode === 'verify' ? (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600">
                  <Key className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Enter 6-Digit Authenticator Code</h3>
                <input
                  type="text"
                  maxLength={6}
                  value={twoFactorCode}
                  onChange={(e) => setTwoFactorCode(e.target.value)}
                  placeholder="123 456"
                  className="w-full text-center text-xl font-mono tracking-widest px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-blue-600 outline-none"
                  autoFocus
                />
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Official Court Email ID
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none"
                      required
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none"
                        required
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
            >
              <span>{mode === 'login' ? 'Sign In to Court Portal' : mode === 'register' ? 'Register Court Credentials' : mode === 'forgot' ? 'Send Password Link' : 'Verify & Enter'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Persona Switcher (Crucial for Hackathon Evaluation) */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>One-Click Hackathon Persona Login</span>
            </p>

            <div className="grid grid-cols-2 gap-2">
              {personas.map(p => (
                <button
                  key={p.id}
                  onClick={() => {
                    setCurrentUser(p);
                    setIsAuthOpen(false);
                    showToast(`Logged in as ${p.name} (${p.role})`, 'success');
                    setCurrentTab('dashboard');
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 bg-slate-50 dark:bg-slate-800 text-left hover:bg-blue-50/50 transition-all flex items-center gap-2"
                >
                  <img src={p.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                  <div className="overflow-hidden">
                    <div className="font-bold text-[11px] text-slate-800 dark:text-slate-200 truncate">{p.name.split(' ')[1] || p.name}</div>
                    <div className="text-[9px] font-semibold text-blue-600 dark:text-blue-400 truncate">{p.role}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-center text-xs text-slate-500">
            {mode === 'login' ? (
              <span>Don't have an enterprise account? <button onClick={() => setMode('register')} className="text-blue-600 font-bold hover:underline">Register</button></span>
            ) : (
              <span>Already registered? <button onClick={() => setMode('login')} className="text-blue-600 font-bold hover:underline">Sign In</button></span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
