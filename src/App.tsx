import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { CaseManager } from './components/cases/CaseManager';
import { SmartUpload } from './components/evidence/SmartUpload';
import { AIEvidenceAnalyzer } from './components/analysis/AIEvidenceAnalyzer';
import { AIChatCopilot } from './components/chat/AIChatCopilot';
import { CourtReportGenerator } from './components/reports/CourtReportGenerator';
import { AnalyticsCenter } from './components/analytics/AnalyticsCenter';
import { AdminPanel } from './components/admin/AdminPanel';
import { SettingsPage } from './components/settings/SettingsPage';
import { GlobalSearchModal } from './components/search/GlobalSearchModal';
import { AuthModal } from './components/auth/AuthModal';
import { Toast } from './components/common/Toast';

const AppContent: React.FC = () => {
  const { currentTab, isAuthenticated } = useApp();

  // Navigation Guard: If not authenticated, always display Login Page
  if (!isAuthenticated && currentTab !== 'landing') {
    return (
      <>
        <LoginPage />
        <Toast />
      </>
    );
  }

  const renderTabContent = () => {
    switch (currentTab) {
      case 'landing': return <LandingPage />;
      case 'login': return <LoginPage />;
      case 'dashboard': return <DashboardOverview />;
      case 'cases': return <CaseManager />;
      case 'upload': return <SmartUpload />;
      case 'analyzer': return <AIEvidenceAnalyzer />;
      case 'chat': return <AIChatCopilot />;
      case 'report': return <CourtReportGenerator />;
      case 'analytics': return <AnalyticsCenter />;
      case 'admin': return <AdminPanel />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19] flex flex-col font-sans transition-colors">
      
      {/* Top Navbar */}
      {currentTab !== 'login' && <Navbar />}

      {/* Main Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Left Sidebar */}
        {currentTab !== 'landing' && currentTab !== 'login' && <Sidebar />}

        {/* Dynamic Section View */}
        <main className="flex-1 overflow-x-hidden">
          {renderTabContent()}
        </main>

      </div>

      {/* Global Modals & Notifications */}
      <GlobalSearchModal />
      <AuthModal />
      <Toast />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
