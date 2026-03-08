'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface SignupPageProps {
  onNavigate: (page: 'settings' | 'landing', userData?: any) => void;
}

export default function SignupPage({ onNavigate }: SignupPageProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'no',
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    // Simple validation
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    onNavigate('settings', formData);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Create your PopX account</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">
              Full Name<span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              name="fullName"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full h-11 px-4 bg-gray-200 border-0 rounded-lg text-gray-700 placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">
              Phone number<span className="text-red-500">*</span>
            </label>
            <Input
              type="tel"
              name="phoneNumber"
              placeholder="Marry Doe"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full h-11 px-4 bg-gray-200 border-0 rounded-lg text-gray-700 placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">
              Email address<span className="text-red-500">*</span>
            </label>
            <Input
              type="email"
              name="email"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handleChange}
              className="w-full h-11 px-4 bg-gray-200 border-0 rounded-lg text-gray-700 placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <Input
              type="password"
              name="password"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handleChange}
              className="w-full h-11 px-4 bg-gray-200 border-0 rounded-lg text-gray-700 placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-purple-600 text-sm font-medium mb-2">Company name</label>
            <Input
              type="text"
              name="companyName"
              placeholder="Marry Doe"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full h-11 px-4 bg-gray-200 border-0 rounded-lg text-gray-700 placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-gray-900 text-sm font-medium mb-3">Are you an Agency?*</label>
            <RadioGroup value={formData.isAgency} onValueChange={(value) => setFormData((prev) => ({ ...prev, isAgency: value }))}>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="yes" id="yes" className="w-5 h-5 bg-purple-600 border-purple-600" />
                <label htmlFor="yes" className="text-gray-700 font-medium cursor-pointer">
                  Yes
                </label>
              </div>
              <div className="flex items-center space-x-3 mt-2">
                <RadioGroupItem value="no" id="no" className="w-5 h-5 border-gray-300" />
                <label htmlFor="no" className="text-gray-700 font-medium cursor-pointer">
                  No
                </label>
              </div>
            </RadioGroup>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="submit"
            className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg text-base"
          >
            Create Account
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
