/**
 * Layout Component
 * 
 * Main layout wrapper for authenticated pages.
 * Provides consistent structure with header and content area.
 * 
 * Structure:
 * - Header: Navigation and user info
 * - Main: Page content (rendered via Outlet)
 */

import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* App header with navigation */}
      <Header />
      
      {/* Main content area - child routes render here */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
