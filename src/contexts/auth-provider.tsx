'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface AuthState {
  isAuthenticated: boolean;
  user: { name: string } | null;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (username: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
  });
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setAuth({
          isAuthenticated: true,
          user: JSON.parse(storedUser),
          isLoading: false,
        });
      } else {
        setAuth((prev) => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error('Failed to access localStorage:', error);
      setAuth((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = useCallback((username: string) => {
    const userData = { name: username };
    localStorage.setItem('user', JSON.stringify(userData));
    setAuth({ isAuthenticated: true, user: userData, isLoading: false });
    router.push('/dashboard');
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    setAuth({ isAuthenticated: false, user: null, isLoading: false });
    router.push('/login');
  }, [router]);

  const value = { ...auth, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
