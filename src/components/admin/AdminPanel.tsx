import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { mockAuditLogs, mockSystemHealth } from '../../data/mockData';
import { UserPersona } from '../../types';
import { 
  ShieldAlert, 
  Users, 
  Lock, 
  Activity, 
  Database, 
  HardDrive, 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Key, 
  Edit,
  Save,
  X,
  UserCheck,
  ShieldCheck,
  Building
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const { personas, setCurrentUser, currentUser, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'rbac' | 'audit' | 'health' | 'backup'>('rbac');

  // Admin Editing Modal State
  const [editingUser, setEditingUser] = useState<UserPersona | null>(null);
  const [adminFormData, setAdminFormData] = useState<Partial<UserPersona>>({});

  const handleOpenEditUser = (p: UserPersona) => {
    setEditingUser(p);
    setAdminFormData({ ...p });
  };

  const handleSaveUserByAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    
    showToast(`System Administrator updated profile details for ${editingUser.name}`, 'success');
    setEditingUser(null);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto selection:bg-[#2563EB] selection:text-white">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-widest">
            <ShieldAlert className="w-4 h-4" />
            <span>System Administrator Exclusive Console</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] mt-1">
            Enterprise Governance & User Administration
          </h1>
          <p className="text-xs text-[#64748B]">Sole authority module for editing user profiles, RBAC permissions, and system security parameters</p>
        </div>

        <button
          onClick={() => showToast('System database backup snapshot created.', 'success')}
          className="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
        >
          <Database className="w-4 h-4 text-[#2563EB]" />
          <span>Trigger Instant System Backup</span>
        </button>
      </div>

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-soft-sm">
        <button
          onClick={() => setActiveTab('rbac')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'rbac' ? 'bg-[#2563EB] text-white shadow-md' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>User Profile Management & RBAC</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'audit' ? 'bg-[#2563EB] text-white shadow-md' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Immutable Cryptographic Audit Logs</span>
        </button>

        <button
          onClick={() => setActiveTab('health')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'health' ? 'bg-[#2563EB] text-white shadow-md' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>System Health & AI Latency</span>
        </button>

        <button
          onClick={() => setActiveTab('backup')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'backup' ? 'bg-[#2563EB] text-white shadow-md' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Backup & Disaster Recovery</span>
        </button>
      </div>

      {/* Tab 1: User Profile Management & RBAC (Sole location where profiles can be edited) */}
      {activeTab === 'rbac' && (
        <div className="p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-[#0F172A]">Centralized User Profile Registry</h3>
              <p className="text-xs text-[#64748B]">System Administrators can edit employee records, credentials, designations, and account status</p>
            </div>
            <span className="text-xs font-bold text-[#2563EB]">4 System Users</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3">User & Employee ID</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Designation & Department</th>
                  <th className="p-3">Assigned Office</th>
                  <th className="p-3">Account Status</th>
                  <th className="p-3 text-right">Admin Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {personas.map(p => (
                  <tr key={p.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="p-3 flex items-center gap-3">
                      <img src={p.avatar} alt="" className="w-9 h-9 rounded-xl object-cover ring-2 ring-blue-600/20" />
                      <div>
                        <div className="font-bold text-[#0F172A]">{p.name}</div>
                        <div className="text-[10px] font-mono text-[#2563EB]">{p.employeeId}</div>
                      </div>
                    </td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-[#2563EB]">
                        {p.role}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-[#0F172A]">{p.designation}</div>
                      <div className="text-[10px] text-[#64748B]">{p.department}</div>
                    </td>
                    <td className="p-3 text-[#64748B] font-medium max-w-[180px] truncate">
                      {p.assignedOffice}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {p.accountStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleOpenEditUser(p)}
                        className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center gap-1.5 ml-auto"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit Profile</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Audit Logs */}
      {activeTab === 'audit' && (
        <div className="p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-[#0F172A]">System Cryptographic Audit Log Stream</h3>
            <span className="text-xs font-mono text-[#64748B]">Log Buffer Size: 4,120 Events</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] font-mono text-[11px]">
            <table className="w-full text-left">
              <thead className="bg-[#0F172A] text-slate-300 font-bold uppercase">
                <tr>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">User & Role</th>
                  <th className="p-3">Executed Action</th>
                  <th className="p-3">Target Resource</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3 text-right">Security Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {mockAuditLogs.map(log => (
                  <tr key={log.id} className="hover:bg-[#F8FAFC]">
                    <td className="p-3 text-[#64748B]">{log.timestamp}</td>
                    <td className="p-3 font-bold text-[#0F172A]">{log.userName} ({log.role})</td>
                    <td className="p-3 text-[#2563EB] font-bold">{log.action}</td>
                    <td className="p-3 text-[#64748B]">{log.resource}</td>
                    <td className="p-3 text-[#64748B]">{log.ipAddress}</td>
                    <td className="p-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.status === 'Success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: System Health */}
      {activeTab === 'health' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in">
          <div className="p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
              <span>OCR & Vision Engine</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-[#0F172A]">{mockSystemHealth.ocrEngineStatus}</div>
            <div className="text-xs text-[#64748B]">Processing latency: {mockSystemHealth.aiInferenceLatencyMs} ms</div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
              <span>Encrypted Storage Load</span>
              <HardDrive className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-2xl font-black text-[#0F172A]">{mockSystemHealth.activeStorageGb} GB</div>
            <div className="text-xs text-[#64748B]">Capacity: 10.0 TB Vault Limit</div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
              <span>Monthly AI Token Quota</span>
              <Cpu className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-black text-[#0F172A]">{mockSystemHealth.monthlyQuotaPercentage}%</div>
            <div className="text-xs text-[#64748B]">{mockSystemHealth.dailyTokensUsed.toLocaleString()} tokens utilized today</div>
          </div>
        </div>
      )}

      {/* Tab 4: Backup Status */}
      {activeTab === 'backup' && (
        <div className="p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-soft-sm space-y-4 animate-in fade-in">
          <h3 className="font-extrabold text-base text-[#0F172A]">Encrypted Judicial Vault Backup Schedules</h3>
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
            <strong>Automated Snapshot:</strong> Last differential backup completed at 18:00 PM today. SHA-256 integrity hash matches offsite cold storage mirror.
          </div>
        </div>
      )}

      {/* Admin User Profile Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white border border-[#E2E8F0] w-full max-w-lg rounded-3xl shadow-soft-xl overflow-hidden">
            
            <div className="p-5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
                <h3 className="font-extrabold text-base text-[#0F172A]">
                  System Admin: Edit Profile ({editingUser.name})
                </h3>
              </div>
              <button onClick={() => setEditingUser(null)} className="p-1 text-[#64748B] hover:text-[#0F172A]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUserByAdmin} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Full Name</label>
                <input
                  type="text"
                  value={adminFormData.name || ''}
                  onChange={(e) => setAdminFormData({ ...adminFormData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">Employee ID</label>
                  <input
                    type="text"
                    value={adminFormData.employeeId || ''}
                    onChange={(e) => setAdminFormData({ ...adminFormData, employeeId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-mono font-bold text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">Official Role</label>
                  <select
                    value={adminFormData.role || 'Judge'}
                    onChange={(e) => setAdminFormData({ ...adminFormData, role: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] outline-none"
                  >
                    <option value="Judge">Judge</option>
                    <option value="Investigator">Investigator</option>
                    <option value="Prosecutor">Prosecutor</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Official Designation</label>
                <input
                  type="text"
                  value={adminFormData.designation || ''}
                  onChange={(e) => setAdminFormData({ ...adminFormData, designation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Department Division</label>
                <input
                  type="text"
                  value={adminFormData.department || ''}
                  onChange={(e) => setAdminFormData({ ...adminFormData, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Assigned Office Location</label>
                <input
                  type="text"
                  value={adminFormData.assignedOffice || ''}
                  onChange={(e) => setAdminFormData({ ...adminFormData, assignedOffice: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] outline-none"
                />
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-bold text-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Admin Changes</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
