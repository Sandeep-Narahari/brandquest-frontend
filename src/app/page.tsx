'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Twitter, CheckCircle, Zap, Shield, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      window.location.href = '/dashboard';
    }
  }, []);

  const handleLogin = () => {
    window.location.href = `${backendUrl}/auth/x/login`;
  };

  return (
    <div className="min-h-screen bg-navy text-white font-sans selection:bg-brand-blue selection:text-white">

      {/* Hero Section */}
      <section className="relative px-6 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] bg-gradient-to-br from-brand-blue/20 to-quest-purple/20 rounded-full blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[600px] h-[600px] bg-gradient-to-tr from-deep-violet/20 to-electric-magenta/20 rounded-full blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charcoal border border-border-gray mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-rocket-orange animate-pulse"></span>
            <span className="text-sm font-medium text-text-secondary">Now live in beta</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold font-serif tracking-tight text-white mb-6"
          >
            Where Brands <span className="text-brand-blue">Meet Creators.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          >
            BrandQuest turns your audience into active partners. Launch missions, track engagement per tweet, and reward your most loyal fans instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={handleLogin}
              className="bg-rocket-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-600 transition-all shadow-xl hover:shadow-2xl hover:shadow-rocket-orange/20 hover:-translate-y-1 flex items-center gap-3 group"
            >
              <Twitter className="w-5 h-5 fill-white" />
              Launch with Sign in with X
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-navy border-t border-border-gray z-10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6 text-flame-yellow" />,
                title: "Instant Missions",
                desc: "Launch campaigns in seconds. Define goals, set rewards, and go live."
              },
              {
                icon: <Users className="w-6 h-6 text-brand-blue" />,
                title: "Real Engagement",
                desc: "Connect with verified creators who care about your brand, not bots."
              },
              {
                icon: <Shield className="w-6 h-6 text-quest-purple" />,
                title: "Secure Rewards",
                desc: "Automated tracking and payouts ensure everyone gets what they earned."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-charcoal border border-border-gray p-8 rounded-2xl shadow-sm hover:border-brand-blue/50 transition-colors"
              >
                <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center mb-6 border border-border-gray">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Prop Section */}
      <section className="py-24 overflow-hidden bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-4xl font-bold font-serif text-white mb-6">Built for the future of community.</h2>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Stop relying on passive likes. Start building active relationships. BrandQuest gives you the tools to incentivize specific actions and measure real impact.
              </p>
              <ul className="space-y-4">
                {[
                  "Verified Creator Profiles",
                  "Automated X (Twitter) API Integration",
                  "Real-time Analytics Dashboard",
                  "Direct Fan-to-Brand Communication"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-secondary">
                    <CheckCircle className="w-5 h-5 text-quest-purple" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="absolute inset-0 bg-brand-gradient rounded-3xl transform rotate-3 scale-95 opacity-20 blur-2xl"></div>
              <div className="relative bg-charcoal border border-border-gray rounded-2xl shadow-2xl p-8 transform -rotate-2">
                <div className="flex items-center gap-4 mb-6 border-b border-border-gray pb-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-navy font-bold">B</div>
                  <div>
                    <div className="font-bold text-white">BrandQuest Official</div>
                    <div className="text-sm text-text-secondary">@brandquest</div>
                  </div>
                  <div className="ml-auto text-xs bg-quest-purple/20 text-quest-purple px-2 py-1 rounded-full">Active Mission</div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-border-gray/50 rounded w-3/4"></div>
                  <div className="h-4 bg-border-gray/50 rounded w-full"></div>
                  <div className="h-4 bg-border-gray/50 rounded w-5/6"></div>
                </div>
                <div className="mt-6 flex gap-4">
                  <div className="h-10 bg-rocket-orange rounded-full w-32"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy border-t border-border-gray text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-serif font-bold text-white tracking-tight">
              Brand<span className="text-rocket-orange">Quest</span>
            </h1>
          </div>
          <div className="text-text-muted text-sm">
            © {new Date().getFullYear()} BrandQuest. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
