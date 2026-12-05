import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from '@/content/en';
import { pt } from '@/content/pt';
import type { Language } from '@/content/types';
import { LanguageContext } from './languageContext';

const CONTENT = { pt, en };
const STORAGE_KEY = 'language';

function readSavedLanguage(): Language {
  return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';
}

/** Guarda o idioma escolhido (PT ou EN) e entrega os textos para o site todo. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readSavedLanguage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t: CONTENT[language] }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
