import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import AlumniProfile from './pages/alumni-profile';
import LoginPage from './pages/login';
import ProjectCollaboration from './pages/project-collaboration';
import Home from './pages/home';
import AIChatbot from './pages/ai-chatbot';
import WebinarsPage from './pages/webinars';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import TestIntegration from './components/TestIntegration';
import EventsPage from './pages/EventsPage';
import MentorshipPage from './pages/MentorshipPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import MessagesPage from './pages/MessagesPage';
import { useAuth } from './contexts/AuthContext';

// Protected Route Component
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/auth" replace />;
}

// Public Route Component (redirect to dashboard if authenticated)
function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Public routes */}
        <Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
        <Route path="/auth" element={<PublicRoute><LoginForm /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        
        {/* Public navbar routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/alumni-profile" element={<AlumniProfile />} />
        <Route path="/webinars" element={<WebinarsPage />} />
        <Route path="/project-collaboration" element={<ProjectCollaboration />} />
        <Route path="/ai-chatbot" element={<AIChatbot />} />
        
        {/* Protected routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><EventsPage /></ProtectedRoute>} />
        <Route path="/mentorship" element={<ProtectedRoute><MentorshipPage /></ProtectedRoute>} />
        <Route path="/opportunities" element={<ProtectedRoute><OpportunitiesPage /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
        <Route path="/test" element={<ProtectedRoute><TestIntegration /></ProtectedRoute>} />
        
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
