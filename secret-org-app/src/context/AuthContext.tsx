import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'agent' | 'recruiter';

interface AuthContextType {
  user: { username: string; role: UserRole } | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ username: string; role: UserRole } | null>(null);

  const login = async (username: string, password: string) => {
    // Allow any username/password for demo purposes
    let role: UserRole = 'agent';
    if (username.toLowerCase() === 'admin') role = 'admin';
    else if (username.toLowerCase() === 'recruiter') role = 'recruiter';
    setUser({ username, role });
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
