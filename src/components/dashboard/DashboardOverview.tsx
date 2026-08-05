import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FolderKanban, 
  FileText, 
  Sparkles, 
  Clock, 
  AlertTriangle, 
  FileCheck2, 
  TrendingUp, 
  Plus, 
  ArrowRight, 
  Calendar as CalendarIcon, 
  Scale, 
  ShieldAlert, 
  CheckCircle2, 
  MoreVertical,
  Filter,
  Search,
  UserCheck
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export const DashboardOverview: React.FC = () => {
  const { cases, evidenceList, setActiveCaseId, setCurrentTab, currentUser, riskAssessment, aiRecommendations } = useApp();

  const caseTrendData = [
    { month: 'Jan', cases: 12, resolved: 8 },
    { month: 'Feb', cases: 18, resolved: 14 },
    { month: 'Mar', cases: 24, resolved: 19 },
    { month: 'Apr', cases: 29, resolved: 22 },
    { month: 'May', cases: 35, resolved: 30 },
    { month: 'Jun', cases: 42, resolved: 36 }
  ];

  const categoryData = [
    { name: 'CCTV / Video', value: 35, color: '#2563eb' },
    { name: 'Medical / Autopsy', value: 25, color: '#4f46e5' },
    { name: 'Witness Statements', value: 20, color: '#d4af37' },
    { name: 'Financial Audit', value: 20, color: '#16a34a' }
  ];

  const stats = [
    { label: 'Active Cases', val: cases.length, icon: <FolderKanban className="w-5 h-5 text-blue-600" />, bg: 'bg-blue-50 dark:bg-blue-950/60', badge: '+12% this month' },
    { label: 'Evidence Uploaded', val: evidenceList.length + 18, icon: <FileText className="w-5 h-5 text-indigo-600" />, bg: 'bg-indigo-50 dark:bg-indigo-950/60', badge: '100% SHA-256' },
    { label: 'AI Analyses Completed', val: 42, icon: <Sparkles className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-50 dark:bg-purple-950/60', badge: '99.4% Accuracy' },
    { label: 'Pending Reviews', val: 5, icon: <Clock className="w-5 h-5 text-amber-600" />, bg: 'bg-amber-50 dark:bg-amber-950/60', badge: 'Requires Action' },
    { label: 'High-Risk Cases', val: cases.filter(c => c.riskScore > 75).length, icon: <AlertTriangle className="w-5 h-5 text-red-600" />, bg: 'bg-red-50 dark:bg-red-950/60', badge: 'High Risk' },
    { label: 'Court Reports Generated', val: 28, icon: <FileCheck2 className="w-5 h-5 text-emerald-600" />, bg: 'bg-emerald-50 dark:bg-emerald-950/60', badge: 'Print Ready' }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Top Banner & Quick Persona Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            <Scale className="w-4 h-4" />
            <span>Enterprise Legal Workspace</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Welcome back, {currentUser.name}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {currentUser.title} • {currentUser.department}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentTab('cases')}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-2"
          >
            <FolderKanban className="w-4 h-4 text-blue-600" />
            <span>Manage Cases</span>
          </button>

          <button
            onClick={() => setCurrentTab('upload')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Upload New Evidence</span>
          </button>
        </div>
      </div>

      {/* Top 6 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2.5 rounded-xl ${s.bg}`}>
                {s.icon}
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 truncate max-w-[80px]">
                {s.badge}
              </span>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">{s.val}</div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 truncate mt-0.5">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Recent Cases & Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Cases Table (Sticky Header) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
            
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Active Case Matters</h3>
                <p className="text-xs text-slate-500">Real-time courtroom investigation pipeline</p>
              </div>
              <button
                onClick={() => setCurrentTab('cases')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                <span>View All Cases</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Table with Sticky Header */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider sticky top-0">
                  <tr>
                    <th className="p-3">Case ID & Title</th>
                    <th className="p-3">FIR Number</th>
                    <th className="p-3">Priority</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Risk Gauge</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {cases.map(c => (
                    <tr
                      key={c.id}
                      onClick={() => {
                        setActiveCaseId(c.id);
                        setCurrentTab('analyzer');
                      }}
                      className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                    >
                      <td className="p-3">
                        <div className="font-bold text-blue-600 dark:text-blue-400">{c.caseNumber}</div>
                        <div className="text-slate-800 dark:text-slate-200 font-semibold line-clamp-1 max-w-[200px]">{c.title}</div>
                      </td>
                      <td className="p-3 font-mono text-slate-600 dark:text-slate-400">{c.firNumber}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          c.priority === 'Critical' ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300' :
                          c.priority === 'High' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                          'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                        }`}>
                          {c.priority}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {c.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full ${c.riskScore > 75 ? 'bg-red-500' : c.riskScore > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${c.riskScore}%` }}
                            />
                          </div>
                          <span className="font-bold text-[11px] text-slate-700 dark:text-slate-300">{c.riskScore}%</span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveCaseId(c.id);
                            setCurrentTab('analyzer');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] transition-colors"
                        >
                          Analyze AI
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          {/* Bar Chart: Monthly Cases & Resolution */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Monthly Case Processing Velocity</h3>
                <p className="text-xs text-slate-500">Track cases analyzed vs court reports finalized</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                +24% AI Throughput
              </span>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={caseTrendData}>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                  <Bar dataKey="cases" fill="#2563eb" radius={[6, 6, 0, 0]} name="Cases Processed" />
                  <Bar dataKey="resolved" fill="#16a34a" radius={[6, 6, 0, 0]} name="Court Reports Exported" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: AI Recommendations & Evidence Donut */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* AI Recommendations Alert Widget */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900 to-slate-900 text-white shadow-soft-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                <h3 className="font-extrabold text-sm text-white">AI Case Recommendations</h3>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-indigo-500/30 text-indigo-200">
                High Priority
              </span>
            </div>

            <div className="space-y-3">
              {aiRecommendations.slice(0, 2).map(rec => (
                <div key={rec.id} className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                    <span>{rec.actionTitle}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-tight">
                    {rec.description}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setCurrentTab('analyzer')}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Open AI Evidence Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Evidence Category Donut Chart */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Evidence File Distribution</h3>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {categoryData.map((c, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="truncate">{c.name} ({c.value}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Hearing Calendar Widget */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <CalendarIcon className="w-4 h-4 text-blue-600" />
                <span>Upcoming Hearing Dates</span>
              </div>
              <span className="text-[10px] font-bold text-blue-600">3 Scheduled</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-slate-900 dark:text-white">Tomorrow • 10:30 AM</div>
              <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">State v. Vikram Malhotra (Bench 3)</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Pre-trial Evidence & CCTV Contradiction Review</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
