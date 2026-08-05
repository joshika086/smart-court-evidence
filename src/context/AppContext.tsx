import React, { createContext, useContext, useState, useEffect } from 'react';
import { Case, EvidenceItem, UserPersona, NotificationItem, NEREntity, TimelineEvent, Contradiction, RiskAssessment, AIRecommendation } from '../types';
import { mockCases, mockEvidenceItems, mockPersonas, mockNotifications, mockNEREntities, mockTimelineEvents, mockContradictions, mockRiskAssessment, mockAIRecommendations } from '../data/mockData';

export type NavTab = 
  | 'landing' 
  | 'login'
  | 'dashboard' 
  | 'cases' 
  | 'upload' 
  | 'analyzer' 
  | 'chat' 
  | 'report' 
  | 'analytics' 
  | 'notifications' 
  | 'admin' 
  | 'settings';

interface AppContextType {
  currentTab: NavTab;
  setCurrentTab: (tab: NavTab) => void;
  isAuthenticated: boolean;
  loginUser: (email: string, pass: string) => boolean;
  logoutUser: () => void;
  
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  toggleDarkMode: () => void;
  currentUser: UserPersona;
  setCurrentUser: (persona: UserPersona) => void;
  personas: UserPersona[];
  
  // Cases State
  cases: Case[];
  activeCaseId: string;
  setActiveCaseId: (id: string) => void;
  activeCase: Case | undefined;
  createCase: (newCase: Partial<Case>) => void;
  updateCase: (id: string, updated: Partial<Case>) => void;
  deleteCase: (id: string) => void;
  archiveCase: (id: string) => void;

  // Evidence & AI Analysis
  evidenceList: EvidenceItem[];
  addEvidence: (item: Partial<EvidenceItem>) => void;
  activeEvidenceList: EvidenceItem[];
  nerEntities: NEREntity[];
  timelineEvents: TimelineEvent[];
  contradictions: Contradiction[];
  riskAssessment: RiskAssessment;
  aiRecommendations: AIRecommendation[];

  // Processing state simulation
  isAnalyzing: boolean;
  runAIAnalysis: () => void;

  // Notifications & UI Modals
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;

  // Toast System
  showToast: (msg: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  toastMessage: { msg: string; type: 'success' | 'info' | 'warning' | 'error' } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to 'login' page as the default screen of the application!
  const [currentTab, setCurrentTabState] = useState<NavTab>('login');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false); // Light-first by default!
  const [currentUser, setCurrentUser] = useState<UserPersona>(mockPersonas[0]); // Default Judge persona
  
  const [cases, setCases] = useState<Case[]>(mockCases);
  const [activeCaseId, setActiveCaseId] = useState<string>('case-101');
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(mockEvidenceItems);

  const [nerEntities, setNerEntities] = useState<NEREntity[]>(mockNEREntities);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(mockTimelineEvents);
  const [contradictions, setContradictions] = useState<Contradiction[]>(mockContradictions);
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment>(mockRiskAssessment);
  const [aiRecommendations, setAiRecommendations] = useState<AIRecommendation[]>(mockAIRecommendations);

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  const [toastMessage, setToastMessage] = useState<{ msg: string; type: 'success' | 'info' | 'warning' | 'error' } | null>(null);

  // Protected route navigation guard
  const setCurrentTab = (tab: NavTab) => {
    if (!isAuthenticated && tab !== 'login' && tab !== 'landing') {
      setCurrentTabState('login');
      showToast('Please sign in to access court evidence features.', 'info');
      return;
    }
    setCurrentTabState(tab);
  };

  const loginUser = (email: string, pass: string) => {
    if (email && pass) {
      setIsAuthenticated(true);
      setCurrentTabState('dashboard');
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    setCurrentTabState('login');
    showToast('Signed out of Court Portal session.', 'info');
  };

  // Sync html class for dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const showToast = (msg: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const activeCase = cases.find(c => c.id === activeCaseId) || cases[0];
  const activeEvidenceList = evidenceList.filter(e => e.caseId === activeCaseId);

  const createCase = (newCaseData: Partial<Case>) => {
    const created: Case = {
      id: `case-${Date.now()}`,
      caseNumber: newCaseData.caseNumber || `HC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      firNumber: newCaseData.firNumber || `FIR No. ${Math.floor(100 + Math.random() * 900)}/2026`,
      title: newCaseData.title || 'Untitled Case Matter',
      courtName: newCaseData.courtName || 'District High Court',
      investigationOfficer: newCaseData.investigationOfficer || currentUser.name,
      judgeName: newCaseData.judgeName || 'Hon. Justice R. Sharma',
      filingDate: new Date().toISOString().split('T')[0],
      hearingDate: newCaseData.hearingDate || '2026-09-15',
      priority: newCaseData.priority || 'High',
      status: 'Investigation',
      description: newCaseData.description || 'New case created in system.',
      tags: newCaseData.tags || ['Initial Filing'],
      evidenceCount: 0,
      assignedOfficers: [currentUser.name],
      notesCount: 1,
      riskScore: 50,
      lastUpdated: 'Just now'
    };
    setCases([created, ...cases]);
    setActiveCaseId(created.id);
    showToast(`Case ${created.caseNumber} successfully created!`, 'success');
  };

  const updateCase = (id: string, updated: Partial<Case>) => {
    setCases(cases.map(c => c.id === id ? { ...c, ...updated, lastUpdated: 'Just now' } : c));
    showToast('Case details updated successfully.', 'info');
  };

  const deleteCase = (id: string) => {
    setCases(cases.filter(c => c.id !== id));
    showToast('Case removed from database.', 'warning');
    if (activeCaseId === id && cases.length > 1) {
      setActiveCaseId(cases.find(c => c.id !== id)?.id || '');
    }
  };

  const archiveCase = (id: string) => {
    setCases(cases.map(c => c.id === id ? { ...c, status: 'Archived' } : c));
    showToast('Case archived successfully.', 'info');
  };

  const addEvidence = (item: Partial<EvidenceItem>) => {
    const newItem: EvidenceItem = {
      id: `ev-${Date.now()}`,
      caseId: activeCaseId,
      fileName: item.fileName || 'Document_Evidence.pdf',
      fileType: item.fileType || 'Digital',
      mimeType: item.mimeType || 'application/pdf',
      fileSize: item.fileSize || '2.4 MB',
      uploadDate: new Date().toLocaleString(),
      hashValue: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      metadata: {
        author: currentUser.name,
        createdDate: new Date().toLocaleString(),
        custodyOfficer: currentUser.name
      },
      ocrStatus: 'Completed',
      rawTextSnippet: item.rawTextSnippet || 'Extracted evidence text snippet for legal analysis...',
      summary: item.summary || 'Uploaded document processed by Smart OCR engine.',
      analysisCompleted: true
    };
    setEvidenceList([newItem, ...evidenceList]);
    setCases(cases.map(c => c.id === activeCaseId ? { ...c, evidenceCount: c.evidenceCount + 1 } : c));
    showToast(`Uploaded ${newItem.fileName} & computed SHA-256 hash!`, 'success');
  };

  const runAIAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      showToast('AI Scan Complete: Extracted 10 Entities & 2 Contradictions', 'success');
    }, 2800);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    showToast('All notifications cleared.', 'info');
  };

  return (
    <AppContext.Provider value={{
      currentTab,
      setCurrentTab,
      isAuthenticated,
      loginUser,
      logoutUser,
      darkMode,
      setDarkMode,
      toggleDarkMode,
      currentUser,
      setCurrentUser,
      personas: mockPersonas,
      cases,
      activeCaseId,
      setActiveCaseId,
      activeCase,
      createCase,
      updateCase,
      deleteCase,
      archiveCase,
      evidenceList,
      addEvidence,
      activeEvidenceList,
      nerEntities,
      timelineEvents,
      contradictions,
      riskAssessment,
      aiRecommendations,
      isAnalyzing,
      runAIAnalysis,
      notifications,
      markNotificationRead,
      clearAllNotifications,
      searchQuery,
      setSearchQuery,
      isSearchOpen,
      setIsSearchOpen,
      isAuthOpen,
      setIsAuthOpen,
      showToast,
      toastMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
