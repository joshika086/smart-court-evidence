import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  MessageSquareCode, 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  FileText, 
  Download, 
  Trash2, 
  Copy, 
  Check, 
  Gavel,
  ArrowRight
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: { title: string; docId: string }[];
}

export const AIChatCopilot: React.FC = () => {
  const { activeCase, currentUser, showToast } = useApp();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'ai',
      text: `Hello ${currentUser.name}. I am your AI Legal Evidence Copilot initialized for Matter ${activeCase?.caseNumber}. You can ask me to synthesize witness testimonies, extract contradictions, audit timelines, or cross-reference evidence files.`,
      timestamp: '10:00 AM'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    'Summarize this case matter',
    'Show all contradictions in witness statements',
    'Which evidence items are weak or unverified?',
    'Generate chronological timeline of events',
    'Which document mentions March 11th?'
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = '';
      let replyCitations: { title: string; docId: string }[] = [];

      const lower = text.toLowerCase();
      if (lower.includes('summarize')) {
        replyText = `Executive Summary for ${activeCase?.caseNumber}:\nDeceased Vikram Malhotra was poisoned via compound BZ-44 between 21:30 and 22:15 PM. Suspect Rajiv Shah was captured entering the executive suite at 21:40 PM and departing at 21:58 PM with a briefcase. A $4.2M wire transfer to Seychelles shell entity Zenith Holdings occurred during his presence. Security Guard Ramesh Verma claims Shah arrived at 22:30 PM, which is contradicted by CCTV recordings.`;
        replyCitations = [{ title: 'Forensic_Autopsy_Report.pdf', docId: 'ev-1' }, { title: 'Executive_Office_CCTV.mp4', docId: 'ev-2' }];
      } else if (lower.includes('contradiction')) {
        replyText = `CRITICAL CONTRADICTION FOUND:\n1. NVR CCTV (Ev-2) records Suspect Rajiv Shah inside building at 21:40 PM.\n2. Security Guard Ramesh Verma deposition (Ev-3) claims Shah arrived at 22:30 PM.\nConclusion: 50-minute time gap indicates a fabricated alibi.`;
        replyCitations = [{ title: 'Witness_Statement_Security_Guard.docx', docId: 'ev-3' }];
      } else if (lower.includes('weak') || lower.includes('unverified')) {
        replyText = `Weakest Evidence Links:\n- Deposition of Ramesh Verma (Head Security Guard) has a 0% correlation with NVR video frames.\n- Suspect cellular phone is currently unrecovered, requiring CDR cell tower triangulation.`;
        replyCitations = [{ title: 'Risk_Assessment_Matrix', docId: 'risk-1' }];
      } else if (lower.includes('timeline')) {
        replyText = `Chronological Sequence of March 11, 2026:\n• 20:45 PM: Deceased enters office alone.\n• 21:40 PM: Suspect Rajiv Shah enters Suite 401.\n• 21:50 PM: $4.2M wire transfer executed.\n• 21:58 PM: Suspect exits suite.\n• 22:30 PM: Discrepant security guard entry logged.`;
        replyCitations = [{ title: 'Ledger_Audit_Export.pdf', docId: 'ev-4' }];
      } else {
        replyText = `I have analyzed the 4 primary evidence items for Case ${activeCase?.caseNumber}. In response to "${text}", the legal records confirm matching entities across the Medical Autopsy, NVR CCTV feeds, and Deloitte Ledger Audits.`;
        replyCitations = [{ title: 'Case_File_HC-2026-8942', docId: 'case-101' }];
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: replyCitations
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1400);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto h-[calc(100vh-6rem)] flex flex-col space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <span>Legal AI Copilot Assistant</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Active</span>
            </h2>
            <p className="text-xs text-slate-500">Matter: {activeCase?.caseNumber} • {activeCase?.title}</p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([]);
            showToast('Chat history cleared.', 'info');
          }}
          className="p-2 text-slate-400 hover:text-red-600 transition-colors"
          title="Clear Chat"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
              msg.sender === 'user' ? 'bg-slate-900 text-white dark:bg-blue-600' : 'bg-blue-600 text-white'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-xl p-4 rounded-2xl text-xs space-y-2 ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white rounded-tr-none'
                : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-none'
            }`}>
              <div className="whitespace-pre-wrap leading-relaxed font-medium">{msg.text}</div>

              {msg.citations && msg.citations.length > 0 && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Cited Evidence Sources</div>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.citations.map((c, idx) => (
                      <span key={idx} className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        <span>{c.title}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className={`text-[9px] ${msg.sender === 'user' ? 'text-blue-100' : 'text-slate-400'} text-right`}>
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 italic">
            <Bot className="w-4 h-4 animate-spin text-blue-600" />
            <span>AI Legal Engine is formulating citation response...</span>
          </div>
        )}
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-blue-500 whitespace-nowrap transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{qp}</span>
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI Copilot about witness depositions, timeline gaps, or evidence reliability..."
          className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none shadow-soft-sm"
        />
        <button
          type="submit"
          className="p-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md shadow-blue-600/20 transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
