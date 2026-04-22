/**
 * AuthContext – provides authentication state and helpers throughout the app.
 * Uses localStorage to persist the logged-in user (simulates JWT storage).
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { users } from '../data/dummyData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // check localStorage on mount

  // Rehydrate user from localStorage on first load
  useEffect(() => {
    const stored = localStorage.getItem('lms_user');
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('lms_user');
      }
    }
    setLoading(false);
  }, []);

  /**
   * login – finds user in dummy data and persists to localStorage.
   * Returns { success, error } so callers can handle the result.
   */
  const login = (email, password) => {
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      // Omit password from stored object
      const { password: _pw, ...safeUser } = found;
      setCurrentUser(safeUser);
      localStorage.setItem('lms_user', JSON.stringify(safeUser));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  /** register – adds a new student to the in-memory users array. */
  const register = (name, email, password) => {
    const exists = users.find((u) => u.email === email);
    if (exists) {
      return { success: false, error: 'Email already registered.' };
    }
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password,
      role: 'student',
      avatar: name.split(' ').map((n) => n[0]).join('').toUpperCase(),
      enrolledCourses: [],
      joinedAt: new Date().toISOString().split('T')[0],
    };
    users.push(newUser);
    const { password: _pw, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    localStorage.setItem('lms_user', JSON.stringify(safeUser));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('lms_user');
  };

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Custom hook for consuming auth context */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
