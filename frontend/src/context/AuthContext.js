import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Считываем токен из localStorage сразу при создании state
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('jwt_token');
    } catch (e) {
      console.error('Failed to read token from localStorage', e);
      return null;
    }
  });

  const isAuthenticated = Boolean(token);

  const login = (newToken) => {
    setToken(newToken);
    try {
      localStorage.setItem('jwt_token', newToken);
    } catch (e) {
      console.error('Failed to save token to localStorage', e);
    }
  };

  const logout = () => {
    setToken(null);
    try {
      localStorage.removeItem('jwt_token');
    } catch (e) {
      console.error('Failed to remove token from localStorage', e);
    }
  };

  const value = {
    token,
    isAuthenticated,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
