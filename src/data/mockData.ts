import { Case, EvidenceItem, NEREntity, TimelineEvent, Contradiction, RiskAssessment, AIRecommendation, UserPersona, NotificationItem, AuditLog, SystemHealth } from '../types';

export const mockPersonas: UserPersona[] = [
  {
    id: 'user-1',
    name: 'Hon. Justice Rajesh Sharma',
    role: 'Judge',
    title: 'Senior Sessions Judge',
    department: 'High Court Bench Division 4',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    email: 'justice.sharma@courts.gov.in',
    employeeId: 'EMP-9042-JUD',
    phoneNumber: '+91 98201 00192',
    designation: 'Senior Sessions Judge & Bench President',
    assignedOffice: 'Metropolitan High Court Complex, Judicial Chamber 304',
    accountStatus: 'Active • Verified Judicial Clearance',
    twoFactorStatus: 'Enabled (Hardware Token Level 3)',
    notificationPrefs: 'Email & In-App Alerts (System Enforced)',
    preferredLanguage: 'English (US) - Judicial Standard',
    themePreference: 'Light Mode (Enterprise Standard)'
  },
  {
    id: 'user-2',
    name: 'Inspector Vikram Singh',
    role: 'Investigator',
    title: 'Lead Investigating Officer (IO)',
    department: 'Special Crime Branch - Wing 9',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    email: 'v.singh@police.gov.in',
    employeeId: 'EMP-4189-INV',
    phoneNumber: '+91 98192 44102',
    designation: 'Chief Investigating Officer & Forensic Lead',
    assignedOffice: 'Special Crime Branch Headquarters, Suite 109',
    accountStatus: 'Active • Field Investigation Clearance',
    twoFactorStatus: 'Enabled (Mobile Authenticator)',
    notificationPrefs: 'Real-Time Immediate Push Alerts',
    preferredLanguage: 'English (US) - Judicial Standard',
    themePreference: 'Light Mode (Enterprise Standard)'
  },
  {
    id: 'user-3',
    name: 'Adv. Ananya Roy',
    role: 'Prosecutor',
    title: 'Senior Public Prosecutor',
    department: 'Directorate of Prosecution',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    email: 'ananya.roy@prosecution.law',
    employeeId: 'EMP-7712-PRO',
    phoneNumber: '+91 98334 11099',
    designation: 'Senior State Prosecutor & Evidence Advocate',
    assignedOffice: 'State Prosecutor Building, Office 412',
    accountStatus: 'Active • Legal Counsel Clearance',
    twoFactorStatus: 'Enabled (SMS & App Authentication)',
    notificationPrefs: 'Daily Summary & Priority Hearing Alerts',
    preferredLanguage: 'English (US) - Judicial Standard',
    themePreference: 'Light Mode (Enterprise Standard)'
  },
  {
    id: 'user-4',
    name: 'Dr. Marcus Vance',
    role: 'Admin',
    title: 'Chief LegalTech Administrator',
    department: 'Department of Justice Systems',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    email: 'admin.vance@smartcourt.ai',
    employeeId: 'EMP-0001-ADM',
    phoneNumber: '+91 98000 00001',
    designation: 'System Administrator & Security Officer',
    assignedOffice: 'Justice Technology Operations Center, Floor 8',
    accountStatus: 'Active • Full System Administrator Rights',
    twoFactorStatus: 'Enabled (Master Security Passkey)',
    notificationPrefs: 'All System Health & Audit Alerts',
    preferredLanguage: 'English (US) - Technical Standard',
    themePreference: 'Light Mode (Enterprise Standard)'
  }
];

export const mockCases: Case[] = [
  {
    id: 'case-101',
    caseNumber: 'HC-2026-8942',
    firNumber: 'FIR No. 412/2026',
    title: 'State v. Vikram Malhotra & Ors. (Corporate Homicide & Audit Audit)',
    courtName: 'Metropolitan High Court, Bench 3',
    investigationOfficer: 'Inspector Vikram Singh',
    judgeName: 'Hon. Justice Rajesh Sharma',
    filingDate: '2026-03-12',
    hearingDate: '2026-08-18',
    priority: 'Critical',
    status: 'Court Active',
    description: 'High-profile corporate investigation involving suspicious executive death, altered financial ledgers, and conflicting CCTV timestamps.',
    tags: ['Forensic Audit', 'CCTV Discrepancy', 'Corporate Crime', 'High Profile'],
    evidenceCount: 14,
    assignedOfficers: ['Inspector Vikram Singh', 'Sub-Inspector Rahul Dev', 'Forensic Expert Dr. S. Rao'],
    notesCount: 8,
    riskScore: 84,
    lastUpdated: '2 hours ago'
  },
  {
    id: 'case-102',
    caseNumber: 'HC-2026-9104',
    firNumber: 'FIR No. 109/2026',
    title: 'Federal Bureau v. Apex Logistics Ltd. (Cyber Wire Fraud)',
    courtName: 'District Cyber Tribunal, Court 12',
    investigationOfficer: 'SI Meera Nair',
    judgeName: 'Hon. Magistrate S. K. Gupta',
    filingDate: '2026-05-04',
    hearingDate: '2026-08-25',
    priority: 'High',
    status: 'Under Review',
    description: 'Sophisticated cross-border wire fraud, forged digital notary certificates, and offshore cryptocurrency shell transfers.',
    tags: ['Cyber Fraud', 'Crypto Wallet', 'Forgery', 'Digital Forensic'],
    evidenceCount: 9,
    assignedOfficers: ['SI Meera Nair', 'Cyber Analyst K. Roy'],
    notesCount: 4,
    riskScore: 68,
    lastUpdated: '5 hours ago'
  },
  {
    id: 'case-103',
    caseNumber: 'HC-2026-7781',
    firNumber: 'FIR No. 89/2026',
    title: 'National Transit Authority v. City Express Bus Corp (Collision Dispute)',
    courtName: 'Motor Accident Claims Tribunal',
    investigationOfficer: 'Inspector K. Patel',
    judgeName: 'Hon. Judge P. N. Verma',
    filingDate: '2026-02-18',
    hearingDate: '2026-09-02',
    priority: 'Medium',
    status: 'Investigation',
    description: 'Disputed fatal intersection collision between commercial bus and private sedan. Conflicting bystander depositions vs telematics log.',
    tags: ['Traffic Telematics', 'Witness Contradiction', 'CCTV Footage'],
    evidenceCount: 6,
    assignedOfficers: ['Inspector K. Patel'],
    notesCount: 3,
    riskScore: 42,
    lastUpdated: '1 day ago'
  }
];

export const mockEvidenceItems: EvidenceItem[] = [
  {
    id: 'ev-1',
    caseId: 'case-101',
    fileName: 'Forensic_Autopsy_Report_Malhotra.pdf',
    fileType: 'Medical',
    mimeType: 'application/pdf',
    fileSize: '4.8 MB',
    uploadDate: '2026-03-14 10:30 AM',
    hashValue: '8f4e3c91b72a4d95e01f68345c2901a672e81b490d1f3e28490a12fbc901e12a',
    metadata: {
      author: 'Dr. S. Rao, Chief Medical Examiner',
      device: 'Hospital DocuScan Pro v4.2',
      createdDate: '2026-03-13 18:45',
      custodyOfficer: 'Inspector Vikram Singh'
    },
    ocrStatus: 'Completed',
    rawTextSnippet: 'Post-mortem examination of deceased Vikram Malhotra indicates toxic concentrations of sedative compound BZ-44. Estimated time of death between 21:30 hrs and 22:15 hrs on March 11, 2026.',
    summary: 'Medical Examiner report confirming chemical toxicity (BZ-44) as primary cause of death, establishing TOD window between 21:30 - 22:15.',
    analysisCompleted: true
  },
  {
    id: 'ev-2',
    caseId: 'case-101',
    fileName: 'Executive_Office_CCTV_March11.mp4',
    fileType: 'CCTV',
    mimeType: 'video/mp4',
    fileSize: '184.2 MB',
    uploadDate: '2026-03-15 02:15 PM',
    hashValue: '3d91b48f72a4c95e01f68345c2901a672e81b490d1f3e28490a12fbc901e84a2',
    metadata: {
      device: 'HikVision NVR Camera 04 (Executive Floor)',
      gpsCoordinates: '18.9220 N, 72.8347 E',
      createdDate: '2026-03-11 21:00',
      custodyOfficer: 'SI Rahul Dev'
    },
    ocrStatus: 'Completed',
    rawTextSnippet: '[Visual Frame Analytics]: Subject A (Suspect Rajiv Shah) enters office door at 21:40:12. Subject exits at 21:58:45 carrying black leather briefcase.',
    summary: 'CCTV video analysis showing Suspect Rajiv Shah entering deceased office at 21:40 and departing at 21:58.',
    analysisCompleted: true
  },
  {
    id: 'ev-3',
    caseId: 'case-101',
    fileName: 'Witness_Statement_Security_Guard_Verma.docx',
    fileType: 'Witness',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: '1.2 MB',
    uploadDate: '2026-03-16 09:00 AM',
    hashValue: 'c95e01f68345c2901a672e81b490d1f3e28490a12fbc901e84a23d91b48f72a4',
    metadata: {
      author: 'Sub-Inspector Rahul Dev',
      createdDate: '2026-03-15 11:20',
      custodyOfficer: 'Inspector Vikram Singh'
    },
    ocrStatus: 'Completed',
    rawTextSnippet: 'Witness Statement of Head Guard Ramesh Verma: "I was on duty at the main gate. Mr. Rajiv Shah arrived at 22:30 PM and left at 23:15 PM. He was not present in the building before 22:30 PM."',
    summary: 'Deposition of security guard Ramesh Verma claiming suspect arrived much later at 22:30 PM, contradicting CCTV video evidence.',
    analysisCompleted: true
  },
  {
    id: 'ev-4',
    caseId: 'case-101',
    fileName: 'Ledger_Audit_Excel_Export.pdf',
    fileType: 'Financial',
    mimeType: 'application/pdf',
    fileSize: '3.4 MB',
    uploadDate: '2026-03-18 04:30 PM',
    hashValue: '1f68345c2901a672e81b490d1f3e28490a12fbc901e84a23d91b48f72a4c95e0',
    metadata: {
      author: 'Deloitte Forensic Audit Team',
      createdDate: '2026-03-17 16:00',
      custodyOfficer: 'Forensic Expert Dr. S. Rao'
    },
    ocrStatus: 'Completed',
    rawTextSnippet: 'Unauthorized ledger modification detected at 21:50:05 PM on March 11, 2026. $4.2 Million transferred from escrow account to Seychelles entity Zenith Holdings Ltd.',
    summary: 'Financial audit trail uncovering $4.2M illicit wire transfer initiated during the exact window suspect was inside deceased office.',
    analysisCompleted: true
  }
];

export const mockNEREntities: NEREntity[] = [
  { id: 'ner-1', text: 'Vikram Malhotra', type: 'Person', confidence: 0.99, occurrences: 42, contextSnippet: 'Deceased CEO of Malhotra Global Tech' },
  { id: 'ner-2', text: 'Rajiv Shah', type: 'Person', confidence: 0.97, occurrences: 28, contextSnippet: 'Chief Operating Officer / Key Suspect' },
  { id: 'ner-3', text: 'Ramesh Verma', type: 'Person', confidence: 0.94, occurrences: 12, contextSnippet: 'Night Shift Head Security Guard' },
  { id: 'ner-4', text: 'Zenith Holdings Ltd', type: 'Organization', confidence: 0.96, occurrences: 9, contextSnippet: 'Offshore shell corporation registered in Seychelles' },
  { id: 'ner-5', text: 'Metropolitan High Court', type: 'Court', confidence: 0.98, occurrences: 15, contextSnippet: 'Court of primary jurisdiction' },
  { id: 'ner-6', text: 'March 11, 2026', type: 'Date', confidence: 1.0, occurrences: 34, contextSnippet: 'Date of crime incident' },
  { id: 'ner-7', text: 'Executive Tower 4th Floor', type: 'Location', confidence: 0.92, occurrences: 18, contextSnippet: 'Crime Scene Location' },
  { id: 'ner-8', text: 'MH-01-CZ-9981 (Black SUV)', type: 'Vehicle', confidence: 0.91, occurrences: 7, contextSnippet: 'Suspect vehicle registered to Rajiv Shah' },
  { id: 'ner-9', text: '+91 98201 44321', type: 'Phone', confidence: 0.95, occurrences: 14, contextSnippet: 'Encrypted WhatsApp call origin number' },
  { id: 'ner-10', text: 'Compound BZ-44 Sedative', type: 'Weapon', confidence: 0.98, occurrences: 11, contextSnippet: 'Lethal chemical toxin used in poisoning' }
];

export const mockTimelineEvents: TimelineEvent[] = [
  {
    id: 'tl-1',
    timestamp: '2026-03-11 20:45:00',
    title: 'Deceased Enters Executive Office',
    description: 'Access log & CCTV verify Vikram Malhotra enters office alone after dinner.',
    location: 'Executive Suite 401',
    keyEntities: ['Vikram Malhotra', 'Executive Tower'],
    evidenceId: 'ev-2',
    evidenceName: 'Executive_Office_CCTV_March11.mp4',
    confidenceScore: 0.98,
    verified: true
  },
  {
    id: 'tl-2',
    timestamp: '2026-03-11 21:40:12',
    title: 'Suspect Rajiv Shah Arrival (CCTV)',
    description: 'CCTV footage records Rajiv Shah entering Suite 401 carrying a black leather case.',
    location: 'Executive Suite 401 Doorway',
    keyEntities: ['Rajiv Shah', 'Black Leather Case'],
    evidenceId: 'ev-2',
    evidenceName: 'Executive_Office_CCTV_March11.mp4',
    confidenceScore: 0.96,
    verified: true
  },
  {
    id: 'tl-3',
    timestamp: '2026-03-11 21:50:05',
    title: '$4.2M Unilateral Bank Wire Executed',
    description: 'Financial ledger registers unauthorized high-value transfer to Zenith Holdings Ltd offshore account.',
    location: 'Internal Financial System IP 192.168.1.104',
    keyEntities: ['Zenith Holdings Ltd', '$4.2 Million'],
    evidenceId: 'ev-4',
    evidenceName: 'Ledger_Audit_Excel_Export.pdf',
    confidenceScore: 0.99,
    verified: true
  },
  {
    id: 'tl-4',
    timestamp: '2026-03-11 21:58:45',
    title: 'Suspect Exits Suite 401 Rapidly',
    description: 'Camera frame captures Rajiv Shah leaving suite. Deceased fails to respond to phone calls thereafter.',
    location: 'Executive Elevator Hallway',
    keyEntities: ['Rajiv Shah', 'Vikram Malhotra'],
    evidenceId: 'ev-2',
    evidenceName: 'Executive_Office_CCTV_March11.mp4',
    confidenceScore: 0.95,
    verified: true
  },
  {
    id: 'tl-5',
    timestamp: '2026-03-11 22:30:00',
    title: 'Discrepant Entry Logged by Security Guard',
    description: 'Guard Ramesh Verma manually writes entry claiming Shah arrived at 22:30 PM (Direct Contradiction).',
    location: 'Main Building Gate',
    keyEntities: ['Ramesh Verma', 'Rajiv Shah'],
    evidenceId: 'ev-3',
    evidenceName: 'Witness_Statement_Security_Guard_Verma.docx',
    confidenceScore: 0.40,
    verified: false
  }
];

export const mockContradictions: Contradiction[] = [
  {
    id: 'con-1',
    severity: 'High',
    topic: 'Suspect Arrival Time & Presence in Building',
    statementA: {
      text: 'Subject Rajiv Shah entered Executive Suite 401 at 21:40:12 and departed at 21:58:45 PM.',
      source: 'Executive_Office_CCTV_March11.mp4 (Timestamp 21:40:12)',
      speakerOrAuthor: 'HikVision Digital NVR System',
      date: '2026-03-11 21:40'
    },
    statementB: {
      text: 'Mr. Rajiv Shah arrived at the premises only at 22:30 PM and left at 23:15 PM. He was not present earlier.',
      source: 'Witness_Statement_Security_Guard_Verma.docx (Line 14)',
      speakerOrAuthor: 'Ramesh Verma (Head Security Guard)',
      date: '2026-03-15 11:20'
    },
    analysis: 'CRITICAL DISCREPANCY: Digital CCTV timestamps unequivocally prove presence between 21:40 - 21:58 PM. Security Guard deposition is either falsified or coerced to provide a false alibi.',
    resolved: false
  },
  {
    id: 'con-2',
    severity: 'Medium',
    topic: 'Cause & Manner of Death Description',
    statementA: {
      text: 'Lethal chemical toxicity of BZ-44 Sedative found in bloodstream during toxicological panel.',
      source: 'Forensic_Autopsy_Report_Malhotra.pdf (Page 3)',
      speakerOrAuthor: 'Dr. S. Rao (Chief Medical Examiner)',
      date: '2026-03-13'
    },
    statementB: {
      text: 'Deceased appeared to have suffered sudden cardiac arrest due to high stress, no external trauma observed.',
      source: 'Initial_First_Responder_Memo.txt (Paragraph 2)',
      speakerOrAuthor: 'Officer D. Sharma (First Constable on Scene)',
      date: '2026-03-12'
    },
    analysis: 'Initial responder memo relied on visual inspection only. Medical Examiner toxicology confirmed chemical poisoning.',
    resolved: true
  }
];

export const mockRiskAssessment: RiskAssessment = {
  overallScore: 84,
  strengthRating: 'Strong',
  reliability: 91,
  manipulationRisk: 'Moderate',
  missingEvidenceCount: 2,
  chainOfCustodyVerified: true,
  vulnerabilityNotes: [
    'Security Guard testimony shows signs of alibi fabrication (High Contradiction Index).',
    'Mobile phone of Suspect Rajiv Shah currently unrecovered (Missing Physical Evidence).',
    'CCTV NVR clock drift of +42 seconds noted during forensic imaging.'
  ]
};

export const mockAIRecommendations: AIRecommendation[] = [
  {
    id: 'rec-1',
    category: 'Witness Cross-Exam',
    priority: 'High',
    actionTitle: 'Issue Subpoena for Security Guard Ramesh Verma',
    description: 'Cross-examine Ramesh Verma regarding 50-minute discrepancy between physical logbook and CCTV digital recording.',
    reasoning: 'AI Contradiction engine identified 0% correlation between guard deposition and encrypted NVR frames.'
  },
  {
    id: 'rec-2',
    category: 'Missing Document',
    priority: 'High',
    actionTitle: 'Request Call Detail Records (CDR) for +91 98201 44321',
    description: 'Obtain tower location logs for Suspect phone between 21:00 PM and 23:00 PM on March 11.',
    reasoning: 'Will corroborate CCTV positioning and neutralize false alibi defense.'
  },
  {
    id: 'rec-3',
    category: 'Forensic Verification',
    priority: 'Medium',
    actionTitle: 'Audit IP Address 192.168.1.104 Server Logs',
    description: 'Perform digital forensic extraction on server machine used to initiate Zenith Holdings wire transfer.',
    reasoning: 'Confirms whether wire transfer credentials were used locally or via remote desktop protocol (RDP).'
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'AI Analysis Complete',
    message: 'Deep Contradiction Engine finished analyzing Case HC-2026-8942. 2 Critical discrepancies detected.',
    timestamp: '10 mins ago',
    type: 'ai',
    read: false,
    linkId: 'case-101'
  },
  {
    id: 'notif-2',
    title: 'New Forensic Evidence Uploaded',
    message: 'Dr. S. Rao added Forensic_Autopsy_Report_Malhotra.pdf to Case HC-2026-8942.',
    timestamp: '1 hour ago',
    type: 'evidence',
    read: false,
    linkId: 'case-101'
  },
  {
    id: 'notif-3',
    title: 'Upcoming Court Hearing Reminder',
    message: 'Hearing scheduled for State v. Vikram Malhotra tomorrow at 10:30 AM (Court Bench 3).',
    timestamp: '3 hours ago',
    type: 'court',
    read: true,
    linkId: 'case-101'
  },
  {
    id: 'notif-4',
    title: 'Court Report Ready for Export',
    message: 'Official 9-page evidence synthesis report successfully generated with digital signature seal.',
    timestamp: '5 hours ago',
    type: 'report',
    read: true,
    linkId: 'case-101'
  }
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'log-1', timestamp: '2026-08-05 18:42:10', userName: 'Inspector Vikram Singh', role: 'Investigator', action: 'Uploaded File', resource: 'Forensic_Autopsy_Report.pdf', ipAddress: '10.200.4.12', status: 'Success' },
  { id: 'log-2', timestamp: '2026-08-05 18:45:33', userName: 'Hon. Justice Rajesh Sharma', role: 'Judge', action: 'Generated Court Report', resource: 'Case HC-2026-8942', ipAddress: '10.200.1.04', status: 'Success' },
  { id: 'log-3', timestamp: '2026-08-05 19:02:15', userName: 'Adv. Ananya Roy', role: 'Prosecutor', action: 'Ran Contradiction Engine', resource: 'Witness Depositions', ipAddress: '10.200.8.99', status: 'Success' },
  { id: 'log-4', timestamp: '2026-08-05 19:15:00', userName: 'Guest Analyst', role: 'Auditor', action: 'Attempted Root Config Modification', resource: 'System Encryption Keys', ipAddress: '192.168.1.205', status: 'Denied' }
];

export const mockSystemHealth: SystemHealth = {
  ocrEngineStatus: 'Optimal',
  aiInferenceLatencyMs: 240,
  activeStorageGb: 142.8,
  firestoreSync: 'Connected',
  dailyTokensUsed: 148200,
  monthlyQuotaPercentage: 18.4
};
