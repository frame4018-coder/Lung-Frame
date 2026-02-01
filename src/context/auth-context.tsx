'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  signup: (name: string, email: string, pass: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (e) {
        console.error("Failed to parse user from localStorage", e);
        localStorage.removeItem('user');
    }
  }, []);

  const login = (email: string, pass: string): boolean => {
    try {
        const storedUserCredentials = localStorage.getItem('userCredentials');
        if (storedUserCredentials) {
            const credentials = JSON.parse(storedUserCredentials);
            if (credentials.email === email && credentials.password === pass) {
                const loggedInUser = { name: credentials.name, email: credentials.email };
                localStorage.setItem('user', JSON.stringify(loggedInUser));
                setUser(loggedInUser);
                return true;
            }
        }
    } catch (e) {
        console.error("Failed to process login", e);
    }
    return false;
  };

  const signup = (name: string, email: string, pass: string): boolean => {
    // In a real app, you'd check if the user exists. Here we just overwrite.
    try {
        const credentials = { name, email, password: pass };
        localStorage.setItem('userCredentials', JSON.stringify(credentials));
        const loggedInUser = { name, email };
        localStorage.setItem('user', JSON.stringify(loggedInUser));
        setUser(loggedInUser);
        return true;
    } catch(e) {
        console.error("Failed to process signup", e);
        return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userCredentials'); // For mock auth
    setUser(null);
    window.location.href = '/'; // Redirect to home for a better UX
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
