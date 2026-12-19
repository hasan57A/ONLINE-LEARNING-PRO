/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ui/Toast';
import { AmbientBackground } from './components/ui/AmbientBackground';
import { ScrollProgress } from './components/motion/kit';
import { IntroSplash, ScrollToTop } from './components/motion/Extras';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { ParticleField } from './components/motion/ParticleField';

import { DashboardLayout } from './components/layout/DashboardLayout';
import { AdminLayout } from './components/layout/AdminLayout';

import { HomePage } from './pages/HomePage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { SignInPage } from './pages/auth/SignInPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';





// Pages are downloaded only when someone opens them (keeps the first visit fast)
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage').then(m => ({ default: m.DashboardPage })));
const ToolsListPage = lazy(() => import('./pages/tools/ToolsListPage').then(m => ({ default: m.ToolsListPage })));
const UserAgentGeneratorPage = lazy(() => import('./pages/tools/UserAgentGeneratorPage').then(m => ({ default: m.UserAgentGeneratorPage })));
const LeadGeneratorPage = lazy(() => import('./pages/tools/LeadGeneratorPage').then(m => ({ default: m.LeadGeneratorPage })));
const TextShufflerPage = lazy(() => import('./pages/tools/TextShufflerPage').then(m => ({ default: m.TextShufflerPage })));
const DuplicateTextRemoverPage = lazy(() => import('./pages/tools/DuplicateTextRemoverPage').then(m => ({ default: m.DuplicateTextRemoverPage })));
const NumberGeneratorPage = lazy(() => import('./pages/tools/NumberGeneratorPage').then(m => ({ default: m.NumberGeneratorPage })));
const MailGeneratorPage = lazy(() => import('./pages/tools/MailGeneratorPage').then(m => ({ default: m.MailGeneratorPage })));
const ResourcesHubPage = lazy(() => import('./pages/resources/ResourcesHubPage').then(m => ({ default: m.ResourcesHubPage })));
const CpaNetworksPage = lazy(() => import('./pages/resources/CpaNetworksPage').then(m => ({ default: m.CpaNetworksPage })));
const ProxySitesPage = lazy(() => import('./pages/resources/ProxySitesPage').then(m => ({ default: m.ProxySitesPage })));
const AntidetectBrowsersPage = lazy(() => import('./pages/resources/AntidetectBrowsersPage').then(m => ({ default: m.AntidetectBrowsersPage })));
const HistoryPage = lazy(() => import('./pages/user/HistoryPage').then(m => ({ default: m.HistoryPage })));
const SavedResultsPage = lazy(() => import('./pages/user/SavedResultsPage').then(m => ({ default: m.SavedResultsPage })));
const ProfilePage = lazy(() => import('./pages/user/ProfilePage').then(m => ({ default: m.ProfilePage })));
const PaymentPage = lazy(() => import('./pages/user/PaymentPage').then(m => ({ default: m.PaymentPage })));
const SupportPage = lazy(() => import('./pages/user/SupportPage').then(m => ({ default: m.SupportPage })));
const SettingsPage = lazy(() => import('./pages/user/SettingsPage').then(m => ({ default: m.SettingsPage })));
const AnnouncementsPage = lazy(() => import('./pages/user/AnnouncementsPage').then(m => ({ default: m.AnnouncementsPage })));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage').then(m => ({ default: m.AdminOverviewPage })));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage').then(m => ({ default: m.AdminUsersPage })));
const AdminToolsPage = lazy(() => import('./pages/admin/AdminToolsPage').then(m => ({ default: m.AdminToolsPage })));
const AdminDatabasePage = lazy(() => import('./pages/admin/AdminDatabasePage').then(m => ({ default: m.AdminDatabasePage })));
const AdminPaymentsPage = lazy(() => import('./pages/admin/AdminPaymentsPage').then(m => ({ default: m.AdminPaymentsPage })));
const AdminSupportPage = lazy(() => import('./pages/admin/AdminSupportPage').then(m => ({ default: m.AdminSupportPage })));
const AdminSupportChannelsPage = lazy(() => import('./pages/admin/AdminSupportChannelsPage').then(m => ({ default: m.AdminSupportChannelsPage })));
const AdminAnnouncementsPage = lazy(() => import('./pages/admin/AdminAnnouncementsPage').then(m => ({ default: m.AdminAnnouncementsPage })));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage').then(m => ({ default: m.AdminSettingsPage })));

const PageLoading: React.FC = () => (
  <div className="flex items-center justify-center py-24">
    <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-amber-400 animate-spin" />
  </div>
);

const AppRoutes: React.FC = () => {
  const { path } = useRouter();

  // Root Homepage
  if (path === '/') {
    return <HomePage />;
  }

  // Authentication Routes
  if (path === '/signup') {
    return <SignUpPage />;
  }
  if (path === '/signin') {
    return <SignInPage />;
  }
  if (path === '/verify-email') {
    return <VerifyEmailPage />;
  }
  if (path === '/forgot-password') {
    return <ForgotPasswordPage />;
  }

  // Admin Routes (Rendered inside AdminLayout)
  if (path.startsWith('/admin')) {
    let adminContent = <AdminOverviewPage />;
    if (path === '/admin/users') adminContent = <AdminUsersPage />;
    else if (path === '/admin/tools') adminContent = <AdminToolsPage />;
    else if (path === '/admin/database') adminContent = <AdminDatabasePage />;
    else if (path === '/admin/payments') adminContent = <AdminPaymentsPage />;
    else if (path === '/admin/support') adminContent = <AdminSupportPage />;
    else if (path === '/admin/support-channels') adminContent = <AdminSupportChannelsPage />;
    else if (path === '/admin/announcements') adminContent = <AdminAnnouncementsPage />;
    else if (path === '/admin/settings') adminContent = <AdminSettingsPage />;

    return (
      <AdminLayout>
        <Suspense fallback={<PageLoading />}>{adminContent}</Suspense>
      </AdminLayout>
    );
  }

  // User Platform & Tools Routes (Rendered inside DashboardLayout)
  let dashboardContent = <DashboardPage />;

  if (path === '/tools') dashboardContent = <ToolsListPage />;
  else if (path === '/tools/user-agent-generator') dashboardContent = <UserAgentGeneratorPage />;
  else if (path === '/tools/lead-generator') dashboardContent = <LeadGeneratorPage />;
  else if (path === '/tools/text-shuffler') dashboardContent = <TextShufflerPage />;
  else if (path === '/tools/duplicate-text-remover') dashboardContent = <DuplicateTextRemoverPage />;
  else if (path === '/tools/number-generator') dashboardContent = <NumberGeneratorPage />;
  else if (path === '/tools/mail-generator') dashboardContent = <MailGeneratorPage />;
  else if (path === '/resources') dashboardContent = <ResourcesHubPage />;
  else if (path === '/resources/cpa-networks') dashboardContent = <CpaNetworksPage />;
  else if (path === '/resources/proxy-sites') dashboardContent = <ProxySitesPage />;
  else if (path === '/resources/antidetect-browsers') dashboardContent = <AntidetectBrowsersPage />;
  else if (path === '/history') dashboardContent = <HistoryPage />;
  else if (path === '/saved-results') dashboardContent = <SavedResultsPage />;
  else if (path === '/profile') dashboardContent = <ProfilePage />;
  else if (path === '/payment') dashboardContent = <PaymentPage />;
  else if (path === '/support') dashboardContent = <SupportPage />;
  else if (path === '/settings') dashboardContent = <SettingsPage />;
  else if (path === '/announcements') dashboardContent = <AnnouncementsPage />;

  return (
    <DashboardLayout>
      <Suspense fallback={<PageLoading />}>{dashboardContent}</Suspense>
    </DashboardLayout>
  );
};

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected application error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
          <div className="oe-panel oe-rgb-rose max-w-md w-full p-6 rounded-2xl space-y-4 text-center">
            <h1 className="text-lg font-bold text-slate-100">Something went wrong</h1>
            <p className="text-xs text-slate-400 break-words">{this.state.message}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-premium-primary px-5 py-2.5 rounded-xl text-xs cursor-pointer"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <ThemeProvider>
        <RouterProvider>
          <AuthProvider>
            <ToastProvider>
              <ScrollProgress />
              <ParticleField />
              <SmoothScroll />
              <ScrollToTop />
              <IntroSplash />
              <AmbientBackground />
              <AppRoutes />
            </ToastProvider>
          </AuthProvider>
        </RouterProvider>
      </ThemeProvider>
    </AppErrorBoundary>
  );
}
