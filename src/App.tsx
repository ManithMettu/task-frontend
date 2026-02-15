/**
 * App Component
 * 
 * Main application component that handles routing and authentication.
 * Sets up protected routes and manages initial user authentication state.
 */

import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchMe } from './store/slices/authSlice';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BoardView from './pages/BoardView';

/**
 * PrivateRoute Component
 * 
 * Wrapper component that protects routes requiring authentication.
 * Redirects to login if user is not authenticated.
 * 
 * @param children - Child components to render if authenticated
 */
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { token, loading } = useAppSelector((s) => s.auth);
  
  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="animate-pulse text-slate-600">Loading...</div>
      </div>
    );
  }
  
  // Redirect to login if no token
  if (!token) return <Navigate to="/login" replace />;
  
  // Render protected content
  return <>{children}</>;
}

/**
 * Main App Component
 * 
 * Handles:
 * - Route configuration
 * - Initial authentication check
 * - Protected route wrapping
 */
export default function App() {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((s) => s.auth);

  // Fetch user data on mount if token exists
  useEffect(() => {
    if (token) dispatch(fetchMe());
  }, [dispatch, token]);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected routes with layout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="board/:boardId" element={<BoardView />} />
      </Route>
      
      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
