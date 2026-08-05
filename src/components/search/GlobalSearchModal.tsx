import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, Folder, FileText, User, Calendar, ArrowRight, Gavel, Sparkles } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, cases, evidenceList, nerEntities, setActiveCaseId, setCurrentTab } = useApp();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const filteredCases = cases.filter(c => 
    c.caseNumber.toLowerCase().includes(query.toLowerCase()) ||
    c.firNumber.toLowerCase().includes(query.toLowerCase()) ||
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.investigationOfficer.toLowerCase().includes(query.toLowerCase())
  );

  const filteredEvidence = evidenceList.filter(e => 
    e.fileName.toLowerCase().includes(query.toLowerCase()) ||
    e.fileType.toLowerCase().includes(query.toLowerCase()) ||
    (e.summary && e.summary.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredEntities = nerEntities.filter(n =>
    n.text.toLowerCase().includes(query.toLowerCase()) ||
    n.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 px-4 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-2xl shadow-soft-xl overflow-hidden">
        
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FIR, Person Name, Date, Court, Evidence File, or Entity..."
            className="flex-1 bg-transparent text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          <button 
            onClick={() => setIsSearchOpen(false)} 
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          
          {/* Cases Match */}
          {filteredCases.length > 0 && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <Folder className="w-3.5 h-3.5 text-blue-500" />
                <span>Matching Cases ({filteredCases.length})</span>
              </div>
              <div className="space-y-1.5">
                {filteredCases.map(c => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setActiveCaseId(c.id);
                      setCurrentTab('cases');
                      setIsSearchOpen(false);
                    }}
                    className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-blue-50/70 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-blue-600 dark:text-blue-400">{c.caseNumber}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold">{c.firNumber}</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 line-clamp-1">{c.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evidence Match */}
          {filteredEvidence.length > 0 && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span>Evidence Records ({filteredEvidence.length})</span>
              </div>
              <div className="space-y-1.5">
                {filteredEvidence.map(e => (
                  <div
                    key={e.id}
                    onClick={() => {
                      setActiveCaseId(e.caseId);
                      setCurrentTab('analyzer');
                      setIsSearchOpen(false);
                    }}
                    className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-indigo-50/70 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between transition-colors group"
                  >
                    <div>
                      <div className="font-bold text-xs text-slate-900 dark:text-slate-100">{e.fileName}</div>
                      <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{e.summary}</div>
                    </div>
                    <Sparkles className="w-4 h-4 text-indigo-400 group-hover:text-indigo-600" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Entities Match */}
          {filteredEntities.length > 0 && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-500" />
                <span>Named Entities Extracted ({filteredEntities.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {filteredEntities.map(n => (
                  <div
                    key={n.id}
                    onClick={() => {
                      setCurrentTab('analyzer');
                      setIsSearchOpen(false);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500 cursor-pointer transition-all flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>{n.text}</span>
                    <span className="text-[10px] text-slate-400">({n.type})</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && filteredCases.length === 0 && filteredEvidence.length === 0 && filteredEntities.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-400">
              No matching records found for "{query}".
            </div>
          )}

        </div>

        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between text-[11px] text-slate-400">
          <span>Tip: Click any result to instantly launch the AI Evidence Studio</span>
          <span>Press ESC to close</span>
        </div>

      </div>
    </div>
  );
};
