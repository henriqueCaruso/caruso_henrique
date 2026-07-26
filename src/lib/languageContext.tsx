import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, BilingualText, BilingualList } from '../types/profile';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (val: BilingualText | string | undefined | null) => string;
  tList: (val: BilingualList | string[] | undefined | null) => string[];
}

const STORAGE_KEY = 'career_evidence_lang';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pt' : 'en');
  };

  const t = (val: BilingualText | string | undefined | null): string => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    if (val[language]) return val[language];
    return val.en || val.pt || '';
  };

  const tList = (val: BilingualList | string[] | undefined | null): string[] => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    if (val[language] && Array.isArray(val[language])) return val[language];
    return val.en || val.pt || [];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tList }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
