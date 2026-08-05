import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Case, CasePriority, CaseStatus } from '../../types';
import { 
  FolderKanban, 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Calendar, 
  User, 
  Tag, 
  Scale, 
  FileText, 
  AlertTriangle, 
  Trash2, 
  Archive, 
  Edit, 
  X, 
  Check, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const CaseManager: React.FC = () => {
  const { cases, createCase, updateCase, deleteCase, archiveCase, setActiveCaseId, setCurrentTab, activeCaseId } = useApp();

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'date' | 'risk' | 'priority'>('date');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCase, setEditingCase] = useState<Case | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    caseNumber: '',
    firNumber: '',
    courtName: 'Metropolitan High Court, Bench 3',
    investigationOfficer: 'Inspector Vikram Singh',
    judgeName: 'Hon. Justice Rajesh Sharma',
    priority: 'High' as CasePriority,
    hearingDate: '2026-09-10',
    description: '',
    tags: 'Forensic Audit, High Profile'
  });

  const handleOpenCreate = () => {
    setEditingCase(null);
    setFormData({
      title: '',
      caseNumber: `HC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      firNumber: `FIR No. ${Math.floor(100 + Math.random() * 900)}/2026`,
      courtName: 'Metropolitan High Court, Bench 3',
      investigationOfficer: 'Inspector Vikram Singh',
      judgeName: 'Hon. Justice Rajesh Sharma',
      priority: 'High',
      hearingDate: '2026-09-10',
      description: '',
      tags: 'Forensic Audit, High Profile'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Case) => {
    setEditingCase(c);
    setFormData({
      title: c.title,
      caseNumber: c.caseNumber,
      firNumber: c.firNumber,
      courtName: c.courtName,
      investigationOfficer: c.investigationOfficer,
      judgeName: c.judgeName || '',
      priority: c.priority,
      hearingDate: c.hearingDate,
      description: c.description,
      tags: c.tags.join(', ')
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = formData.tags.split(',').map(t => t.trim()).filter(Boolean);

    if (editingCase) {
      updateCase(editingCase.id, {
        ...formData,
        tags: tagArray
      });
    } else {
      createCase({
        ...formData,
        tags: tagArray
      });
    }
    setIsModalOpen(false);
  };

  // Filter & Sort Logic
  const filteredCases = cases.filter(c => {
    const matchesSearch = c.caseNumber.toLowerCase().includes(search.toLowerCase()) ||
                          c.firNumber.toLowerCase().includes(search.toLowerCase()) ||
                          c.title.toLowerCase().includes(search.toLowerCase()) ||
                          c.courtName.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || c.priority === priorityFilter;
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesPriority && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'risk') return b.riskScore - a.riskScore;
    return b.filingDate.localeCompare(a.filingDate);
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider">
            <FolderKanban className="w-4 h-4" />
            <span>Case Management Vault</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Judicial Matter Registry
          </h1>
          <p className="text-xs text-slate-500">Create, assign, filter, and track high-priority legal cases</p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Case</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Case Number, FIR, Title, Court..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          {/* Priority */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span>Priority:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 outline-none"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Status */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Court Active">Court Active</option>
              <option value="Under Review">Under Review</option>
              <option value="Investigation">Investigation</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          {/* Sort */}
          <button
            onClick={() => setSortBy(sortBy === 'risk' ? 'date' : 'risk')}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-blue-600" />
            <span>Sort: {sortBy === 'risk' ? 'Highest Risk' : 'Newest'}</span>
          </button>

        </div>

      </div>

      {/* Cases Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases.map(c => {
          const isCurrentActive = c.id === activeCaseId;
          return (
            <div
              key={c.id}
              className={`p-6 rounded-3xl bg-white dark:bg-slate-900 border transition-all duration-200 flex flex-col justify-between relative space-y-4 ${
                isCurrentActive 
                  ? 'border-blue-600 ring-2 ring-blue-600/20 shadow-soft-lg' 
                  : 'border-slate-200 dark:border-slate-800 shadow-soft-sm hover:shadow-soft-md'
              }`}
            >
              
              {/* Header Badges */}
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-blue-600 dark:text-blue-400">{c.caseNumber}</span>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    c.priority === 'Critical' ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300' :
                    c.priority === 'High' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                    'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  }`}>
                    {c.priority} Priority
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white line-clamp-1">{c.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{c.description}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {c.tags.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    #{t}
                  </span>
                ))}
              </div>

              {/* Metadata Grid */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1.5 border border-slate-100 dark:border-slate-700/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-blue-500" />
                    <span>Court:</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-200 truncate max-w-[150px]">{c.courtName}</span>
                </div>

                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Officer:</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-200 truncate">{c.investigationOfficer}</span>
                </div>

                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Evidence Count:</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-200">{c.evidenceCount} Files</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(c)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Edit Case"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => archiveCase(c.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                    title="Archive Case"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteCase(c.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete Case"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setActiveCaseId(c.id);
                    setCurrentTab('analyzer');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Launch AI Studio</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Modal Form for Create / Edit Case */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-3xl shadow-soft-xl overflow-hidden">
            
            <div className="p-6 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {editingCase ? 'Edit Case Information' : 'Create New Legal Case Matter'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Case Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. State v. Rajiv Shah (Homicide Investigation)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Case Number</label>
                  <input
                    type="text"
                    value={formData.caseNumber}
                    onChange={(e) => setFormData({ ...formData, caseNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">FIR Number</label>
                  <input
                    type="text"
                    value={formData.firNumber}
                    onChange={(e) => setFormData({ ...formData, firNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Court Name</label>
                  <input
                    type="text"
                    value={formData.courtName}
                    onChange={(e) => setFormData({ ...formData, courtName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as CasePriority })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Investigation Officer (IO)</label>
                <input
                  type="text"
                  value={formData.investigationOfficer}
                  onChange={(e) => setFormData({ ...formData, investigationOfficer: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Case Description & Background</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20"
                >
                  {editingCase ? 'Save Changes' : 'Create Case Matter'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
