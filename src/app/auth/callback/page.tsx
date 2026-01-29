'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AuthCallbackPage() {
    const router = useRouter();

    useEffect(() => {
        const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN') {
                // Check if user has a role, if not redirect to onboarding
                // For now, just redirect to onboarding which handles role check
                router.push('/onboarding');
            }
        });

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <p>Authenticating...</p>
        </div>
    );
}
