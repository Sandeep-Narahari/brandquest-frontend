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
        router.push('/');
    };

    return (
        <header className="w-full bg-white border-b border-gray-200 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">BrandQuest</h1>
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500">@{user.handle}</p>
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
                ) : (
                    <button
                        onClick={() => router.push('/login')}
                        className="px-4 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-md transition-colors"
                    >
                        Login
                    </button>
                )}
            </div>
        </header>
    );
}
