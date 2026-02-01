'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function OnboardingPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Check for auto-login params from backend
        const tokenParam = searchParams.get('token');
        const userParam = searchParams.get('user');
        const stepParam = searchParams.get('step');

        if (tokenParam && userParam) {
            try {
                // Backend sends URL encoded JSON string for user
                const userStr = decodeURIComponent(userParam);
                // Verify it's valid JSON
                JSON.parse(userStr);

                localStorage.setItem('token', tokenParam);
                localStorage.setItem('user', userStr);

                // Redirect to dashboard immediately via hard reload to sync Header state
                window.location.href = '/dashboard';
                return;
            } catch (e) {
                console.error('Failed to parse user param for auto-login', e);
            }
        }

        // If already have token and not coming from OAuth (step param), redirect to dashboard
        const token = localStorage.getItem('token');
        if (token && !stepParam) {
            window.location.href = '/dashboard';
        }
    }, [searchParams, router]);

    const handleCompleteRegistration = async (role: 'brand' | 'user') => {
        setLoading(true);
        setError('');

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';
            const res = await fetch(`${apiUrl}/auth/complete-registration`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Important: include cookies
                body: JSON.stringify({ role }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));

                if (role === 'brand') {
                    if (data.hasBrandProfile) {
                        window.location.href = '/dashboard';
                    } else {
                        // For profile creation, we can keep router.push as the header sync isn't as critical until they finish
                        router.push('/onboarding/brand-profile');
                    }
                } else {
                    window.location.href = '/dashboard';
                }
            } else {
                setError(data.error || 'Failed to complete registration');
            }
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-navy p-6">
            <div className="max-w-2xl w-full text-center space-y-8 flex flex-col items-center">
                <h1 className="text-6xl md:text-8xl font-serif font-bold text-white tracking-tight mb-8">
                    Brand<span className="text-rocket-orange">Quest</span>
                </h1>
                <p className="text-xl text-text-secondary font-light">How do you want to use the platform?</p>

                {error && (
                    <p className="text-rocket-orange text-sm">{error}</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <button
                        onClick={() => handleCompleteRegistration('brand')}
                        disabled={loading}
                        className="flex flex-col items-center p-8 bg-charcoal rounded-2xl shadow-md hover:shadow-xl transition-all border border-border-gray hover:border-brand-blue group disabled:opacity-50"
                    >
                        <div className="h-16 w-16 bg-brand-blue/10 rounded-full mb-4 flex items-center justify-center text-brand-blue text-2xl border border-brand-blue/20">
                            🏢
                        </div>
                        <h3 className="text-2xl font-serif font-light tracking-wide text-white group-hover:text-brand-blue transition-colors">I am a Brand</h3>
                        <p className="mt-2 text-text-muted font-light tracking-wide">Create missions, track engagement, and reward fans.</p>
                    </button>

                    <button
                        onClick={() => handleCompleteRegistration('user')}
                        disabled={loading}
                        className="flex flex-col items-center p-8 bg-charcoal rounded-2xl shadow-md hover:shadow-xl transition-all border border-border-gray hover:border-quest-purple group disabled:opacity-50"
                    >
                        <div className="h-16 w-16 bg-quest-purple/10 rounded-full mb-4 flex items-center justify-center text-quest-purple text-2xl border border-quest-purple/20">
                            🚀
                        </div>
                        <h3 className="text-2xl font-serif font-light tracking-wide text-white group-hover:text-quest-purple transition-colors">I am a Creator</h3>
                        <p className="mt-2 text-text-muted font-light tracking-wide">Complete missions, earn XP, and win rewards.</p>
                    </button>
                </div>

                {loading && (
                    <p className="text-text-muted mt-4">Setting up your account...</p>
                )}
            </div>
        </div>
    );
}
