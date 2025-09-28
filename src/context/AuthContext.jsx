import React, { createContext, useContext, useState } from 'react';
import { createUser, createAdmin, UserRoles } from '../types';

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

  const login = async (credentials) => {
    // Simulate login API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (credentials.role === UserRoles.CITIZEN) {
      const mockUser = createUser({
        id: '1',
        name: 'Rahul Sharma',
        email: credentials.email,
        phone: '+91 9876543210',
        role: UserRoles.CITIZEN,
        points: 150,
        badges: ['Bronze Reporter', 'Community Helper'],
        level: 'Silver Reporter',
        rank: 1,
        totalReports: 15,
        resolvedReports: 12,
        createdAt: new Date().toISOString(),
      });
      setUser(mockUser);
    } else {
      const mockAdmin = createAdmin({
        id: '1',
        name: 'Admin Singh',
        email: credentials.email,
        role: credentials.role,
        area: 'Central Delhi',
        department: 'Public Works',
        state: 'Delhi', // Admin's state
        city: 'Delhi', // Admin's city
        permissions: ['view_reports', 'assign_staff', 'manage_budget'],
      });
      setUser(mockAdmin);
    }
  };

  const signup = async (userData) => {
    // Simulate signup API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = createUser({
      id: Math.random().toString(36).substr(2, 9),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      role: UserRoles.CITIZEN,
      points: 0,
      badges: [],
      level: 'New Reporter',
      createdAt: new Date().toISOString(),
    });
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
