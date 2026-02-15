/**
 * Header Component
 * 
 * Application header with navigation and user actions.
 * Displays app title, user name, and logout button.
 * 
 * Features:
 * - Link to dashboard
 * - User name display
 * - Logout functionality
 */

import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/slices/authSlice';

export default function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);

  /**
   * Handle user logout
   * Clears auth state and redirects to login
   */
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-primary-dark bg-primary shadow-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* App title - links to dashboard */}
        <Link to="/" className="text-lg font-semibold text-white">
          Task Manager
        </Link>
        
        {/* User info and actions */}
        <div className="flex items-center gap-4">
          {/* Display user name */}
          <span className="text-sm text-white">{user?.name}</span>
          
          {/* Logout button */}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-white/30 bg-primary-dark px-3 py-1.5 text-sm font-medium text-white hover:bg-primary-dark/80"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
