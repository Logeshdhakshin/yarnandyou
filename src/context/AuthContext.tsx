'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const AuthContext = createContext<{
  auth: AuthState;
  login: (email: string, password: string) => boolean;
  logout: () => void;
} | null>(null);

// Mock user for demo
const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'John Doe'
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>({ user: null, isAuthenticated: false });

  const login = (email: string, password: string): boolean => {
    // Simple mock: accept any email/password for demo
    if (email && password) {
      setAuth({ user: mockUser, isAuthenticated: true });
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuth({ user: null, isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};