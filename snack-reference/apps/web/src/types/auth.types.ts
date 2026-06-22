export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role?: string;
  company?: {
    id: number;
    name: string;
  };
}

export interface AuthContextValue {
  user: AuthUser | null;
  /** True while GET /users/me is in flight (session-enabled routes only). */
  isSessionLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
