import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { AdminChat } from './pages/AdminChat';
import { AdminInquiriesPage } from './pages/AdminInquiriesPage';
import { ProgramRecruitmentPage } from './pages/ProgramRecruitmentPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/recruit" element={<ProgramRecruitmentPage />} />
        <Route path="/admin/chat" element={<AdminChat />} />
        <Route path="/admin/inquiries" element={<AdminInquiriesPage />} />
      </Routes>
    </Router>
  );
}
