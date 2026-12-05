import type { Language, PostCategory, TeamId } from './types';

interface PostText {
  title: string;
  /** Resumo completo: lista de publicações e abertura do artigo. */
  summary: string;
  /** Uma linha, para a página inicial. */
  teaser: string;
  /** Um item por parágrafo. */
  body: string[];
}

export interface Post {
  slug: string;
  category: PostCategory;
  /** Data no formato AAAA-MM-DD. */
  date: string;
  author: TeamId;
  tags: string[];
  text: Record<Language, PostText>;
}

/**
 * Publicações do escritório. Para publicar uma nova, adicione um item aqui
 * (a lista é ordenada pela data automaticamente).
 */
const POSTS: Post[] = [
  {
    slug: 'selva-projeto-desenvolvimento-amazonas',
    category: 'artigos',
    date: '2020-06-04',
    author: 'rafael',
    tags: ['SELVA', 'Amazônia', 'Desenvolvimento sustentável', 'Economia verde', 'Inovação'],
    text: {
      pt: {
        title: 'Um disruptivo modelo de desenvolvimento para o Amazonas: o Projeto SELVA',
        summary:
          'A economia verde como caminho estratégico para o desenvolvimento sustentável do Amazonas, destacando a necessidade de alinhar inovação, bioeconomia e tecnologia para gerar valor global, preservar o capital natural e fortalecer o protagonismo regional e nacional na Amazônia.',
        teaser: 'A economia verde como caminho para o desenvolvimento sustentável do Amazonas.',
        body: [
          'No Amazonas temos potencial para desenvolver, via economia verde, um mercado de escalabilidade global. Explico: ao passo que o Estado brasileiro fornece subsídios para o Polo Industrial de Manaus, esquece, no entanto, de adaptar sua política às oportunidades no ecossistema global de inovação. Resumindo, o Governo Central, através de subsídio, faz um dever de casa - muito raso, aliás, em face do seu dever constitucional de equilíbrio entre as regiões brasileiras, que continuam desequilibradas, ao não planejar o incremento no modelo pela via da nova matriz de oportunidade desenvolvimentista – e talvez única viável - que é a economia verde. Essa negligência no protagonismo resultará em que, muito em breve, o Brasil talvez já não seja capaz de resguardar sua soberania sobre a imensa hileia para a exploração racional do seu capital natural.',
          'A verdadeira intenção na concessão de subsídios fiscais concedidos à região, cujo status geopolítico para o país é da maior relevância (vide os Aquíferos da Grande Amazônia), não foi, certamente, criar castas de poder político, econômico e social, mas desenvolver, pela conservação e valorização, o que já era tido como objeto de valor comercial desde há muito, como se provou na experiência pretérita da exploração das seringueiras (Hevea Brasiliensis), que catapultou a região ao desenvolvimento, mas justo por falta de planejamento e visão de longo prazo, acabou em perda do capital natural.',
          'Ao alinharmos estratégias de produção do modelo de desenvolvimento atualmente consagrado pela política de incentivos fiscais aos instrumentos adaptados à nova economia verde, criaremos o mindset 4.0 nos atores locais e regionais, adaptando-os à exploração inteligente da gama de produtos oriundas da Bioeconomia.',
          'Para que o protagonismo nacional aconteça na bioeconomia, em nível global, soluções locais e regionais alimentando o empreendedorismo criativo na Amazônia 4.0 são vitais. O professor Carlos Nobre nos apresenta alguns vetores através da idealização de bases (hubs) de inovações-verdes estratégicas, criando-se, como no caso da startup que designei por “SELVA” - Sistema Eco Legal de Valores Amazônicos, um banco de ativos informacionais exportáveis através das soluções tecnológicas de comercialização em redes globais da bioeconomia.',
          'Sintetizando o futuro do AMAZONIC BLOCKCHAIN ECOSYSTEM: tecnologia que permitirá que o sistema crie cadeias e valores digitais, novos atores e mercados regionais, e inovações-verdes comerciais, na região considerada “greencore” do planeta.',
          'O meio ambiente produzirá de maneira sustentável quando fornecer e receber – justa e equitativamente – na exploração digital da biodiversidade, na valorização da Propriedade Intelectual e do Conhecimento Tradicional – novos mecanismos de apoio ao desenvolvimento humano aos povos da Amazônia, que fora da unidade das riquezas materiais, nos mostra toda a humanidade das riquezas naturais.',
        ],
      },
      en: {
        title: 'A disruptive development model for the Amazon: the SELVA Project',
        summary:
          'The green economy as a strategic path for the sustainable development of the Amazon, highlighting the need to align innovation, bioeconomy and technology to generate global value, preserve natural capital and strengthen regional and national leadership in the Amazon.',
        teaser: 'The green economy as a path to the sustainable development of the Amazon.',
        body: [
          'In the Amazon, we have the potential to develop a globally scalable market through the green economy. Let me explain: while the Brazilian state provides subsidies to the Manaus Industrial Hub, it forgets, however, to adapt its policy to the opportunities in the global innovation ecosystem. In short, the Central Government, through subsidies, does its homework – a very superficial one, in fact, considering its constitutional duty to balance the Brazilian regions, which remain unbalanced – by not planning for an increase in the model through the new matrix of developmental opportunity – and perhaps the only viable one – that is the green economy. This negligence in taking the lead will result in Brazil, very soon, perhaps no longer being able to safeguard its sovereignty over the immense Amazon rainforest for the rational exploitation of its natural capital.',
          'The true intention behind granting tax subsidies to the region, whose geopolitical status is of paramount importance to the country (see the Amazon Aquifers), was certainly not to create castes of political, economic and social power, but to develop, through conservation and valorization, what has long been considered a commercially valuable asset, as demonstrated by the past experience of rubber tree (Hevea brasiliensis) exploitation, which catapulted the region to development, but, precisely due to a lack of planning and long-term vision, ended in the loss of natural capital.',
          'By aligning production strategies of the development model currently enshrined in tax incentive policies with instruments adapted to the new green economy, we will create a 4.0 mindset in local and regional actors, adapting them to the intelligent exploitation of the range of products derived from the bioeconomy.',
          'For national leadership to occur in the bioeconomy at a global level, local and regional solutions fueling creative entrepreneurship in Amazon 4.0 are vital. Professor Carlos Nobre presents us with some vectors through the idealization of strategic green innovation hubs, creating, as in the case of the startup I named “SELVA” – Eco-Legal System of Amazonian Values, a bank of exportable informational assets through technological solutions for commercialization in global bioeconomy networks.',
          'Synthesizing the future of the AMAZONIC BLOCKCHAIN ECOSYSTEM: technology that will allow the system to create digital value chains, new regional actors and markets, and commercial green innovations, in the region considered the “greencore” of the planet.',
          'The environment will produce sustainably when it provides and receives – fairly and equitably – in the digital exploitation of biodiversity, in the valorization of Intellectual Property and Traditional Knowledge – new mechanisms to support human development for the peoples of the Amazon, which, beyond the unity of material wealth, shows us the full humanity of natural resources.',
        ],
      },
    },
  },
  {
    slug: 'pcb-amazonia',
    category: 'artigos',
    date: '2019-04-10',
    author: 'rafael',
    tags: ['CPB', 'Amazonas', 'Bioeconomia', 'Inovação', 'Sustentabilidade'],
    text: {
      pt: {
        title: 'Cadeia Produtiva da Bioeconomia (CPB): integrando a Amazônia para não entregar a Amazônia',
        summary:
          'O potencial da bioeconomia amazônica como vetor de desenvolvimento sustentável, destacando a integração entre biodiversidade, conhecimento, inovação tecnológica e capital humano. Defende a construção de um ecossistema de bioinovação capaz de inserir a Amazônia nas cadeias globais de valor de forma ética, legal e não predatória, valorizando a floresta em pé e promovendo desenvolvimento regional alinhado ao mindset 4.0.',
        teaser: 'Biodiversidade, conhecimento e tecnologia como base de um ecossistema de bioinovação.',
        body: [
          'O que não podemos ter na sociedade da informação? O conhecimento. A região que possui a maior biodiversidade do planeta também possui muito conhecimento – pouco ou muito explorado. Sabe-se que, a partir de inovações tecnológicas, notadamente a biotecnologia, surgiram novos negócios no contexto global, especialmente nas indústrias farmacêutica, cosmética e de fertilizantes para o agronegócio.',
          'Segundo dados da Organização para a Cooperação e Desenvolvimento Econômico (OCDE), a bioeconomia movimenta aproximadamente 8 trilhões de reais no mercado global, gerando cerca de 22 milhões de empregos. Portanto, como harmonizar a Cadeia Produtiva da Bioeconomia (CPB) da região amazônica – área estratégica sob a perspectiva geopolítica brasileira – aos fluxos bioeconômicos globais?',
          'O fortalecimento dos mecanismos que podem dinamizar essa CPB na Amazônia, como a integração digital e o desenvolvimento de capacidades técnicas (elevação dos níveis de infraestrutura e do índice de qualidade do capital humano), tende a funcionar apenas quando integrado a outros fatores que revelariam na Amazônia o ecossistema ideal para um Sistema Regional de Bioinovação.',
          'Novos processos bioeconômicos envolvendo o mapeamento e a bioprospecção do patrimônio genético da biodiversidade – por meio de inovações como a tecnologia Blockchain e os contratos inteligentes – tornam viável e praticável a atuação de bioempreendimentos dentro do arcabouço legal e em conformidade com as convenções globais sobre a exploração econômica da biodiversidade (como o Protocolo de Nagoya).',
          'Do ponto de vista político, econômico e jurídico, esse modelo permitiria que a Amazônia brasileira se integrasse às cadeias bioprodutivas globais – mas desta vez de forma racional, não expropriatória e não predatória. Da floresta em pé, o capital natural – como afirma Bertha Becker – tem mais valor. O desenvolvimento sustentável que buscamos para a região se baseia nessa sinergia de processos que envolvem, desde o desenvolvimento humano até o desenvolvimento regional.',
          'É hora de falarmos sobre mentalidade 4.0 e modelos de negócios disruptivos para o meio ambiente amazônico.',
        ],
      },
      en: {
        title: 'Bioeconomy Productive Chain (CPB): integrating the Amazon so as not to give the Amazon away',
        summary:
          'The potential of the Amazonian bioeconomy as a driver of sustainable development, highlighting the integration of biodiversity, knowledge, technological innovation and human capital. It advocates building a bio-innovation ecosystem able to bring the Amazon into global value chains in an ethical, legal and non-predatory way, valuing the standing forest and promoting regional development aligned with the 4.0 mindset.',
        teaser: 'Biodiversity, knowledge and technology as the basis of a bio-innovation ecosystem.',
        body: [
          'What can we not lack in the information society? Knowledge. The region with the greatest biodiversity on the planet also holds a great deal of knowledge – little or much explored. It is known that technological innovations, notably biotechnology, gave rise to new businesses in the global context, especially in the pharmaceutical, cosmetics and agribusiness fertilizer industries.',
          'According to data from the Organisation for Economic Co-operation and Development (OECD), the bioeconomy moves approximately 8 trillion reais in the global market, generating about 22 million jobs. So how can the Bioeconomy Productive Chain (CPB) of the Amazon region – a strategic area from the Brazilian geopolitical point of view – be harmonized with global bioeconomic flows?',
          'Strengthening the mechanisms that can energize this chain in the Amazon, such as digital integration and technical capacity building (raising infrastructure levels and the quality index of human capital), tends to work only when integrated with other factors that would reveal in the Amazon the ideal ecosystem for a Regional Bio-innovation System.',
          'New bioeconomic processes involving the mapping and bioprospecting of the genetic heritage of biodiversity – through innovations such as Blockchain technology and smart contracts – make it feasible for bio-businesses to operate within the legal framework and in compliance with global conventions on the economic exploitation of biodiversity (such as the Nagoya Protocol).',
          'From a political, economic and legal point of view, this model would allow the Brazilian Amazon to integrate into global bioproductive chains – but this time in a rational, non-expropriatory and non-predatory way. From the standing forest, natural capital – as Bertha Becker states – has more value. The sustainable development we seek for the region is based on this synergy of processes, from human development to regional development.',
          'It is time to talk about the 4.0 mindset and disruptive business models for the Amazonian environment.',
        ],
      },
    },
  },
];

/** Publicações da mais nova para a mais antiga. */
export const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string | undefined) => posts.find((post) => post.slug === slug);
