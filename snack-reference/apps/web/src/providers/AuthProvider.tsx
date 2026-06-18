'use client';

import { createContext, useContext, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { setSessionExpiredHandler } from '@/lib/api/fetchClient.api';
import { getUserApi } from '@/lib/api/user.api';
import { loginApi, logoutApi } from '@/lib/api/auth.api';
import { shouldFetchAuthSession } from '@/lib/auth/authPaths';
import type { AuthContextValue, AuthUser } from '@/types/auth.types';

const AUTH_ME_QUERY_KEY = ['auth', 'me'] as const;

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function fetchSessionUser(): Promise<AuthUser | null> {
  try {
    return await getUserApi();
  } catch {
    return null;
  }
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const sessionEnabled = shouldFetchAuthSession(pathname);

  const { data: user = null, isPending: isSessionLoading } = useQuery({
    queryKey: AUTH_ME_QUERY_KEY,
    queryFn: fetchSessionUser,
    enabled: sessionEnabled,
    retry: false,
    staleTime: 60_000,
  });

  useEffect(() => {
    setSessionExpiredHandler(() => {
      queryClient.setQueryData(AUTH_ME_QUERY_KEY, null);
      void logoutApi();
      router.replace('/login');
    });
    return () => { setSessionExpiredHandler(null); };
  }, [queryClient, router]);

  const login = async (email: string, password: string) => {
    const userData = await loginApi(email, password);
    queryClient.setQueryData(AUTH_ME_QUERY_KEY, userData);
  };

  const logout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error('logout request failed (continuing anyway):', error);
    } finally {
      queryClient.setQueryData(AUTH_ME_QUERY_KEY, null);
      router.replace('/login');
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isSessionLoading: sessionEnabled && isSessionLoading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
