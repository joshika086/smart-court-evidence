export type CasePriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type CaseStatus = 'Investigation' | 'Under Review' | 'Trial Pending' | 'Court Active' | 'Closed' | 'Archived';
export type EvidenceType = 'Digital' | 'Physical' | 'Financial' | 'Witness' | 'Medical' | 'CCTV' | 'Forensic';
export type EntityType = 'Person' | 'Organization' | 'Court' | 'Date' | 'Location' | 'Vehicle' | 'Phone' | 'Weapon' | 'Financial';

export interface NEREntity {
  id: string;
  text: string;
  type: EntityType;
  confidence: number;
  occurrences: number;
  sourceDocId?: string;
  contextSnippet?: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  location?: string;
  keyEntities: string[];
  evidenceId: string;
  evidenceName: string;
  confidenceScore: number;
  verified: boolean;
}

export interface Contradiction {
  id: string;
  severity: 'High' | 'Medium' | 'Low';
  topic: string;
  statementA: {
    text: string;
    source: string;
    speakerOrAuthor: string;
    date: string;
  };
  statementB: {
    text: string;
    source: string;
    speakerOrAuthor: string;
    date: string;
  };
  analysis: string;
  resolved: boolean;
}

export interface RiskAssessment {
  overallScore: number; // 0 - 100
  strengthRating: 'Strong' | 'Moderate' | 'Weak' | 'Vulnerable';
  reliability: number; // 0 - 100
  manipulationRisk: 'Low' | 'Moderate' | 'High';
  missingEvidenceCount: number;
  chainOfCustodyVerified: boolean;
  vulnerabilityNotes: string[];
}

export interface AIRecommendation {
  id: string;
  category: 'Missing Document' | 'Witness Cross-Exam' | 'Further Investigation' | 'Forensic Verification';
  priority: 'High' | 'Medium' | 'Low';
  actionTitle: string;
  description: string;
  reasoning: string;
}

export interface EvidenceItem {
  id: string;
  caseId: string;
  fileName: string;
  fileType: EvidenceType;
  mimeType: string;
  fileSize: string;
  uploadDate: string;
  hashValue: string; // SHA-256
  metadata: {
    author?: string;
    device?: string;
    gpsCoordinates?: string;
    createdDate?: string;
    custodyOfficer: string;
  };
  ocrStatus: 'Completed' | 'Processing' | 'Failed' | 'N/A';
  rawTextSnippet?: string;
  summary?: string;
  entities?: NEREntity[];
  analysisCompleted: boolean;
}

export interface Case {
  id: string;
  caseNumber: string;
  firNumber: string;
  title: string;
  courtName: string;
  investigationOfficer: string;
  judgeName?: string;
  filingDate: string;
  hearingDate: string;
  priority: CasePriority;
  status: CaseStatus;
  description: string;
  tags: string[];
  evidenceCount: number;
  assignedOfficers: string[];
  notesCount: number;
  riskScore: number;
  lastUpdated: string;
}

export interface UserPersona {
  id: string;
  name: string;
  role: 'Judge' | 'Investigator' | 'Prosecutor' | 'Admin';
  title: string;
  department: string;
  avatar: string;
  email: string;
  employeeId: string;
  phoneNumber: string;
  designation: string;
  assignedOffice: string;
  accountStatus: string;
  twoFactorStatus: string;
  notificationPrefs: string;
  preferredLanguage: string;
  themePreference: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'evidence' | 'ai' | 'court' | 'report' | 'priority';
  read: boolean;
  linkId?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userName: string;
  role: string;
  action: string;
  resource: string;
  ipAddress: string;
  status: 'Success' | 'Flagged' | 'Denied';
}

export interface SystemHealth {
  ocrEngineStatus: 'Optimal' | 'Degraded' | 'Offline';
  aiInferenceLatencyMs: number;
  activeStorageGb: number;
  firestoreSync: 'Connected' | 'Syncing' | 'Error';
  dailyTokensUsed: number;
  monthlyQuotaPercentage: number;
}
