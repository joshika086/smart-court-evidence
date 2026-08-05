import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EvidenceType } from '../../types';
import { 
  UploadCloud, 
  FileText, 
  FileCode, 
  Film, 
  Music, 
  Image as ImageIcon, 
  ShieldCheck, 
  Sparkles, 
  Eye, 
  CheckCircle2, 
  Hash, 
  Clock, 
  User, 
  HardDrive,
  X,
  Play
} from 'lucide-react';

export const SmartUpload: React.FC = () => {
  const { activeEvidenceList, addEvidence, activeCase, setCurrentTab, runAIAnalysis } = useApp();
  const [dragActive, setDragActive] = useState(false);
  const [selectedPreview, setSelectedPreview] = useState<any | null>(null);

  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadFileType, setUploadFileType] = useState<EvidenceType>('Digital');
  const [uploadTextSnippet, setUploadTextSnippet] = useState('');

  const handleSimulatedDrop = (e: React.DragEvent | React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setDragActive(false);

    // Mock drop action
    const mockNames = [
      'Call_Recording_Wiretap_March11.mp3',
      'Bank_Wire_Escrow_Receipt.pdf',
      'Crime_Scene_Photo_Executive_Desk.jpg',
      'Witness_Statement_Receptionist_Kapoor.docx'
    ];
    const chosenName = mockNames[Math.floor(Math.random() * mockNames.length)];
    
    addEvidence({
      fileName: chosenName,
      fileType: chosenName.endsWith('.mp3') ? 'Witness' : chosenName.endsWith('.jpg') ? 'Physical' : 'Digital',
      mimeType: chosenName.endsWith('.mp3') ? 'audio/mpeg' : chosenName.endsWith('.jpg') ? 'image/jpeg' : 'application/pdf',
      fileSize: '3.6 MB',
      rawTextSnippet: 'Extracted raw data content from uploaded evidence item for OCR synthesis.',
      summary: 'Uploaded file automatically ingested into secure cryptographic evidence vault.'
    });
  };

  const handleManualUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFileName) return;

    addEvidence({
      fileName: uploadFileName,
      fileType: uploadFileType,
      rawTextSnippet: uploadTextSnippet || 'Custom uploaded evidence notes and OCR text...',
      summary: `Uploaded file ${uploadFileName} added to vault.`
    });

    setUploadFileName('');
    setUploadTextSnippet('');
  };

  const getFileIcon = (type: EvidenceType) => {
    switch (type) {
      case 'CCTV': return <Film className="w-5 h-5 text-blue-600" />;
      case 'Medical': return <FileText className="w-5 h-5 text-indigo-600" />;
      case 'Witness': return <FileCode className="w-5 h-5 text-amber-500" />;
      case 'Financial': return <HardDrive className="w-5 h-5 text-emerald-600" />;
      case 'Physical': return <ImageIcon className="w-5 h-5 text-purple-600" />;
      default: return <FileText className="w-5 h-5 text-slate-600" />;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest">
            <UploadCloud className="w-4 h-4" />
            <span>Smart Drag & Drop Evidence Vault</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Ingest Evidence for {activeCase?.caseNumber}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Auto-computes SHA-256 hash, extracts OCR text, & syncs metadata
          </p>
        </div>

        <button
          onClick={() => {
            runAIAnalysis();
            setCurrentTab('analyzer');
          }}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch AI Evidence Studio</span>
        </button>
      </div>

      {/* Drag & Drop Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Drop Zone Box */}
        <div className="lg:col-span-7">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleSimulatedDrop}
            className={`p-8 rounded-3xl border-2 border-dashed text-center transition-all flex flex-col items-center justify-center min-h-[320px] ${
              dragActive 
                ? 'border-blue-600 bg-blue-50/80 dark:bg-slate-800/80 scale-[0.99]' 
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 shadow-soft-sm'
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 mb-4 shadow-inner">
              <UploadCloud className="w-8 h-8" />
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Drag & Drop Legal Evidence Files Here
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mt-1">
              Supports PDF, DOCX, TXT, JPG, PNG, MP4, and MP3 files up to 500 MB per file
            </p>

            <div className="mt-6 flex items-center gap-3">
              <label className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-md shadow-blue-600/20 transition-all">
                <span>Browse Local Storage</span>
                <input type="file" onChange={handleSimulatedDrop} className="hidden" />
              </label>
              <span className="text-xs text-slate-400 font-medium">or drop anywhere</span>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4 text-[11px] text-slate-400 font-semibold">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>SHA-256 Auto Hash</span>
              </span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>OCR Text Extraction</span>
              </span>
            </div>
          </div>
        </div>

        {/* Manual Metadata Entry Form */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Manual Document & Deposition Ingestion</h3>
            <p className="text-xs text-slate-500">Add physical witness notes or specific court transcripts</p>

            <form onSubmit={handleManualUploadSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Document / Evidence Name</label>
                <input
                  type="text"
                  value={uploadFileName}
                  onChange={(e) => setUploadFileName(e.target.value)}
                  placeholder="e.g. CCTV_Hallway_Angle_02.mp4"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Evidence Category</label>
                <select
                  value={uploadFileType}
                  onChange={(e) => setUploadFileType(e.target.value as EvidenceType)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                >
                  <option value="Digital">Digital / Document</option>
                  <option value="CCTV">CCTV Video Footage</option>
                  <option value="Medical">Medical / Autopsy</option>
                  <option value="Witness">Witness Deposition</option>
                  <option value="Financial">Financial / Ledger</option>
                  <option value="Physical">Physical Crime Scene Photo</option>
                  <option value="Forensic">Forensic Analysis Report</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Raw Text / Deposition Notes</label>
                <textarea
                  rows={3}
                  value={uploadTextSnippet}
                  onChange={(e) => setUploadTextSnippet(e.target.value)}
                  placeholder="Paste witness statements or transcript text here for instant entity tagging..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-xs transition-colors"
              >
                Add File & Compute Cryptographic Hash
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Vault Evidence Inventory Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
        
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Uploaded Evidence Inventory</h3>
            <p className="text-xs text-slate-500">{activeEvidenceList.length} files currently stored for Case {activeCase?.caseNumber}</p>
          </div>
          <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Cryptographic Chain Verified</span>
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider sticky top-0">
              <tr>
                <th className="p-3">File Name & Type</th>
                <th className="p-3">Upload Date</th>
                <th className="p-3">SHA-256 Hash Value</th>
                <th className="p-3">Custody Officer</th>
                <th className="p-3">OCR Status</th>
                <th className="p-3 text-right">Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {activeEvidenceList.map(e => (
                <tr key={e.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                        {getFileIcon(e.fileType)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">{e.fileName}</div>
                        <div className="text-[10px] text-slate-400">{e.fileSize} • {e.fileType}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-slate-600 dark:text-slate-400 font-mono text-[11px]">{e.uploadDate}</td>
                  <td className="p-3 font-mono text-[10px] text-slate-500 max-w-[160px] truncate" title={e.hashValue}>
                    {e.hashValue}
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300 font-semibold">{e.metadata.custodyOfficer}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {e.ocrStatus}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedPreview(e)}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      title="Preview Document"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Preview Modal */}
      {selectedPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-xl rounded-3xl shadow-soft-xl overflow-hidden">
            <div className="p-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>{selectedPreview.fileName}</span>
              </h3>
              <button onClick={() => setSelectedPreview(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-950 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-2 border border-slate-200 dark:border-slate-800">
                <div className="font-bold text-slate-900 dark:text-white mb-2">[Extracted Text OCR Transcript]</div>
                <p className="leading-relaxed">{selectedPreview.rawTextSnippet}</p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="font-bold text-slate-900 dark:text-white">File Cryptographic Details</div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-400 space-y-1">
                  <div>SHA-256: {selectedPreview.hashValue}</div>
                  <div>Custody Officer: {selectedPreview.metadata.custodyOfficer}</div>
                  <div>Creation Date: {selectedPreview.metadata.createdDate}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
