import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

import { addUser as addUserToStore, getAuthUser } from '../../dashboard/users/store/usersStore';
import type { User, UserRole } from '../types';

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('altenter-auth');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as User;
        setUser(parsed);
      } catch {
        localStorage.removeItem('altenter-auth');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 400));
    const authUser = getAuthUser(email, password);
    if (!authUser) {
      return { success: false, error: 'Invalid email or password' };
    }
    const userForAuth: User = {
      id: authUser.id,
      email: authUser.email,
      name: authUser.name,
      role: authUser.role,
      customerId: authUser.customerId,
    };
    setUser(userForAuth);
    localStorage.setItem('altenter-auth', JSON.stringify(userForAuth));
    return { success: true };
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string, role: UserRole) => {
    await new Promise((r) => setTimeout(r, 500));
    const result = addUserToStore({ name, email, password, role });
    if (!result.success) return result;
    const userForAuth: User = {
      id: result.user.id,
      email: result.user.email,
      name: result.user.name,
      role: result.user.role,
      customerId: result.user.customerId,
    };
    setUser(userForAuth);
    localStorage.setItem('altenter-auth', JSON.stringify(userForAuth));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('altenter-auth');
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
