import React, { createContext, useContext, useState } from 'react';
import { translations, Language } from '@/app/data/translations';

interface LangContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}


export const LangContext = createContext<LangContextType>({
  language: 'ru',
  setLanguage: () => { },
  t: (key: string) => key
});

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    const langSet = translations[language] as Record<string, string>;
    if (langSet && langSet[key]) {
      return langSet[key];
    }
    return key;
  };

  return (
    <LangContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLanguage = () => {
  return useContext(LangContext);
};
