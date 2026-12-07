import { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../services/apiClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('rehoboth_admin_token');
    if (!token) {
      setLoading(false);
      return;
    }
    apiClient
      .get('/auth/me')
      .then((res) => setAdminUser(res.data.user))
      .catch(() => localStorage.removeItem('rehoboth_admin_token'))
      .finally(() => setLoading(false));
  }, []);

  const login = (token, user) => {
    localStorage.setItem('rehoboth_admin_token', token);
    setAdminUser(user);
  };

  const logout = () => {
    localStorage.removeItem('rehoboth_admin_token');
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);