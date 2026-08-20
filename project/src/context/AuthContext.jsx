import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const persist = (newToken, newUser) => {
    if (newToken) localStorage.setItem('token', newToken);
    else localStorage.removeItem('token');
    if (newUser) localStorage.setItem('user', JSON.stringify(newUser));
    else localStorage.removeItem('user');
    setToken(newToken || null);
    setUser(newUser || null);
  };

  const verifyToken = useCallback(async () => {
    const stored = localStorage.getItem('token');
    if (!stored) {
      setLoading(false);
      return;
    }
    try {
      const res = await authService.getMe();
      persist(stored, res.data.data.user);
    } catch {
      persist(null, null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    verifyToken();
  }, [verifyToken]);

  const login = async (email, password) => {
    const res = await authService.login({ email, password });
    persist(res.data.data.token, res.data.data.user);
    return res.data.data.user;
  };

  const register = async (name, email, password) => {
    const res = await authService.register({ name, email, password });
    persist(res.data.data.token, res.data.data.user);
    return res.data.data.user;
  };

  const logout = () => {
    persist(null, null);
  };

  const value = { user, token, loading, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
