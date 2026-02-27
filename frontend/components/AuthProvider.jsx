'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useStore';

const publicRoutes = ['/', '/auth/login', '/auth/register'];

export default function AuthProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, token, setUser, setToken, logout } = useAuthStore();

  useEffect(() => {
    // Load stored auth data on mount
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to restore auth state:', error);
        logout();
      }
    }

    // Check if current route requires auth
    if (!publicRoutes.includes(pathname) && !storedToken) {
      router.push('/auth/login');
    }
  }, [pathname, setToken, setUser, logout, router]);

  // Handle when localStorage is manually cleared
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'token' && e.newValue === null) {
        logout();
        router.push('/auth/login');
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [logout, router]);

  return <>{children}</>;
}
