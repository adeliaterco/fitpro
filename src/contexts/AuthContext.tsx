import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  email: string | null;
  login: (email: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const storedEmail = localStorage.getItem('fitTotalProEmail');
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  const login = (userEmail: string) => {
    localStorage.setItem('fitTotalProEmail', userEmail);
    setEmail(userEmail);
  };

  const logout = () => {
    localStorage.removeItem('fitTotalProEmail');
    setEmail(null);
  };

  return (
    <AuthContext.Provider value={{ email, login, logout, isAuthenticated: !!email }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
