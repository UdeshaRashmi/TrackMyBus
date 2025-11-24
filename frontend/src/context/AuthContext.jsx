import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContextAPI';

console.log('AuthContext.jsx loaded');

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log('AuthProvider initialized', { user, loading });

  useEffect(() => {
    console.log('AuthProvider useEffect running');
    try {
      const savedUser = localStorage.getItem('user');
      console.log('Saved user from localStorage:', savedUser);
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        console.log('Parsed user:', parsedUser);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error('Error parsing user data from localStorage:', error);
      // Clear invalid data
      localStorage.removeItem('user');
    } finally {
      console.log('AuthProvider loading complete');
      setLoading(false);
    }
  }, []);

  const login = (userData) => {
    console.log('Login function called with:', userData);
    try {
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user data to localStorage:', error);
    }
  };

  const logout = () => {
    console.log('Logout function called');
    setUser(null);
    try {
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Error removing user data from localStorage:', error);
    }
  };

  const updateUser = (updatedUserData) => {
    console.log('UpdateUser function called with:', updatedUserData);
    try {
      const updatedUser = { ...user, ...updatedUserData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Error updating user data:', error);
    }
  };

  console.log('AuthProvider rendering with:', { user, loading });
  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};