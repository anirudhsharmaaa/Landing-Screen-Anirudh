'use client';

import { Button } from '@/components/ui/button';

interface LandingPageProps {
  onNavigate: (page: 'login' | 'signup') => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to PopX</h1>
          <p className="text-gray-500 text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => onNavigate('signup')}
            className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg text-base"
          >
            Create Account
          </Button>
          <Button
            onClick={() => onNavigate('login')}
            variant="outline"
            className="w-full h-12 bg-purple-100 hover:bg-purple-200 text-purple-900 border-purple-200 font-semibold rounded-lg text-base"
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
}
