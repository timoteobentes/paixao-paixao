import type { Language } from '@/content/types';

const LOCALE: Record<Language, string> = { pt: 'pt-BR', en: 'en-US' };

/** "2020-06-04" vira uma data local (sem o fuso deslocar o dia). */
function parseDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/** "4 de junho de 2020" / "June 4, 2020" */
export function formatDate(isoDate: string, language: Language) {
  return parseDate(isoDate).toLocaleDateString(LOCALE[language], { day: 'numeric', month: 'long', year: 'numeric' });
}

/** "Junho de 2020" / "June 2020" */
export function formatMonth(isoDate: string, language: Language) {
  const text = parseDate(isoDate).toLocaleDateString(LOCALE[language], { month: 'long', year: 'numeric' });
  return text.charAt(0).toUpperCase() + text.slice(1);
}
