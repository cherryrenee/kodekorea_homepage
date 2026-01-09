import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

// Lazy Loading (Code Splitting)
const LandingPage = lazy(() => import('./pages/LandingPage').then(module => ({ default: module.LandingPage })));
const ProgramRecruitmentPage = lazy(() => import('./pages/ProgramRecruitmentPage').then(module => ({ default: module.ProgramRecruitmentPage })));
const AdminHubPage = lazy(() => import('./pages/AdminHubPage').then(module => ({ default: module.AdminHubPage })));
const AdminChat = lazy(() => import('./pages/AdminChat').then(module => ({ default: module.AdminChat })));
const AdminInquiriesPage = lazy(() => import('./pages/AdminInquiriesPage').then(module => ({ default: module.AdminInquiriesPage })));
const AdminProgramPage = lazy(() => import('./pages/AdminProgramPage').then(module => ({ default: module.AdminProgramPage })));

// Loading Component
const PageLoader = () => (
  <div style={{
    height: '100vh',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0F172A',
    color: '#3b82f6'
  }}>
    <Loader2 className="spin-anim" size={48} />
  </div>
);

export default function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/recruit" element={<ProgramRecruitmentPage />} />

          {/* Admin Routes */}
          <Route path="/admin.kodekorea" element={<AdminHubPage />} />
          <Route path="/admin/chat" element={<AdminChat />} />
          <Route path="/admin/inquiries" element={<AdminInquiriesPage />} />
          <Route path="/admin/recruit" element={<AdminProgramPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
