'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const handleLogin = () => {
    // Redirect to backend X OAuth login endpoint
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';
    window.location.href = `${apiUrl}/auth/x/login`;
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center p-6 relative overflow-hidden">

      {/* Background Ambience */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] bg-gradient-to-br from-brand-blue/10 to-quest-purple/10 rounded-full blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[600px] h-[600px] bg-gradient-to-tr from-deep-violet/10 to-electric-magenta/10 rounded-full blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="bg-charcoal border border-border-gray p-8 rounded-2xl shadow-2xl backdrop-blur-sm">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center mx-auto mb-6 border border-border-gray shadow-inner"
            >
              <span className="text-3xl font-bold text-white font-serif">B</span>
            </motion.div>
            <h1 className="text-3xl font-bold font-serif text-white mb-2">Welcome Back</h1>
            <p className="text-text-secondary">Sign in to continue your quest</p>
          </div>

          <div className="space-y-6">
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center gap-3 py-4 px-4 bg-white text-black rounded-xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:-translate-y-0.5 hover:shadow-lg group"
            >
              <Twitter className="w-5 h-5 fill-black" />
              Sign in with X
              <ArrowRight className="w-5 h-5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border-gray"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-charcoal text-text-muted">Secure access via Twitter</span>
              </div>
            </div>

            <p className="text-center text-sm text-text-muted">
              By signing in, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
