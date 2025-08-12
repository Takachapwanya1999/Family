import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Recruit {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatarUrl?: string;
}

interface RecruitContextType {
  recruits: Recruit[];
  addRecruit: (recruit: Omit<Recruit, 'id'>) => void;
}

const RecruitContext = createContext<RecruitContextType | undefined>(undefined);

export const RecruitProvider = ({ children }: { children: ReactNode }) => {
  const [recruits, setRecruits] = useState<Recruit[]>([]);

  const addRecruit = (recruit: Omit<Recruit, 'id'>) => {
    setRecruits(prev => [
      ...prev,
      { ...recruit, id: Date.now().toString() }
    ]);
  };

  return (
    <RecruitContext.Provider value={{ recruits, addRecruit }}>
      {children}
    </RecruitContext.Provider>
  );
};

export const useRecruits = () => {
  const context = useContext(RecruitContext);
  if (!context) throw new Error('useRecruits must be used within RecruitProvider');
  return context;
}
