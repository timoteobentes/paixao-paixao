import { useEffect } from 'react';
import { useLanguage } from '@/i18n/languageContext';

/** Atualiza o título da aba: "Contato · Paixão & Paixão Advogados Associados". */
export function usePageTitle(pageTitle?: string) {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${t.meta.title}` : t.meta.title;
  }, [pageTitle, t]);
}
