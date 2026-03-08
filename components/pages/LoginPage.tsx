'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface LoginPageProps {
  onNavigate: (page: 'settings' | 'landing', userData?: any) => void;
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Simple validation - in real app this would call an API
    const userData = {
      email,
      password,
      name: email.split('@')[0],
    };

    onNavigate('settings', userData);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Signin to your PopX account</h1>
          <p className="text-gray-500 text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">Email Address</label>
            <Input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 bg-gray-100 border-gray-300 rounded-lg text-gray-700 placeholder:text-gray-500"
            />
          </div>

          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">Password</label>
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-4 bg-gray-100 border-gray-300 rounded-lg text-gray-700 placeholder:text-gray-500"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="submit"
            className="w-full h-12 bg-gray-400 hover:bg-gray-500 text-white font-semibold rounded-lg text-base"
          >
            Login
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => onNavigate('landing')}
            className="text-purple-600 hover:text-purple-700 text-sm font-medium"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
