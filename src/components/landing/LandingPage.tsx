import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Gavel, 
  Sparkles, 
  ArrowRight, 
  FileCheck2, 
  ShieldCheck, 
  Scale, 
  BrainCircuit, 
  Clock, 
  AlertTriangle, 
  Search, 
  Building2, 
  Users, 
  CheckCircle2, 
  Play, 
  HelpCircle, 
  Mail, 
  Lock, 
  TrendingUp, 
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentTab, setIsAuthOpen } = useApp();
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const workflowSteps = [
    {
      num: '01',
      title: 'Smart Evidence Vault Upload',
      desc: 'Drag & drop multi-modal evidence (PDFs, DOCX, CCTV video, wiretaps, photos). Auto-computes SHA-256 tamper-proof cryptographic hash values.',
      icon: <FileText className="w-6 h-6 text-blue-600" />,
      detail: 'Supports full OCR extraction, metadata EXIF analysis, and automatic chain-of-custody logging.'
    },
    {
      num: '02',
      title: 'AI Processing & Entity Extraction',
      desc: 'Deep legal NLP models scan text to identify Named Entities: Suspects, Victims, Witnesses, Dates, Locations, Vehicles, & Weapons.',
      icon: <BrainCircuit className="w-6 h-6 text-indigo-600" />,
      detail: 'Colors and tags extracted entities for instant cross-document correlation.'
    },
    {
      num: '03',
      title: 'Chronological Timeline Generator',
      desc: 'Automatically stitches disparate timestamps from CCTV, bank ledgers, and witness depositions into a unified visual sequence of events.',
      icon: <Clock className="w-6 h-6 text-emerald-600" />,
      detail: 'Confidence ratings assigned to every timeline node to highlight verified facts.'
    },
    {
      num: '04',
      title: 'Contradiction Engine',
      desc: 'Cross-examines witness statements against digital proof to flag inconsistencies, false alibis, and conflicting depositions side-by-side.',
      icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
      detail: 'Flags discrepancy severity (High / Medium / Low) with exact line number citations.'
    },
    {
      num: '05',
      title: 'Court-Ready Report Generator',
      desc: 'Generates official, print-ready 9-page legal evidence synthesis with official seals, risk metrics, and digital sign-off blocks.',
      icon: <FileCheck2 className="w-6 h-6 text-purple-600" />,
      detail: 'Instant PDF export, secure sharing, and judicial print preview.'
    }
  ];

  const faqs = [
    {
      q: 'How does AI Smart Court Evidence Analyzer detect contradictions in witness depositions?',
      a: 'Our AI engine uses specialized fine-tuned legal NLP transformers. It extracts semantic factual assertions (e.g. "Arrived at 22:30 PM") and cross-matches them against digital evidence timestamps (such as NVR CCTV logs showing entry at 21:40 PM). Any statistical discrepancy is flagged with line citations.'
    },
    {
      q: 'Is evidence data secured and compliant with legal chain of custody requirements?',
      a: 'Yes. Upon uploading any file, the system immediately computes a SHA-256 cryptographic hash value. Every access, edit, or view is recorded in an immutable Audit Log with officer IP addresses and timestamp seals.'
    },
    {
      q: 'Can the application run in Light Mode for courtroom monitors and laptops?',
      a: 'Absolutey! The system is designed Light-First with high-contrast typography, clear border boundaries, and soft shadows, making it ideal for courtroom projectors and bright office environments.'
    },
    {
      q: 'Can prosecutor offices and defense teams export printable court reports?',
      a: 'Yes! The Court Report Generator produces official PDF documents complete with cover pages, official seals, inventory matrices, timeline charts, and digital signature blocks.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19] text-[#0F172A] dark:text-slate-100 transition-colors">
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        
        {/* Glowing Background Accent Circles */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50/80 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold shadow-soft-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Next-Generation AI LegalTech SaaS Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white">
              Transform Legal Evidence into <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-600">Actionable Intelligence</span> with AI
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl">
              Upload legal evidence, automatically analyze documents, detect contradictions, generate timelines, prioritize cases, and produce court-ready reports—all within minutes.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setCurrentTab('dashboard')}
                className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 hover:shadow-xl transition-all flex items-center gap-2 group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentTab('analyzer')}
                className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm shadow-soft-sm transition-all flex items-center gap-2"
              >
                <Play className="w-4 h-4 text-blue-600 fill-blue-600" />
                <span>Interactive Live Demo</span>
              </button>

              <button
                onClick={() => setIsAuthOpen(true)}
                className="px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Learn More →
              </button>
            </div>

            {/* Badges */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4 text-left">
              <div>
                <div className="font-extrabold text-2xl text-slate-900 dark:text-white">99.4%</div>
                <div className="text-xs text-slate-500">AI NER Accuracy</div>
              </div>
              <div>
                <div className="font-extrabold text-2xl text-blue-600 dark:text-blue-400">&lt; 3 Mins</div>
                <div className="text-xs text-slate-500">Court Report Output</div>
              </div>
              <div>
                <div className="font-extrabold text-2xl text-amber-600 dark:text-amber-400">100%</div>
                <div className="text-xs text-slate-500">SHA-256 Verification</div>
              </div>
            </div>

          </div>

          {/* Hero Right Visual: Scales of Justice + AI Neural Matrix Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-xl p-6 overflow-hidden">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 font-bold">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white">AI Evidence Synthesizer</h3>
                    <p className="text-[10px] text-slate-400">Case # HC-2026-8942 Active Analysis</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  Live OCR
                </span>
              </div>

              {/* Animated AI Visual Matrix */}
              <div className="py-6 space-y-4">
                
                {/* Visual Graphic: Scales + Circuit Nodes */}
                <div className="h-44 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-4 text-white relative overflow-hidden flex flex-col justify-between shadow-inner">
                  <div className="flex items-center justify-between text-xs text-blue-200">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Gavel className="w-3.5 h-3.5 text-amber-400" />
                      Judicial AI Scanner
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">STATUS: OPTIMAL</span>
                  </div>

                  <div className="my-auto text-center space-y-2">
                    <div className="inline-flex p-3 rounded-full bg-white/10 backdrop-blur-md text-amber-400 shadow-lg animate-pulse">
                      <Scale className="w-8 h-8" />
                    </div>
                    <p className="text-xs font-bold text-slate-100">Scanning Deposition vs CCTV Logs...</p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>SHA-256: 8f4e...901e</span>
                    <span className="text-amber-400 font-bold">2 Contradictions Found</span>
                  </div>
                </div>

                {/* Sample Entity Chips */}
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Entities Identified</div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      Person: Suspect Rajiv Shah
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                      Date: March 11, 2026
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                      Time Gap: 50 Mins
                    </span>
                  </div>
                </div>

              </div>

              {/* Action */}
              <button
                onClick={() => setCurrentTab('analyzer')}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>Launch Analysis Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* Workflow Diagram Section */}
      <section className="py-16 bg-white dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
              Automated AI Pipeline
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              From Raw Evidence to Court Report in 5 Steps
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Click any step below to explore how our judicial AI model processes information securely.
            </p>
          </div>

          {/* Interactive Step Switcher Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-8">
            {workflowSteps.map((step, idx) => (
              <button
                key={step.num}
                onClick={() => setActiveWorkflowStep(idx)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  activeWorkflowStep === idx 
                    ? 'border-blue-600 bg-blue-50/80 dark:bg-slate-800 shadow-soft-md' 
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-black ${activeWorkflowStep === idx ? 'text-blue-600' : 'text-slate-400'}`}>
                    STEP {step.num}
                  </span>
                  {step.icon}
                </div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{step.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Step Feature Display */}
          <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200 text-xs font-bold">
                Step {workflowSteps[activeWorkflowStep].num} of 05
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {workflowSteps[activeWorkflowStep].title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {workflowSteps[activeWorkflowStep].desc}
              </p>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <strong>Technical Detail:</strong> {workflowSteps[activeWorkflowStep].detail}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-lg w-full text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center">
                  {workflowSteps[activeWorkflowStep].icon}
                </div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Run Engine Simulation</h4>
                <button
                  onClick={() => setCurrentTab('analyzer')}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors"
                >
                  Test In Workspace
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Why Modern Legal Teams Choose Us
          </h2>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Built for Courts, Prosecutors, Police & Law Firms
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-lg text-slate-900 dark:text-white mb-2">90% Reduction in Case Prep Time</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Instead of spending days manually sifting through thousands of deposition pages and CCTV transcripts, AI synthesizes key facts in minutes.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-slate-800 flex items-center justify-center text-amber-600 mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-lg text-slate-900 dark:text-white mb-2">Zero Missed Contradictions</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Our semantic matching engine uncovers tiny inconsistencies between witness statements and digital logs that human eyes easily miss.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-slate-800 flex items-center justify-center text-emerald-600 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-lg text-slate-900 dark:text-white mb-2">Tamper-Proof Audit Security</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Every uploaded document is cryptographically hashed with SHA-256, ensuring strict compliance with judicial evidentiary standards.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-4 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between"
                >
                  <span>{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800/80 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Enterprise Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-extrabold text-base">
              <Gavel className="w-5 h-5 text-blue-500" />
              <span>Smart Court AI</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Enterprise Judicial Evidence Analysis & Synthesis SaaS Platform. Built for Courts, Police Departments, & Legal Counsel.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Platform</h4>
            <ul className="space-y-2">
              <li><button onClick={() => setCurrentTab('dashboard')} className="hover:text-white">Executive Dashboard</button></li>
              <li><button onClick={() => setCurrentTab('cases')} className="hover:text-white">Case Management</button></li>
              <li><button onClick={() => setCurrentTab('upload')} className="hover:text-white">Evidence Upload Vault</button></li>
              <li><button onClick={() => setCurrentTab('analyzer')} className="hover:text-white">AI Evidence Studio</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Judicial Security</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">SHA-256 Hash Auditing</a></li>
              <li><a href="#" className="hover:text-white">Chain of Custody Protocol</a></li>
              <li><a href="#" className="hover:text-white">RBAC Role Permissions</a></li>
              <li><a href="#" className="hover:text-white">2FA Multi-Factor Auth</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Contact Department</h4>
            <p className="text-slate-400">Department of Justice Tech Systems</p>
            <p className="text-slate-400 mt-1">support@smartcourt.ai</p>
            <div className="mt-3 text-[10px] text-slate-500">© 2026 AI Smart Court Inc. All rights reserved.</div>
          </div>

        </div>
      </footer>

    </div>
  );
};
