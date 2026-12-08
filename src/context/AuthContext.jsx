import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('neuroarch_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email, password) => {
    // MOCK LOGIN: any email + password works for now
    const mockUser = {
      name: email.split('@')[0],
      email,
      token: 'mock-jwt-token-12345',
    };
    localStorage.setItem('neuroarch_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  };

  const logout = () => {
    localStorage.removeItem('neuroarch_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);