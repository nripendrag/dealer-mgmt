import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user data for demo
  const mockUser = {
    id: 1,
    username: 'admin',
    email: 'admin@dealerms.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    department: 'Management',
    dealerCode: '100A310',
    isActive: true,
    permissions: {
      vehicles: ['read', 'write', 'delete'],
      sales: ['read', 'write'],
      finance: ['read', 'write'],
      analytics: ['read'],
      users: ['read', 'write', 'delete']
    }
  };

  useEffect(() => {
    // Simulate checking for existing session
    const token = localStorage.getItem('authToken');
    if (token) {
      setUser(mockUser);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    // Mock login - replace with actual API call
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('authToken', token);
      setUser(mockUser);
      return { success: true, user: mockUser };
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  const hasPermission = (resource, action) => {
    if (!user) return false;
    if (user.role === 'admin') return true;
    return user.permissions[resource]?.includes(action) || false;
  };

  const value = {
    user,
    loading,
    login,
    logout,
    updateUser,
    hasPermission,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
