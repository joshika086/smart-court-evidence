import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Scale, 
  Gavel, 
  Clock, 
  FileCheck2, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  BrainCircuit,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const LoginPage: React.FC = () => {
  const { loginUser, showToast } = useApp();

  const [email, setEmail] = useState('officer@smartcourt.gov.in');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Auth Modes: 'login' | 'register' | 'forgot'
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter your court email credentials and password.');
      return;
    }

    setIsLoading(true);

    // Simulate enterprise authentication verification
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      showToast('Authenticated via Encrypted Judicial Gateway', 'success');

      try {
        confetti({
          particleCount: 85,
          spread: 75,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if canvas unavailable
      }

      // Redirect to Dashboard after success animation
      setTimeout(() => {
        setIsSuccess(false);
        loginUser(email, password);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between selection:bg-[#2563EB] selection:text-white">
      
      {/* Main Split-Screen Container */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 items-center gap-8">
        
        {/* LEFT PANEL: Justice-Themed Illustration & Enterprise Branding */}
        <div className="lg:col-span-6 space-y-8 pr-0 lg:pr-6">
          
          {/* Logo & Application Title */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-[18px] bg-gradient-to-br from-[#2563EB] to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-blue-600/25">
                <Gavel className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#2563EB] text-[10px] font-extrabold uppercase tracking-widest">
                  Enterprise LegalTech Portal
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] mt-0.5">
                  AI Smart Court Evidence Analyzer
                </h1>
              </div>
            </div>

            {/* Exact Tagline Requested */}
            <p className="text-base sm:text-lg text-[#64748B] font-semibold leading-relaxed max-w-xl">
              "Transform Legal Evidence into Actionable Intelligence with AI."
            </p>
          </div>

          {/* Justice-Themed Illustration Card */}
          <div className="relative p-6 rounded-[18px] bg-[#FFFFFF] border border-[#E2E8F0] shadow-soft-md space-y-6 overflow-hidden">
            
            {/* Background Soft Ambient Accents */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                <Scale className="w-4.5 h-4.5 text-[#D4AF37]" />
                <span>Courthouse Evidence Neural Engine</span>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                Judicial Vault Active
              </span>
            </div>

            {/* Graphic Matrix Icons */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 hover:border-[#2563EB] transition-colors">
                <BrainCircuit className="w-6 h-6 text-[#2563EB] mx-auto" />
                <div className="font-bold text-xs text-[#0F172A]">AI Scanner</div>
                <div className="text-[10px] text-[#64748B]">OCR & Entity Matrix</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 hover:border-[#2563EB] transition-colors">
                <Clock className="w-6 h-6 text-indigo-600 mx-auto" />
                <div className="font-bold text-xs text-[#0F172A]">Timelines</div>
                <div className="text-[10px] text-[#64748B]">Auto Chronology</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 hover:border-[#2563EB] transition-colors">
                <FileCheck2 className="w-6 h-6 text-[#D4AF37] mx-auto" />
                <div className="font-bold text-xs text-[#0F172A]">Court Reports</div>
                <div className="text-[10px] text-[#64748B]">Print-Ready PDF</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>SHA-256 Tamper Audit Standard</span>
              </span>
              <span className="font-mono text-[10px] text-[#2563EB] font-bold">100% SECURE</span>
            </div>

          </div>

          {/* Three Exact Feature Highlights Requested */}
          <div className="space-y-3">
            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-white transition-colors">
              <div className="p-2.5 rounded-xl bg-blue-100 text-[#2563EB] flex-shrink-0">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#0F172A]">AI Evidence Analysis</h4>
                <p className="text-xs text-[#64748B]">Analyze multi-modal documents, CCTV feeds, and depositions automatically.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-white transition-colors">
              <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-600 flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#0F172A]">Smart Timeline Generation</h4>
                <p className="text-xs text-[#64748B]">Chronologically arrange case events and detect conflicting witness statements.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-white transition-colors">
              <div className="p-2.5 rounded-xl bg-amber-100 text-[#D4AF37] flex-shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#0F172A]">Court Report Generator</h4>
                <p className="text-xs text-[#64748B]">Produce court-ready official legal reports with digital signature blocks.</p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: Centered Premium Login Card */}
        <div className="lg:col-span-6 flex justify-center">
          
          <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E8F0] rounded-[18px] shadow-soft-xl p-8 sm:p-10 space-y-6 transition-all">
            
            {/* Title Section */}
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                {authMode === 'login' ? 'Welcome Back' : authMode === 'register' ? 'Register Account' : 'Reset Password'}
              </h2>
              <p className="text-xs text-[#64748B] font-medium">
                {authMode === 'login' ? 'Sign in to your account' : authMode === 'register' ? 'Enter official court credentials' : 'We will send a reset link to your court email'}
              </p>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 animate-in fade-in">
                {errorMsg}
              </div>
            )}

            {/* Success Celebration */}
            {isSuccess && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto animate-bounce" />
                <div>Authentication Confirmed! Redirecting to Dashboard...</div>
              </div>
            )}

            {/* Email & Password Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              
              {/* Email Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@courts.gov.in"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#0F172A] focus:bg-white focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              {authMode !== 'forgot' && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#0F172A] focus:bg-white focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-[#64748B] hover:text-[#0F172A] transition-colors"
                      title={showPassword ? 'Hide Password' : 'Show Password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Remember Me & Forgot Password Row */}
              {authMode === 'login' && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 font-medium text-[#64748B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <span>Remember Me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="font-bold text-[#2563EB] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Large Sign In Button */}
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Court Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>{authMode === 'login' ? 'Sign In' : authMode === 'register' ? 'Register Account' : 'Send Reset Link'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Register / Sign In Switcher */}
            <div className="text-center pt-2 text-xs text-[#64748B]">
              {authMode === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button
                    onClick={() => setAuthMode('register')}
                    className="font-bold text-[#2563EB] hover:underline"
                  >
                    Register
                  </button>
                </span>
              ) : (
                <span>
                  Already registered?{' '}
                  <button
                    onClick={() => setAuthMode('login')}
                    className="font-bold text-[#2563EB] hover:underline"
                  >
                    Sign In
                  </button>
                </span>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="py-6 border-t border-[#E2E8F0] bg-white text-xs text-[#64748B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          <div className="flex items-center gap-6 font-medium">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#0F172A] transition-colors">
              Privacy Policy
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#0F172A] transition-colors">
              Terms & Conditions
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#0F172A] transition-colors">
              Contact Support
            </a>
          </div>

          <div className="font-semibold">
            © 2026 AI Smart Court Evidence Analyzer. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
};
