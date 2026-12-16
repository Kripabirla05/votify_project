import React, { lazy, Suspense } from 'react';
import ErrorBoundary from '../components/common/ErrorBoundary';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout
import { AppLayout } from '../components/layout/Chrome';
import { useAuth } from '../context/AppContext';

// Every page is lazy loaded, so each one ships as its own chunk.
// Public Pages
const Home = lazy(() => import('../pages/Home'));
const AuthPage = lazy(() => import('../pages/auth/AuthPage'));
const CandidatePublic = lazy(() => import('../pages/CandidatePublic'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Admin Pages
const AdminImport = lazy(() => import('../pages/admin/AdminImport'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminCategories = lazy(() => import('../pages/admin/AdminCategories'));
const AdminCandidates = lazy(() => import('../pages/admin/AdminCandidates'));
const AdminVoters = lazy(() => import('../pages/admin/AdminVoters'));
const AdminResults = lazy(() => import('../pages/admin/AdminResults'));
const AdminAnnouncements = lazy(() => import('../pages/admin/AdminAnnouncements'));
const AdminProfile = lazy(() => import('../pages/admin/AdminProfile'));

// Candidate Pages
const CandidateDashboard = lazy(() => import('../pages/candidate/CandidateDashboard'));
const CandidateApply = lazy(() => import('../pages/candidate/CandidateApply'));
const CandidateCampaign = lazy(() => import('../pages/candidate/CandidateCampaign'));
const CandidateVotes = lazy(() => import('../pages/candidate/CandidateVotes'));
const CandidateResults = lazy(() => import('../pages/candidate/CandidateResults'));
const CandidateProfile = lazy(() => import('../pages/candidate/CandidateProfile'));

// Voter Pages
const VoterDashboard = lazy(() => import('../pages/voter/VoterDashboard'));
const VoterCategories = lazy(() => import('../pages/voter/VoterCategories'));
const VoterHistory = lazy(() => import('../pages/voter/VoterHistory'));
const VoterResults = lazy(() => import('../pages/voter/VoterResults'));
const VoterProfile = lazy(() => import('../pages/voter/VoterProfile'));

// Blocks a nested portal route unless the signed-in user has one of the
// allowed roles, bouncing them to their own dashboard instead (or to
// /login if signed out entirely).
const RoleRoute = ({ allowedRoles = [], children }) => {
  const { role, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    if (role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (role === 'candidate') return <Navigate to="/candidate/dashboard" replace />;
    return <Navigate to="/voter/dashboard" replace />;
  }

  return children;
};

export const AppRoutes = () => {
  return (
    <ErrorBoundary>
    <Suspense fallback={<p role="status" style={{ padding: 32 }}>Loading...</p>}>
    <Routes>
      {/* Public Landing & Authentication Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage />} />

      {/* Public dynamic route: /candidates/:candidateId (route params demo) */}
      <Route path="/candidates/:candidateId" element={<CandidatePublic />} />

      {/* Admin Portal Nested Routes */}
      <Route
        path="/admin"
        element={
          <RoleRoute allowedRoles={['admin']}>
            <AppLayout />
          </RoleRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="candidates" element={<AdminCandidates />} />
        <Route path="import" element={<AdminImport />} />
        <Route path="voters" element={<AdminVoters />} />
        <Route path="results" element={<AdminResults />} />
        <Route path="announcements" element={<AdminAnnouncements />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>

      {/* Candidate Portal Nested Routes */}
      <Route
        path="/candidate"
        element={
          <RoleRoute allowedRoles={['candidate']}>
            <AppLayout />
          </RoleRoute>
        }
      >
        <Route index element={<Navigate to="/candidate/dashboard" replace />} />
        <Route path="dashboard" element={<CandidateDashboard />} />
        <Route path="apply" element={<CandidateApply />} />
        <Route path="campaign" element={<CandidateCampaign />} />
        <Route path="votes" element={<CandidateVotes />} />
        <Route path="results" element={<CandidateResults />} />
        <Route path="profile" element={<CandidateProfile />} />
      </Route>

      {/* Voter Portal Nested Routes */}
      <Route
        path="/voter"
        element={
          <RoleRoute allowedRoles={['voter']}>
            <AppLayout />
          </RoleRoute>
        }
      >
        <Route index element={<Navigate to="/voter/dashboard" replace />} />
        <Route path="dashboard" element={<VoterDashboard />} />
        <Route path="categories" element={<VoterCategories />} />
        <Route path="history" element={<VoterHistory />} />
        <Route path="results" element={<VoterResults />} />
        <Route path="profile" element={<VoterProfile />} />
      </Route>

      {/* 404 Fallback Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
    </ErrorBoundary>
  );
};

export default AppRoutes;
