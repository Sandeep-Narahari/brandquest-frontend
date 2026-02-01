'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
    id: string;
    role: string;
}

interface BrandProfile {
    brand_name: string;
    description: string;
    website: string;
    email: string;
    linkdin: string;
    banner_url: string;
    x: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<BrandProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        if (!token || !userStr) {
            router.push('/login');
            return;
        }

        const userData = JSON.parse(userStr);
        setUser(userData);

        if (userData.role === 'brand') {
            fetchProfile(token);
        } else {
            setLoading(false);
        }
    }, []);

    const fetchProfile = async (token: string) => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';
            const res = await fetch(`${apiUrl}/brand/profile`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                const data = await res.json();
                setProfile(data);
            } else if (res.status === 404) {
                // Profile doesn't exist yet, redirect to onboarding if you want to force it
                // or just show a "Create Profile" button
            }
        } catch (err) {
            console.error('Failed to fetch profile', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-navy">
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold font-serif text-white">
                        Welcome back!
                    </h1>
                    <p className="mt-2 text-text-secondary font-light">Here's what's happening with your brand today.</p>
                </div>

                {user?.role === 'brand' && (
                    <div className="space-y-6">
                        {/* Brand Profile Card */}
                        <div className="bg-charcoal overflow-hidden shadow-sm rounded-2xl border border-border-gray">
                            {profile?.banner_url && (
                                <div className="h-48 w-full relative">
                                    <img
                                        src={profile.banner_url}
                                        alt="Brand Banner"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent"></div>
                                </div>
                            )}

                            <div className="p-6 relative">
                                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                    <div>
                                        {profile ? (
                                            <>
                                                <h2 className="text-2xl font-bold font-serif text-white">{profile.brand_name}</h2>
                                                <div className="flex gap-3 text-sm text-text-muted mt-2 font-light">
                                                    {profile.website && (
                                                        <a href={profile.website} target="_blank" className="hover:text-brand-blue hover:underline flex items-center gap-1">
                                                            🌐 Website
                                                        </a>
                                                    )}
                                                    {profile.email && (
                                                        <a href={`mailto:${profile.email}`} className="hover:text-brand-blue hover:underline flex items-center gap-1">
                                                            ✉️ {profile.email}
                                                        </a>
                                                    )}
                                                </div>
                                                <p className="mt-4 text-text-secondary leading-relaxed max-w-2xl font-light">
                                                    {profile.description || "No description provided yet."}
                                                </p>
                                            </>
                                        ) : (
                                            <div>
                                                <h2 className="text-xl font-semibold font-serif text-white">Complete Your Profile</h2>
                                                <p className="text-text-muted mt-1 font-light">Set up your brand profile to start launching campaigns.</p>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => router.push('/onboarding/brand-profile')}
                                        className="px-4 py-2 bg-charcoal border border-border-gray text-white font-medium rounded-lg hover:border-brand-blue transition-all shadow-sm shrink-0"
                                    >
                                        {profile ? 'Edit Profile' : 'Create Profile'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Stats / Dashboard Placeholder */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-charcoal p-6 rounded-2xl shadow-sm border border-border-gray">
                                <h3 className="text-text-muted text-sm font-medium">Active Campaigns</h3>
                                <p className="text-3xl font-bold text-white mt-2">0</p>
                            </div>
                            <div className="bg-charcoal p-6 rounded-2xl shadow-sm border border-border-gray">
                                <h3 className="text-text-muted text-sm font-medium">Total Reach</h3>
                                <p className="text-3xl font-bold text-white mt-2">0</p>
                            </div>
                            <div className="bg-charcoal p-6 rounded-2xl shadow-sm border border-border-gray">
                                <h3 className="text-text-muted text-sm font-medium">Total Engagement</h3>
                                <p className="text-3xl font-bold text-white mt-2">0</p>
                            </div>
                        </div>

                    </div>
                )}

                {user?.role === 'user' && (
                    <div className="bg-charcoal p-8 rounded-2xl shadow-sm border border-border-gray">
                        <p className="text-text-muted">Creator dashboard coming soon...</p>
                    </div>
                )}
            </main>
        </div>
    );
}
