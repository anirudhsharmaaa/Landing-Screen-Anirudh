'use client';

import { useState } from 'react';
import LandingPage from '@/components/pages/LandingPage';
import LoginPage from '@/components/pages/LoginPage';
import SignupPage from '@/components/pages/SignupPage';
import AccountSettingsPage from '@/components/pages/AccountSettingsPage';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'signup' | 'settings'>('landing');
  const [user, setUser] = useState<any>(null);

  const handleNavigate = (page: 'landing' | 'login' | 'signup' | 'settings', userData?: any) => {
    if (userData) {
      setUser(userData);
    }
    setCurrentPage(page);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
      {currentPage === 'signup' && <SignupPage onNavigate={handleNavigate} />}
      {currentPage === 'settings' && user && (
        <AccountSettingsPage user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}
