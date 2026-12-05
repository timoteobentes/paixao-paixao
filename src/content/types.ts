/**
 * Formato dos textos do site. Os arquivos pt.ts e en.ts seguem este molde,
 * então o TypeScript avisa se faltar alguma tradução.
 */

export type Language = 'pt' | 'en';

export type AreaSlug =
  | 'contratos-digitais'
  | 'propriedade-intelectual'
  | 'marketing-digital'
  | 'compliance-digital'
  | 'gestao-de-crise';

export type FaqKey = 'direito-digital' | 'lgpd' | 'contratos' | 'marca' | 'vazamento';

export type PostCategory = 'artigos' | 'noticias' | 'eventos' | 'midia';

export type TeamId = 'rafael' | 'dionysio' | 'ricardo' | 'waleska';

export interface Area {
  slug: AreaSlug;
  /** Nome curto: abas, rodapé e "você está em". */
  short: string;
  /** Nome completo: títulos. */
  name: string;
  /** Texto da aba na página inicial. */
  intro: string;
  /** Uma linha, para os cartões de "Outras soluções". */
  summary: string;
  /** Texto do topo da página da solução. */
  description: string;
  services: string[];
  faq: FaqKey[];
  /** Texto do link "ver a página" na página inicial. */
  cta: string;
}

export interface Situation {
  tab: string;
  title: string;
  steps: string[];
  note?: string;
  area?: AreaSlug;
}

export interface TeamText {
  role: string;
  highlight: string;
  details: { label: string; text: string }[];
}

export interface Question {
  question: string;
  answer: string;
}

export interface PrivacySection {
  title: string;
  paragraphs: string[];
  list?: string[];
}

export interface SiteContent {
  meta: { title: string; description: string };
  nav: {
    areas: string;
    team: string;
    publications: string;
    faq: string;
    contact: string;
    schedule: string;
    menu: string;
    close: string;
    home: string;
    skip: string;
    main: string;
    language: string;
  };
  hero: { title: string; text: string };
  office: { title: string; subtitle: string; lead: string; paragraphs: string[] };
  areas: { title: string; subtitle: string; whatWeDo: string; items: Area[] };
  situations: {
    title: string;
    subtitle: string;
    howWeAct: string;
    related: string;
    cta: string;
    items: Situation[];
  };
  team: { title: string; subtitle: string; members: Record<TeamId, TeamText> };
  publications: {
    title: string;
    subtitle: string;
    quote: string;
    quoteSource: string;
    seeAll: string;
    read: string;
    categories: Record<'todas' | PostCategory, string>;
    /** Nome da categoria no singular, usado em "Artigo, 4 de junho de 2020". */
    categorySingular: Record<PostCategory, string>;
    filterLabel: string;
    emptyTitle: (category: string) => string;
    emptyText: string;
    showAll: string;
  };
  faq: { title: string; subtitle: string; notFound: string; items: Record<FaqKey, Question>; home: FaqKey[] };
  cta: { title: string; text: string };
  solution: {
    breadcrumb: string;
    faqTitle: string;
    asideTitle: string;
    asideText: string;
    others: string;
  };
  publicationsPage: { text: string };
  article: {
    by: string;
    author: string;
    readProfile: string;
    topics: string;
    readAlso: string;
    progress: string;
  };
  contact: {
    text: string;
    form: {
      name: string;
      email: string;
      phone: string;
      optional: string;
      subject: string;
      subjectPlaceholder: string;
      otherSubject: string;
      message: string;
      consent: string;
      send: string;
      sending: string;
      errors: { name: string; email: string; subject: string; message: string; consent: string };
      sentTitle: string;
      sentText: (name: string, email: string) => string;
      again: string;
      failure: string;
    };
    info: { label: string; email: string; phone: string; address: string; hours: string };
    addressLines: string[];
    hoursText: string;
    maps: string;
    mapsNote: string;
  };
  footer: { tagline: string; navigation: string; areas: string; social: string; rights: string; privacy: string; credit: string };
  privacy: { title: string; updated: string; sections: PrivacySection[] };
  notFound: { title: string; text: string; back: string };
}
