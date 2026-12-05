import type { TeamId } from './types';

/** Dados do escritório que não mudam com o idioma. */
export const OFFICE = {
  name: 'Paixão & Paixão Advogados Associados',
  email: 'contato@paixao.adv.br',
  phone: '+55 (92) 98468-1214',
  phoneHref: 'tel:+5592984681214',
  /** Endereço curto, em maiúsculas no rodapé. */
  address: 'Rua 24 de Maio, 220, Edifício Rio Negro Center, sala 620, Centro, 69010-080',
  city: 'Manaus, Amazonas, Brasil',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+24+de+Maio,+220,+Centro,+Manaus+AM',
  amadevUrl: 'https://amadev.com.br',
};

/**
 * Redes sociais do escritório. A coluna "Redes" do rodapé só aparece
 * quando esta lista tem algum item.
 */
export const OFFICE_SOCIALS: { label: string; url: string }[] = [];

export interface TeamMember {
  id: TeamId;
  name: string;
  /** Registro na OAB. Vazio para quem não é advogado. */
  registration?: string;
  photo: string;
}

/** Equipe na ordem em que aparece no site. Cargos e biografias ficam em pt.ts/en.ts. */
export const TEAM: TeamMember[] = [
  { id: 'rafael', name: 'Dr. Rafael Veiga Paixão', registration: 'OAB/AM 11.322', photo: '/team/rafael.webp' },
  { id: 'dionysio', name: 'Dr. Antônio Dionysio Carvalho Paixão', registration: 'OAB/PA 4.410', photo: '/team/dionysio.webp' },
  { id: 'ricardo', name: 'Dr. Ricardo Carvalho Paixão', registration: 'OAB/AM 3.742', photo: '/team/ricardo.webp' },
  { id: 'waleska', name: 'Waleska Braga', photo: '/team/waleska.webp' },
];
