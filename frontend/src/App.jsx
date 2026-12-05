/**
 * App.jsx - Main Router
 * Handles all routes, protected routes, and page layouts
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';

// Public Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Protected Pages
import Dashboard from './pages/dashboard/Dashboard';
import MockInterview from './pages/interview/MockInterview';
import InterviewSession from './pages/interview/InterviewSession';
import InterviewResult from './pages/interview/InterviewResult';
import InterviewHistory from './pages/interview/InterviewHistory';
import ResumeAnalyzer from './pages/resume/ResumeAnalyzer';
import CompanyList from './pages/company/CompanyList';
import CompanyDetail from './pages/company/CompanyDetail';
import CodingPractice from './pages/coding/CodingPractice';
import CodingProblem from './pages/coding/CodingProblem';
import AIMentor from './pages/mentor/AIMentor';
import ProfilePage from './pages/ProfilePage';
import AdminPanel from './pages/admin/AdminPanel';

// ── Protected Route Guard ─────────────────────────────────────────────────────
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
};

// ── Public Route (redirect if logged in) ─────────────────────────────────────
const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

      {/* Protected - with sidebar layout */}
      <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="interview" element={<MockInterview />} />
        <Route path="interview/session/:id" element={<InterviewSession />} />
        <Route path="interview/result/:id" element={<InterviewResult />} />
        <Route path="interview/history" element={<InterviewHistory />} />
        <Route path="resume" element={<ResumeAnalyzer />} />
        <Route path="companies" element={<CompanyList />} />
        <Route path="companies/:slug" element={<CompanyDetail />} />
        <Route path="coding" element={<CodingPractice />} />
        <Route path="coding/:id" element={<CodingProblem />} />
        <Route path="mentor" element={<AIMentor />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(15,23,42,0.95)',
              color: '#e2e8f0',
              border: '1px solid rgba(99,102,241,0.3)',
              backdropFilter: 'blur(16px)',
              borderRadius: '12px',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#0f172a' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#0f172a' } },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
