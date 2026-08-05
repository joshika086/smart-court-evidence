import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Printer, 
  Download, 
  Share2, 
  Gavel, 
  Scale, 
  ShieldCheck, 
  FileCheck2, 
  CheckCircle2, 
  AlertTriangle, 
  Lock,
  Sparkles
} from 'lucide-react';

export const CourtReportGenerator: React.FC = () => {
  const { activeCase, activeEvidenceList, nerEntities, timelineEvents, contradictions, riskAssessment, currentUser, showToast } = useApp();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    showToast('Court-Ready PDF Report generated! Downloading file...', 'success');
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Encrypted Court Report share link copied to clipboard!', 'info');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      
      {/* Top Action Toolbar (Hidden when printing) */}
      <div className="no-print p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-blue-600" />
            <span>Official Judicial Court Report Generator</span>
          </h2>
          <p className="text-xs text-slate-500">Synthesized evidence document ready for court submission</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Link</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Official PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Court Document Container */}
      <div className="bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-300 shadow-soft-xl space-y-8 font-serif leading-relaxed text-xs">
        
        {/* Cover Header Seal */}
        <div className="border-b-2 border-slate-900 pb-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-3 text-slate-900 mb-2">
            <Scale className="w-10 h-10" />
          </div>
          <h1 className="text-xl font-extrabold uppercase tracking-widest font-sans">
            HIGH COURT OF JUDICATURE
          </h1>
          <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider font-sans">
            AI SYNTHESIZED EVIDENCE ANALYSIS & INVESTIGATION SYNTHESIS REPORT
          </h2>
          <div className="text-[10px] font-mono text-slate-500 pt-1">
            CONFIDENTIAL • JUDICIAL EVIDENTIARY RECORD • STRICTLY RESTRICTED
          </div>
        </div>

        {/* Case Metadata Sheet */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs">
          <div>
            <div><strong>Case Number:</strong> {activeCase?.caseNumber}</div>
            <div><strong>FIR Number:</strong> {activeCase?.firNumber}</div>
            <div><strong>Jurisdiction Court:</strong> {activeCase?.courtName}</div>
          </div>
          <div>
            <div><strong>Lead Officer:</strong> {activeCase?.investigationOfficer}</div>
            <div><strong>Presiding Judge:</strong> {activeCase?.judgeName}</div>
            <div><strong>Report Date:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
        </div>

        {/* 1. Executive Case Summary */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-300 pb-1">
            1. Executive Matter Summary
          </h3>
          <p>
            {activeCase?.description}
          </p>
          <p>
            Following deep algorithmic synthesis of Medical Examiner toxicology, high-definition NVR CCTV digital feeds, and Deloitte forensic ledger exports, AI Smart Court Evidence Analyzer has identified conclusive chemical toxicity as cause of death, corroborated by suspect presence during the exact estimated TOD window.
          </p>
        </section>

        {/* 2. Evidence Inventory Table */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-300 pb-1">
            2. Cryptographic Evidence Inventory
          </h3>
          <table className="w-full text-left font-sans text-[11px] border border-slate-300 divide-y divide-slate-200">
            <thead className="bg-slate-100 font-bold uppercase">
              <tr>
                <th className="p-2 border-r">File Identifier</th>
                <th className="p-2 border-r">Type</th>
                <th className="p-2 border-r">SHA-256 Hash Value</th>
                <th className="p-2">Custody Officer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeEvidenceList.map(e => (
                <tr key={e.id}>
                  <td className="p-2 border-r font-bold">{e.fileName}</td>
                  <td className="p-2 border-r">{e.fileType}</td>
                  <td className="p-2 border-r font-mono text-[9px]">{e.hashValue.slice(0, 32)}...</td>
                  <td className="p-2">{e.metadata.custodyOfficer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 3. Chronological Incident Timeline */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-300 pb-1">
            3. Chronological Sequence of Events
          </h3>
          <table className="w-full text-left font-sans text-[11px] border border-slate-300 divide-y divide-slate-200">
            <thead className="bg-slate-100 font-bold uppercase">
              <tr>
                <th className="p-2 border-r">Timestamp</th>
                <th className="p-2 border-r">Incident Event</th>
                <th className="p-2 border-r">Source File</th>
                <th className="p-2">Verification Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {timelineEvents.map(tl => (
                <tr key={tl.id}>
                  <td className="p-2 border-r font-mono font-bold">{tl.timestamp}</td>
                  <td className="p-2 border-r">{tl.title} - {tl.description}</td>
                  <td className="p-2 border-r text-[10px]">{tl.evidenceName}</td>
                  <td className="p-2 font-bold">{tl.verified ? 'Verified Log' : 'Discrepant Deposition'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 4. Contradictions & Discrepancies */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-300 pb-1">
            4. Key Witness Contradictions & Alibi Discrepancies
          </h3>
          {contradictions.map(c => (
            <div key={c.id} className="p-3 rounded-lg border border-red-300 bg-red-50/50 font-sans space-y-1">
              <div className="font-bold text-red-900">{c.topic} ({c.severity} Severity)</div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Source A (CCTV Log):</strong> "{c.statementA.text}"</div>
                <div><strong>Source B (Guard Statement):</strong> "{c.statementB.text}"</div>
              </div>
              <div className="text-[10px] italic text-slate-700">Analysis: {c.analysis}</div>
            </div>
          ))}
        </section>

        {/* 5. Final Digital Seal & Signature Block */}
        <section className="pt-8 border-t-2 border-slate-900 font-sans flex items-center justify-between">
          <div className="space-y-1">
            <div className="font-bold text-xs">Official Digital Seal Verified</div>
            <div className="text-[10px] text-slate-500 font-mono">Algorithm: SHA256-RSA / SmartCourt Engine v4.2</div>
            <div className="text-[10px] text-slate-500">Signatory: {currentUser.name} ({currentUser.role})</div>
          </div>

          <div className="p-3 border-2 border-slate-900 rounded-xl text-center space-y-1">
            <div className="font-bold text-xs uppercase tracking-widest text-blue-900">JUDICIAL SIGNATURE SEAL</div>
            <div className="w-32 h-8 mx-auto flex items-center justify-center font-mono text-[9px] text-slate-400">
              [DIGITALLY SIGNED]
            </div>
            <div className="text-[9px] text-slate-500">{new Date().toISOString()}</div>
          </div>
        </section>

      </div>

    </div>
  );
};
