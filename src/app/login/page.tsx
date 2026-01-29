'use client';

import React from 'react';

export default function LoginPage() {
  const handleLogin = () => {
    // Redirect to backend X OAuth login endpoint
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';
    window.location.href = `${apiUrl}/auth/x/login`;
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8 p-10 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">BrandQuest</h1>
          <p className="mt-2 text-gray-600">Sign in to start your quest</p>
        </div>

        <div className="mt-8 space-y-6">
          <button
            onClick={handleLogin}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors"
          >
            Sign in with X
          </button>

          <button
            onClick={() => {
              const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';
              window.location.href = `${apiUrl}/auth/mock/login`;
            }}
            className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors"
          >
            Mock Login (Dev Only)
          </button>
        </div>
      </div>
    </div>
  );
}
