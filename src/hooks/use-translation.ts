'use client';

import { useLanguage } from '@/context/language-context';

function getNestedValue(obj: any, path: string) {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

export const useTranslation = () => {
  const { language, translations } = useLanguage();

  const t = (key: string): string => {
    const value = getNestedValue(translations, key);
    return value || key;
  };

  return { t, language };
};
