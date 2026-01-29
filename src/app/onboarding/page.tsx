'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function OnboardingPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Check if coming from OAuth callback
        const stepParam = searchParams.get('step');

        // If already have token and not coming from OAuth, redirect to dashboard
        const token = localStorage.getItem('token');
        if (token && !stepParam) {
            router.push('/dashboard');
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
                router.push('/dashboard');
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
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
            <div className="max-w-2xl w-full text-center space-y-8">
                <h1 className="text-4xl font-bold text-gray-900">Welcome to BrandQuest</h1>
                <p className="text-xl text-gray-600">How do you want to use the platform?</p>

                {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <button
                        onClick={() => handleCompleteRegistration('brand')}
                        disabled={loading}
                        className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border-2 border-transparent hover:border-black group disabled:opacity-50"
                    >
                        <div className="h-16 w-16 bg-black rounded-full mb-4 flex items-center justify-center text-white text-2xl">
                            🏢
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-black">I am a Brand</h3>
                        <p className="mt-2 text-gray-500">Create missions, track engagement, and reward fans.</p>
                    </button>

                    <button
                        onClick={() => handleCompleteRegistration('user')}
                        disabled={loading}
                        className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border-2 border-transparent hover:border-blue-500 group disabled:opacity-50"
                    >
                        <div className="h-16 w-16 bg-blue-500 rounded-full mb-4 flex items-center justify-center text-white text-2xl">
                            🚀
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600">I am a Creator</h3>
                        <p className="mt-2 text-gray-500">Complete missions, earn XP, and win rewards.</p>
                    </button>
                </div>

                {loading && (
                    <p className="text-gray-500 mt-4">Setting up your account...</p>
                )}
            </div>
        </div>
    );
}
