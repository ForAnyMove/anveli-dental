import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Campaigns } from './pages/Campaigns';
import { LeadSegments } from './pages/LeadSegments';
import { ConversationFlows } from './pages/ConversationFlows';
import { FlowBuilder } from './pages/FlowBuilder';
import { CallLogs } from './pages/CallLogs';
import { QualityReview } from './pages/QualityReview';
import { HumanAgents } from './pages/HumanAgents';
import { Scheduling } from './pages/Scheduling';
import { FollowUpMessages } from './pages/FollowUpMessages';
import { HubSpot } from './pages/HubSpot';
import { Settings } from './pages/Settings';

export const App: React.FC = () => {
  return (
    <AppProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/segments" element={<LeadSegments />} />
              <Route path="/flows" element={<ConversationFlows />} />
              <Route path="/flows/builder" element={<FlowBuilder />} />
              <Route path="/calls" element={<CallLogs />} />
              <Route path="/quality" element={<QualityReview />} />
              <Route path="/agents" element={<HumanAgents />} />
              <Route path="/scheduling" element={<Scheduling />} />
              <Route path="/followup" element={<FollowUpMessages />} />
              <Route path="/hubspot" element={<HubSpot />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
    </AppProvider>
  );
};
