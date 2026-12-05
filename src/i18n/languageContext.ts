import { createContext, useContext } from 'react';
import type { Language, SiteContent } from '@/content/types';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Os textos do site no idioma escolhido. */
  t: SiteContent;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Dá acesso ao idioma atual e aos textos: const { t } = useLanguage(); */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage precisa estar dentro de <LanguageProvider>.');
  return context;
}
