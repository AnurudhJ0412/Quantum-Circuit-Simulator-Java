import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  provider: 'email' | 'github' | 'google';
  initials: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signup: (name: string, email: string, password: string, rememberMe?: boolean) => Promise<void>;
  loginWithOAuth: (provider: 'github' | 'google') => Promise<void>;
  logout: () => void;
  continueAsGuest: () => void;
}

const STORAGE_KEY = 'qsim_auth_user';

const AuthContext = createContext<AuthContextValue | null>(null);

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Q';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    // Sync across tabs if localStorage changes
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setUser(e.newValue ? (JSON.parse(e.newValue) as AuthUser) : null);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persistUser = (nextUser: AuthUser, rememberMe = true) => {
    setUser(nextUser);
    setIsGuest(false);
    try {
      if (rememberMe) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  };

  const login = useCallback(async (email: string, _password: string, rememberMe = true) => {
    // TODO: Connect to backend / Firebase / Auth0 signInWithEmailAndPassword API
    await new Promise((resolve) => setTimeout(resolve, 650));

    const nameFromEmail = email.split('@')[0].replace(/[._-]+/g, ' ');
    const displayName = nameFromEmail.replace(/\b\w/g, (c) => c.toUpperCase());
    const authUser: AuthUser = {
      id: `usr_${Date.now()}`,
      name: displayName || 'Quantum Explorer',
      email: email.trim(),
      provider: 'email',
      initials: computeInitials(displayName || email),
    };
    persistUser(authUser, rememberMe);
  }, []);

  const signup = useCallback(
    async (name: string, email: string, _password: string, rememberMe = true) => {
      // TODO: Connect to backend / Firebase / Auth0 createUserWithEmailAndPassword API
      await new Promise((resolve) => setTimeout(resolve, 750));

      const cleanName = name.trim();
      const authUser: AuthUser = {
        id: `usr_${Date.now()}`,
        name: cleanName,
        email: email.trim(),
        provider: 'email',
        initials: computeInitials(cleanName),
      };
      persistUser(authUser, rememberMe);
    },
    []
  );

  const loginWithOAuth = useCallback(async (provider: 'github' | 'google') => {
    // TODO: Connect to backend / Firebase / Auth0 OAuth popup or redirect flow
    await new Promise((resolve) => setTimeout(resolve, 550));

    const mockUser: AuthUser =
      provider === 'github'
        ? {
            id: `gh_${Date.now()}`,
            name: 'Anurudh Dev',
            email: 'anurudh@github.dev',
            provider: 'github',
            initials: 'AD',
          }
        : {
            id: `gg_${Date.now()}`,
            name: 'Quantum Researcher',
            email: 'researcher@gmail.com',
            provider: 'google',
            initials: 'QR',
          };
    persistUser(mockUser, true);
  }, []);

  const logout = useCallback(() => {
    // TODO: Connect to backend / Firebase / Auth0 signOut()
    setUser(null);
    setIsGuest(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const continueAsGuest = useCallback(() => {
    setIsGuest(true);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isGuest,
        login,
        signup,
        loginWithOAuth,
        logout,
        continueAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
