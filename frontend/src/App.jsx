import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedLayout, PublicLayout, AssessmentLayout } from './components/Layout';

// Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import TopicSelect from './pages/Practice/TopicSelect';
import PracticeSession from './pages/Practice/PracticeSession';
import TestSelect from './pages/Assessment/TestSelect';
import AssessmentSession from './pages/Assessment/AssessmentSession';
import ResultSummary from './pages/Results/ResultSummary';
import AnswerReview from './pages/Results/AnswerReview';
import Analytics from './pages/Analytics/Analytics';
import AdminDashboard from './pages/Admin/AdminDashboard';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Route>

          {/* Protected Main Routes */}
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/practice" element={<TopicSelect />} />
            <Route path="/practice/:topic" element={<PracticeSession />} />
            <Route path="/tests" element={<TestSelect />} />
            <Route path="/results/:attemptId" element={<ResultSummary />} />
            <Route path="/review/:attemptId" element={<AnswerReview />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          {/* Protected Assessment Routes (No Sidebar) */}
          <Route element={<AssessmentLayout />}>
            <Route path="/assessment/:testId" element={<AssessmentSession />} />
          </Route>
        </Routes>
        <Toaster position="top-right" toastOptions={{
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            border: '1px solid #334155',
          }
        }} />
      </Router>
    </AuthProvider>
  );
};

export default App;
