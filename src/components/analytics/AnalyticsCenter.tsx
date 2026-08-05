import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart3, 
  TrendingUp, 
  Sparkles, 
  Scale, 
  Users, 
  CheckCircle2, 
  Award, 
  ShieldCheck 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  CartesianGrid 
} from 'recharts';

export const AnalyticsCenter: React.FC = () => {
  const monthlyData = [
    { month: 'Jan', cases: 14, accuracy: 98.2, reports: 10 },
    { month: 'Feb', cases: 22, accuracy: 98.7, reports: 18 },
    { month: 'Mar', cases: 31, accuracy: 99.1, reports: 26 },
    { month: 'Apr', cases: 38, accuracy: 99.3, reports: 32 },
    { month: 'May', cases: 45, accuracy: 99.4, reports: 40 },
    { month: 'Jun', cases: 52, accuracy: 99.6, reports: 48 }
  ];

  const evidenceCategoryData = [
    { name: 'CCTV Video', value: 38, color: '#2563eb' },
    { name: 'Forensic Medical', value: 24, color: '#4f46e5' },
    { name: 'Witness Statements', value: 20, color: '#d4af37' },
    { name: 'Financial Audit', value: 18, color: '#16a34a' }
  ];

  const officerStats = [
    { name: 'Inspector Vikram Singh', casesHandled: 14, reportSpeed: '2.1 hrs', accuracy: '99.4%' },
    { name: 'SI Meera Nair', casesHandled: 9, reportSpeed: '1.8 hrs', accuracy: '98.9%' },
    { name: 'Inspector K. Patel', casesHandled: 7, reportSpeed: '3.0 hrs', accuracy: '97.5%' }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest">
            <BarChart3 className="w-4 h-4" />
            <span>Court Analytics & AI Performance Intelligence</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Judicial System Metrics Dashboard
          </h1>
          <p className="text-xs text-slate-500">Real-time throughput, accuracy ratings, & officer benchmarks</p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>AI Engine v4.2 Optimal</span>
        </div>
      </div>

      {/* Top 4 Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500">AI Model Precision Rating</div>
          <div className="text-3xl font-black text-blue-600 dark:text-blue-400 mt-1">99.4%</div>
          <div className="text-[10px] text-emerald-600 font-bold mt-1">+0.3% over prior quarter</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500">Average Case Processing Time</div>
          <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">2.4 Hrs</div>
          <div className="text-[10px] font-bold text-slate-500 mt-1">Down from 48 Hrs manual</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500">Contradictions Flagged</div>
          <div className="text-3xl font-black text-amber-600 dark:text-amber-400 mt-1">128</div>
          <div className="text-[10px] font-bold text-amber-600 mt-1">100% Cross-Exam Validated</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500">Court Reports Generated</div>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">174</div>
          <div className="text-[10px] font-bold text-emerald-600 mt-1">100% Print Verified</div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Chart: AI Accuracy Trend Line Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">AI Contradiction Accuracy Curve</h3>
              <p className="text-xs text-slate-500">NER extraction precision over time</p>
            </div>
            <span className="text-xs font-bold text-blue-600">6-Month Audit Trend</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[97, 100]} stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Line type="monotone" dataKey="accuracy" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} name="AI Accuracy %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart: Evidence Categories Donut Chart */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Ingested Evidence Categories</h3>
            <p className="text-xs text-slate-500">Distribution across 500+ processed files</p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={evidenceCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {evidenceCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Officer Performance Matrix */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm space-y-4">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Investigation Officer (IO) Efficiency Leaderboard</h3>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-3">Investigating Officer</th>
                <th className="p-3">Cases Handled</th>
                <th className="p-3">Avg Report Speed</th>
                <th className="p-3">AI Synergy Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {officerStats.map((o, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>{o.name}</span>
                  </td>
                  <td className="p-3 font-semibold">{o.casesHandled} Cases</td>
                  <td className="p-3 font-mono text-blue-600 dark:text-blue-400 font-bold">{o.reportSpeed}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {o.accuracy}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
