import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Biotipo = 'ectomorfo' | 'mesomorfo' | 'endomorfo' | null;

interface BiotipoContextType {
  biotipo: Biotipo;
  setBiotipo: (biotipo: Biotipo) => void;
  clearBiotipo: () => void;
}

const BiotipoContext = createContext<BiotipoContextType | undefined>(undefined);

export const BiotipoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [biotipo, setBiotipoState] = useState<Biotipo>(null);

  useEffect(() => {
    const stored = localStorage.getItem('fitTotalProBiotipo');
    if (stored) {
      setBiotipoState(stored as Biotipo);
    }
  }, []);

  const setBiotipo = (newBiotipo: Biotipo) => {
    if (newBiotipo) {
      localStorage.setItem('fitTotalProBiotipo', newBiotipo);
    }
    setBiotipoState(newBiotipo);
  };

  const clearBiotipo = () => {
    localStorage.removeItem('fitTotalProBiotipo');
    setBiotipoState(null);
  };

  return (
    <BiotipoContext.Provider value={{ biotipo, setBiotipo, clearBiotipo }}>
      {children}
    </BiotipoContext.Provider>
  );
};

export const useBiotipo = () => {
  const context = useContext(BiotipoContext);
  if (context === undefined) {
    throw new Error('useBiotipo must be used within a BiotipoProvider');
  }
  return context;
};
