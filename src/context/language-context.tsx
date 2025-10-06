'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import en from '@/locales/en.json';
import ar from '@/locales/ar.json';
import { getCookie, setCookie } from 'cookies-next';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: any;
}

const translationsData: { [key in Language]: any } = { en, ar };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en'); // Default to 'en' initially

  useEffect(() => {
    // This effect runs only once on the client side after mount
    const getInitialLanguage = (): Language => {
      const cookieLang = getCookie('user-language');
      if (typeof cookieLang === 'string' && (cookieLang === 'en' || cookieLang === 'ar')) {
          return cookieLang;
      }
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'ar') return 'ar';
      
      return 'en';
    };

    const initialLang = getInitialLanguage();
    setLanguageState(initialLang);
    document.documentElement.lang = initialLang;
    document.documentElement.dir = initialLang === 'ar' ? 'rtl' : 'ltr';
  }, []); // Empty dependency array ensures this runs only once

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setCookie('user-language', lang, {
        path: '/',
        maxAge: 365 * 24 * 60 * 60, // 1 year
    });
    if (typeof window !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  };

  const value = {
    language,
    setLanguage,
    translations: translationsData[language],
  };

  return (
    <LanguageContext.Provider value={value}>
       {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
