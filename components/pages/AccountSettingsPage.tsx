'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface AccountSettingsPageProps {
  user: any;
  onLogout: () => void;
}

export default function AccountSettingsPage({ user, onLogout }: AccountSettingsPageProps) {
  const [avatarUrl, setAvatarUrl] = useState('');

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Account Settings</h1>
          <Button
            onClick={onLogout}
            variant="ghost"
            className="text-gray-600 hover:text-gray-900"
          >
            Back
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-8">
        {/* Profile Section */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="w-16 h-16">
                <AvatarImage src={avatarUrl} alt={user.fullName || user.email} />
                <AvatarFallback className="bg-purple-600 text-white text-lg font-semibold">
                  {(user.fullName || user.email).charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <label className="absolute bottom-0 right-0 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-700 transition">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                  aria-label="Upload avatar"
                />
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
                  <path d="M20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
              </label>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900">{user.fullName || 'Marry Doe'}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>
            </div>
          </div>

          {/* Bio Section */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-700 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elit, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
            </p>
          </div>
        </div>

        {/* Account Settings Section */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Full Name</label>
              <div className="px-4 py-2 bg-gray-100 rounded-lg text-gray-700">
                {user.fullName || 'Marry Doe'}
              </div>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
              <div className="px-4 py-2 bg-gray-100 rounded-lg text-gray-700">
                {user.email}
              </div>
            </div>
            {user.phoneNumber && (
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Phone Number</label>
                <div className="px-4 py-2 bg-gray-100 rounded-lg text-gray-700">
                  {user.phoneNumber}
                </div>
              </div>
            )}
            {user.companyName && (
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Company Name</label>
                <div className="px-4 py-2 bg-gray-100 rounded-lg text-gray-700">
                  {user.companyName}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg text-base">
            Edit Profile
          </Button>
          <Button
            onClick={onLogout}
            className="w-full h-12 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg text-base"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
