/**
 * Main App component
 * @author VB Entreprise
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Overview from './pages/Overview';
import ITProjects from './pages/it-services/Projects';
import ServiceTickets from './pages/it-services/ServiceTickets';
import Maintenance from './pages/it-services/Maintenance';
import Infrastructure from './pages/it-services/Infrastructure';
import Campaigns from './pages/marketing/Campaigns';
import SEO from './pages/marketing/SEO';
import SocialMedia from './pages/marketing/SocialMedia';
import ContentCalendar from './pages/marketing/ContentCalendar';
import PPC from './pages/marketing/PPC';
import Clients from './pages/clients/Clients';
import ClientUsers from './pages/clients/ClientUsers';
import Invoices from './pages/sales/Invoices';
import Payments from './pages/sales/Payments';
import Estimates from './pages/sales/Estimates';
import Subscriptions from './pages/sales/Subscriptions';
import Products from './pages/sales/Products';
import Expenses from './pages/sales/Expenses';
import TeamDirectory from './pages/team/Directory';
import TeamTasks from './pages/team/Tasks';
import Performance from './pages/team/Performance';
import SkillsMatrix from './pages/team/SkillsMatrix';
import LeaveManagement from './pages/team/LeaveManagement';
import LoginPage from './pages/LoginPage';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { RealTimeProvider } from './context/RealTimeContext';
import { ProtectedRoute } from './components/UI/ProtectedRoute';
import { menuItems } from './data/mockData';

// Inner component to access useLocation hook
const AppContent: React.FC = () => {
  const location = useLocation();
  const activePath = location.pathname;

  return (
    <div className="flex flex-col md:flex-row h-screen bg-neutral-100 text-neutral-800">
      <Sidebar 
        menuItems={menuItems}
        activePath={activePath}
      />
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/it-services/projects" element={<ITProjects />} />
        <Route path="/it-services/tickets" element={<ServiceTickets />} />
        <Route path="/it-services/maintenance" element={<Maintenance />} />
        <Route path="/it-services/infrastructure" element={<Infrastructure />} />
        <Route path="/marketing/campaigns" element={<Campaigns />} />
        <Route path="/marketing/seo" element={<SEO />} />
        <Route path="/marketing/social" element={<SocialMedia />} />
        <Route path="/marketing/content" element={<ContentCalendar />} />
        <Route path="/marketing/ppc" element={<PPC />} />
        <Route path="/customers/clients" element={<Clients />} />
        <Route path="/customers/client-users" element={<ClientUsers />} />
        <Route path="/sales/invoices" element={<Invoices />} />
        <Route path="/sales/payments" element={<Payments />} />
        <Route path="/sales/estimates" element={<Estimates />} />
        <Route path="/sales/subscriptions" element={<Subscriptions />} />
        <Route path="/sales/products" element={<Products />} />
        <Route path="/sales/expenses" element={<Expenses />} />
        <Route path="/team/directory" element={<TeamDirectory />} />
        <Route path="/team/tasks" element={<TeamTasks />} />
        <Route path="/team/performance" element={<Performance />} />
        <Route path="/team/skills" element={<SkillsMatrix />} />
        <Route path="/team/leave" element={<LeaveManagement />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <RealTimeProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route 
                  path="/*" 
                  element={
                    <ProtectedRoute>
                      <AppContent />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </BrowserRouter>
          </RealTimeProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;