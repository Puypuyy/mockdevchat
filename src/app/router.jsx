import { Routes, Route, Navigate } from 'react-router-dom';

import PersonalShell from '../__personal/layouts/PersonalShell';
import PersonalOnboardingPage from '../__personal/pages/PersonalOnboardingPage';
import PersonalDashboardPage from '../__personal/pages/PersonalDashboardPage';
import PersonalChatsPage from '../__personal/pages/PersonalChatsPage';
import PersonalConversationPage from '../__personal/pages/PersonalConversationPage';
import PersonalGroupsPage from '../__personal/pages/PersonalGroupsPage';
import PersonalPinnedPage from '../__personal/pages/PersonalPinnedPage';
import PersonalInteractionsPage from '../__personal/pages/PersonalInteractionsPage';

import BusinessShell from '../__business/layouts/BusinessShell';
import BusinessOnboardingPage from '../__business/pages/BusinessOnboardingPage';
import BusinessDashboardPage from '../__business/pages/BusinessDashboardPage';
import BusinessChatsPage from '../__business/pages/BusinessChatsPage';
import BusinessConversationPage from '../__business/pages/BusinessConversationPage';
import BusinessGroupsPage from '../__business/pages/BusinessGroupsPage';
import BusinessPinnedPage from '../__business/pages/BusinessPinnedPage';
import BusinessInboxPage from '../__business/pages/BusinessInboxPage';
import BusinessAnnouncementsPage from '../__business/pages/BusinessAnnouncementsPage';
import BusinessThreadsPage from '../__business/pages/BusinessThreadsPage';
import BusinessInteractionsPage from '../__business/pages/BusinessInteractionsPage';

/**
 * Application router.
 * Personal routes: /personal/*
 * Business routes: /business/*
 * Root redirects to /personal/dashboard.
 */
export default function AppRouter() {
  return (
    <Routes>
      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/personal/dashboard" replace />} />

      {/* Personal surface */}
      <Route path="/personal" element={<PersonalShell />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="onboarding" element={<PersonalOnboardingPage />} />
        <Route path="dashboard" element={<PersonalDashboardPage />} />
        <Route path="chats" element={<PersonalChatsPage />} />
        <Route path="chats/:conversationId" element={<PersonalConversationPage />} />
        <Route path="groups" element={<PersonalGroupsPage />} />
        <Route path="pinned" element={<PersonalPinnedPage />} />
        <Route path="interactions" element={<PersonalInteractionsPage />} />
      </Route>

      {/* Business surface */}
      <Route path="/business" element={<BusinessShell />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="onboarding" element={<BusinessOnboardingPage />} />
        <Route path="dashboard" element={<BusinessDashboardPage />} />
        <Route path="chats" element={<BusinessChatsPage />} />
        <Route path="chats/:conversationId" element={<BusinessConversationPage />} />
        <Route path="groups" element={<BusinessGroupsPage />} />
        <Route path="pinned" element={<BusinessPinnedPage />} />
        <Route path="inbox" element={<BusinessInboxPage />} />
        <Route path="announcements" element={<BusinessAnnouncementsPage />} />
        <Route path="threads" element={<BusinessThreadsPage />} />
        <Route path="interactions" element={<BusinessInteractionsPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/personal/dashboard" replace />} />
    </Routes>
  );
}
