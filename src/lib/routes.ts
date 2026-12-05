import type { AreaSlug } from '@/content/types';

/** Todos os endereços do site num lugar só, para não espalhar strings pelo código. */
export const ROUTES = {
  home: '/',
  publications: '/publicacoes',
  contact: '/contato',
  privacy: '/privacidade',
  solution: (slug: AreaSlug | string) => `/solucoes/${slug}`,
  post: (slug: string) => `/publicacoes/${slug}`,
  /** Contato com o assunto já escolhido no formulário. */
  contactAbout: (slug: AreaSlug) => `/contato?assunto=${slug}`,
};

/** Seções da página inicial (o id de cada <section>). */
export const SECTIONS = {
  office: 'escritorio',
  areas: 'areas',
  team: 'equipe',
  faq: 'duvidas',
} as const;

/**
 * Informação que vai "escondida" no histórico do navegador ao clicar num
 * link de seção: a URL fica limpa (sem "#") e o site sabe para onde rolar.
 */
export interface SectionState {
  section?: string;
}
