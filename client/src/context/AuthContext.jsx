import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { setAuthAccessors } from '../api/axiosInstance';
import * as authApi from '../api/authApi';
import * as userApi from '../api/userApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    setAuthAccessors(
      () => token,
      () => {
        logout();
        if (!window.location.pathname.startsWith('/login')) {
          window.location.href = '/login';
        }
      }
    );
  }, [token, logout]);

  const login = useCallback(async (email, password) => {
    const data = await authApi.login({ email, password });
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const data = await authApi.register({ name, email, password });
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!token) return null;
    const profile = await userApi.getProfile();
    setUser(profile);
    return profile;
  }, [token]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const profile = await userApi.getProfile();
        if (!cancelled) setUser(profile);
      } catch (err) {
        // Only logout on 401 (unauthorized). Other errors might be temporary network issues.
        if (!cancelled && err.response?.status === 401) {
          logout();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, logout]);

  const value = useMemo(
    () => ({
      token,
      user,
      login,
      register,
      logout,
      setUser,
      refreshProfile,
    }),
    [token, user, login, register, logout, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook colocated with provider
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
