import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, UserRole } from '../types';
import { INITIAL_USERS } from '../data/mockData';

interface AuthContextValue {
  currentUser: User | null;
  users: User[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string, phone?: string) => boolean;
  updateProfile: (id: string, data: Partial<User>) => void;
  updatePassword: (id: string, newPassword: string) => void;
  isRole: (...roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Lưu users trong state để persist thêm tài khoản mới khi đăng ký
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, [users]);

  const logout = useCallback(() => setCurrentUser(null), []);

  const register = useCallback((name: string, email: string, password: string, phone?: string): boolean => {
    if (users.some(u => u.email === email)) return false;
    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      password,
      role: 'student', // Mặc định đăng ký là học sinh
      phone,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  }, [users]);

  const updateProfile = useCallback((id: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
    // Cập nhật currentUser nếu đang sửa chính mình
    setCurrentUser(prev => prev?.id === id ? { ...prev, ...data } : prev);
  }, []);

  const updatePassword = useCallback((id: string, newPassword: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, password: newPassword } : u));
  }, []);

  // Helper kiểm tra role — dùng rest params để check nhiều role cùng lúc
  // Ví dụ: isRole('admin', 'teacher') => true nếu user là admin hoặc teacher
  const isRole = useCallback((...roles: UserRole[]) => {
    return !!currentUser && roles.includes(currentUser.role);
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, users, login, logout, register, updateProfile, updatePassword, isRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
