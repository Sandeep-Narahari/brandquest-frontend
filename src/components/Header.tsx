'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
    id: string;
    name: string;
    handle: string;
    profile_image_url?: string;
}

export default function Header() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                setUser(JSON.parse(userStr));
            } catch (e) {
                console.error('Failed to parse user from local storage', e);
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
    };

    return (
        <header className="w-full h-20 bg-navy border-b border-border-gray px-6 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center gap-2">
                <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
                    Brand<span className="text-rocket-orange">Quest</span>
                </h1>
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-serif font-medium tracking-wide text-white">{user.name}</p>
                            <p className="text-xs text-text-secondary">@{user.handle}</p>
                        </div>
                        {user.profile_image_url ? (
                            <img
                                src={user.profile_image_url}
                                alt={user.name}
                                className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                            />
                        ) : (
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                        )}
                        <button
                            onClick={handleLogout}
                            className="ml-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                ) : null}
            </div>
        </header >
    );
}
