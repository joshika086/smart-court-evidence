import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  BrainCircuit, 
  Clock, 
  AlertTriangle, 
  ShieldCheck, 
  User, 
  Building2, 
  Scale, 
  Calendar, 
  MapPin, 
  Car, 
  Phone, 
  Crosshair, 
  FileText, 
  CheckCircle2, 
  ChevronRight,
  Filter,
  RefreshCw,
  Zap,
  HelpCircle,
  FileCheck2
} from 'lucide-react';

export const AIEvidenceAnalyzer: React.FC = () => {
  const { 
    activeCase, 
    activeEvidenceList, 
    nerEntities, 
    timelineEvents, 
    contradictions, 
    riskAssessment, 
    aiRecommendations,
    isAnalyzing,
    runAIAnalysis,
    setCurrentTab
  } = useApp();

  const [activeTab, setActiveTab] = useState<'summary' | 'ner' | 'timeline' | 'contradictions' | 'risk' | 'recommendations'>('summary');
  const [selectedEntityType, setSelectedEntityType] = useState<string>('All');

  const getEntityBadgeColor = (type: string) => {
    switch (type) {
      case 'Person': return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-200';
      case 'Organization': return 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border-purple-200';
      case 'Court': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200';
      case 'Date': return 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-200';
      case 'Location': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200';
      case 'Vehicle': return 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 border-cyan-200';
      case 'Phone': return 'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border-teal-200';
      case 'Weapon': return 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-red-200';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const filteredEntities = nerEntities.filter(e => selectedEntityType === 'All' || e.type === selectedEntityType);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white shadow-soft-lg">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>AI Evidence Intelligence Studio</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            {activeCase?.title} ({activeCase?.caseNumber})
          </h1>
          <p className="text-xs text-slate-300">
            Synthesizing 4 Evidence Files • 10 Named Entities • 2 Discrepancy Alerts
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runAIAnalysis}
            disabled={isAnalyzing}
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{isAnalyzing ? 'Re-Running AI Inference...' : 'Re-Run Deep Scan'}</span>
          </button>

          <button
            onClick={() => setCurrentTab('report')}
            className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Generate Court Report</span>
          </button>
        </div>
      </div>

      {/* Processing Animation Overlay */}
      {isAnalyzing && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-blue-500/30 shadow-soft-xl text-center space-y-4 animate-in fade-in">
          <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 animate-spin">
            <BrainCircuit className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">AI Evidence Scanning in Progress</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Cross-referencing NVR CCTV timestamps, Medical Examiner autopsy toxicology, and Security Guard depositions...
          </p>
          <div className="w-64 h-2 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 animate-pulse w-3/4" />
          </div>
        </div>
      )}

      {/* Tabs Switcher Navigation Bar */}
      <div className="flex overflow-x-auto gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'summary' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Case Executive Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('ner')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'ner' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Named Entity Recognition (NER)</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/20">{nerEntities.length}</span>
        </button>

        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'timeline' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Chronological Timeline</span>
        </button>

        <button
          onClick={() => setActiveTab('contradictions')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'contradictions' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-slate-800'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Contradiction Detection Engine</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-950 text-amber-200 font-bold">{contradictions.length} Alerts</span>
        </button>

        <button
          onClick={() => setActiveTab('risk')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'risk' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Risk & Vulnerability Gauge</span>
        </button>

        <button
          onClick={() => setActiveTab('recommendations')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'recommendations' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>AI Recommendations</span>
        </button>
      </div>

      {/* Tab 1: Executive Document Summary */}
      {activeTab === 'summary' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>AI Synthesized Case Fact Sheet</span>
            </h3>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
              <p>
                <strong>Case Matter Overview:</strong> {activeCase?.description}
              </p>
              <p>
                <strong>Key Forensic Finding:</strong> Medical Examiner report confirms chemical poisoning via BZ-44 Sedative between 21:30 and 22:15 PM on March 11, 2026. Digital CCTV footage places Suspect Rajiv Shah inside deceased suite during the exact time window (21:40 - 21:58 PM).
              </p>
              <p>
                <strong>Critical Discrepancy Note:</strong> Head Security Guard Ramesh Verma claims Suspect arrived only at 22:30 PM. This deposition is directly contradicted by encrypted NVR camera frames.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-3">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Primary Allegations & Theories</h4>
              <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 list-disc list-inside">
                <li>Pre-meditated homicide via chemical toxin administration in executive suite.</li>
                <li>Unilateral transfer of $4.2 Million to Seychelles entity Zenith Holdings Ltd.</li>
                <li>Falsification of security gate physical logbooks to construct false alibi.</li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-3">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Next Judicial Actions Suggested</h4>
              <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 list-disc list-inside">
                <li>Issue summons for Security Guard Ramesh Verma for cross-examination.</li>
                <li>Obtain Call Detail Records (CDR) for cellular tower triangulation.</li>
                <li>Subpoena banking logs for Zenith Holdings Ltd account holders.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Named Entity Recognition Explorer */}
      {activeTab === 'ner' && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Person', 'Organization', 'Court', 'Date', 'Location', 'Vehicle', 'Phone', 'Weapon'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedEntityType(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  selectedEntityType === cat 
                    ? 'bg-slate-900 text-white dark:bg-blue-600' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Entities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEntities.map(ner => (
              <div
                key={ner.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${getEntityBadgeColor(ner.type)}`}>
                    {ner.type}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    Confidence: {(ner.confidence * 100).toFixed(0)}%
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{ner.text}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ner.contextSnippet}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Occurrences: {ner.occurrences}x</span>
                  <span className="text-blue-600 font-semibold cursor-pointer hover:underline">View Citations →</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Tab 3: Chronological Timeline Generator */}
      {activeTab === 'timeline' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">AI Chronological Incident Timeline</h3>
              <p className="text-xs text-slate-500">Stitched automatically from CCTV frames, ledger logs, and witness statements</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              5 Timeline Milestones
            </span>
          </div>

          <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-700 space-y-8">
            {timelineEvents.map((ev, i) => (
              <div key={ev.id} className="relative group">
                {/* Node Bullet */}
                <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full ring-4 ring-white dark:ring-slate-900 ${ev.verified ? 'bg-blue-600' : 'bg-amber-500 animate-ping'}`} />

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-blue-600 dark:text-blue-400">{ev.timestamp}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ev.verified ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'}`}>
                      {ev.verified ? 'Verified Digital Log' : 'Discrepant Deposition'}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{ev.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{ev.description}</p>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 border-t border-slate-200 dark:border-slate-700/60">
                    <span>Evidence Source: <strong className="text-slate-800 dark:text-slate-200">{ev.evidenceName}</strong></span>
                    <span>Confidence: {(ev.confidenceScore * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Contradiction Engine (Side-by-Side Inconsistency Highlights) */}
      {activeTab === 'contradictions' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div className="text-xs text-amber-900 dark:text-amber-200 font-medium">
              <strong>Contradiction Alert:</strong> The AI cross-examination matrix detected conflicting statements between physical witness depositions and digital CCTV timestamps.
            </div>
          </div>

          {contradictions.map(con => (
            <div key={con.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
              
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Topic: {con.topic}</span>
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 uppercase">
                  {con.severity} Severity Discrepancy
                </span>
              </div>

              {/* Side-by-Side Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Statement A */}
                <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-700 dark:text-blue-300">
                    <span>Evidence Source A (Digital CCTV)</span>
                    <span>{con.statementA.date}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 italic">
                    "{con.statementA.text}"
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Author: {con.statementA.speakerOrAuthor}
                  </div>
                </div>

                {/* Statement B */}
                <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-300">
                    <span>Evidence Source B (Witness Deposition)</span>
                    <span>{con.statementB.date}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 italic">
                    "{con.statementB.text}"
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Author: {con.statementB.speakerOrAuthor}
                  </div>
                </div>

              </div>

              {/* AI Analytical Assessment */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs space-y-1">
                <div className="font-bold text-amber-400">AI Synthesized Legal Analysis</div>
                <p className="text-slate-300">{con.analysis}</p>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Risk & Vulnerability Assessment */}
      {activeTab === 'risk' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in">
          <div className="md:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm text-center space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Overall Evidence Strength Score</h3>
            
            <div className="w-36 h-36 mx-auto rounded-full bg-slate-50 dark:bg-slate-800 border-8 border-blue-600 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-900 dark:text-white">{riskAssessment.overallScore}</span>
              <span className="text-[10px] font-bold text-blue-600 uppercase">Out of 100</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Reliability Rating:</span>
                <strong className="text-slate-900 dark:text-white">{riskAssessment.reliability}%</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Manipulation Risk:</span>
                <strong className="text-amber-600">{riskAssessment.manipulationRisk}</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Missing Link Items:</span>
                <strong className="text-red-600">{riskAssessment.missingEvidenceCount} Files</strong>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Vulnerability & Risk Factors Identified</h3>
            <ul className="space-y-3">
              {riskAssessment.vulnerabilityNotes.map((note, i) => (
                <li key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 6: AI Recommendations Drawer */}
      {activeTab === 'recommendations' && (
        <div className="space-y-4 animate-in fade-in">
          {aiRecommendations.map(rec => (
            <div key={rec.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {rec.category}
                  </span>
                  <span className="text-xs font-bold text-red-600">{rec.priority} Priority</span>
                </div>
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{rec.actionTitle}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">{rec.description}</p>
                <div className="text-[11px] text-slate-400 font-mono">AI Rationale: {rec.reasoning}</div>
              </div>

              <button className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md">
                Add Action to Case Plan
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
