import type { SiteContent } from './types';

/** Todos os textos do site em português. */
export const pt: SiteContent = {
  meta: {
    title: 'Paixão & Paixão Advogados Associados',
    description:
      'Excelência jurídica em Direito Digital para um mundo conectado. Contratos, marcas, dados pessoais e reputação, a partir do centro de Manaus.',
  },
  nav: {
    areas: 'Áreas de atuação',
    team: 'Equipe',
    publications: 'Publicações',
    faq: 'Dúvidas',
    contact: 'Contato',
    schedule: 'Agendar consulta',
    menu: 'Menu',
    close: 'Fechar',
    home: 'Paixão & Paixão Advogados Associados, início',
    skip: 'Pular para o conteúdo',
    main: 'Principal',
    language: 'Idioma',
  },
  hero: {
    title: 'Excelência jurídica em Direito Digital para um mundo conectado.',
    text: 'Contratos, marcas, dados pessoais e reputação: o escritório protege o que empresas e pessoas constroem no ambiente digital, a partir do centro de Manaus.',
  },
  office: {
    title: 'O escritório',
    subtitle: 'Quem somos, o que fazemos e como atuamos.',
    lead: 'Uma advocacia de tradição, preparada para as questões jurídicas que a tecnologia trouxe para empresas e pessoas.',
    paragraphs: [
      'A Paixão & Paixão Advogados Associados atua em Direito Digital: contratos eletrônicos, propriedade intelectual, proteção de dados, orientação jurídica ao marketing online e resposta a incidentes. Atendemos quem depende do ambiente digital para trabalhar, vender e se comunicar.',
      'Na equipe estão 25 anos de advocacia em Manaus e Brasília, a experiência da advocacia pública e formação em Direito Digital, Direito Político e Econômico, Direito Tributário, Biotecnologia e Economia.',
      'Essa combinação sustenta uma atuação que vai da prevenção, com contratos e programas de conformidade, à defesa administrativa e judicial quando o problema já aconteceu.',
    ],
  },
  areas: {
    title: 'Áreas de atuação',
    subtitle: 'Cinco frentes do Direito Digital, da prevenção à defesa.',
    whatWeDo: 'O que fazemos',
    items: [
      {
        slug: 'contratos-digitais',
        short: 'Contratos digitais',
        name: 'Contratos digitais',
        intro:
          'Elaboração, revisão e gestão de contratos eletrônicos, para que cada acordo firmado no ambiente digital tenha validade jurídica plena e proteja os seus interesses.',
        summary: 'Elaboração e revisão de contratos para o ambiente digital, com segurança jurídica.',
        description:
          'Oferecemos serviços completos de elaboração, revisão e gestão de contratos digitais. Nossa equipe garante que seus acordos eletrônicos tenham validade jurídica plena, protegendo seus interesses no ambiente virtual.',
        services: [
          'Validade jurídica garantida conforme a legislação vigente',
          'Cláusulas personalizadas para o seu modelo de negócio',
          'Integração com plataformas de assinatura digital',
          'Revisão de termos de uso e políticas de privacidade',
          'Suporte contínuo para atualizações contratuais',
        ],
        faq: ['contratos'],
        cta: 'Ver a página de contratos digitais',
      },
      {
        slug: 'propriedade-intelectual',
        short: 'Propriedade intelectual',
        name: 'Propriedade intelectual',
        intro:
          'Proteção de marcas, patentes, direitos autorais e ativos digitais, do registro à defesa contra o uso indevido em ambiente online.',
        summary: 'Proteção de marcas, patentes, direitos autorais e ativos digitais.',
        description:
          'Protegemos seus ativos intelectuais no mundo digital. Do registro de marcas e patentes à defesa de direitos autorais em ambiente online, oferecemos soluções completas para valorizar e proteger sua criatividade.',
        services: [
          'Registro de marcas e patentes nacionais e internacionais',
          'Proteção de software e aplicativos',
          'Defesa contra pirataria e uso indevido',
          'Licenciamento e transferência de tecnologia',
          'Monitoramento de uso não autorizado',
        ],
        faq: ['marca'],
        cta: 'Ver a página de propriedade intelectual',
      },
      {
        slug: 'marketing-digital',
        short: 'Marketing digital',
        name: 'Orientação legal ao marketing digital',
        intro:
          'Orientação jurídica para que campanhas e estratégias de marketing online estejam em conformidade com a legislação, evitando riscos sem perder resultado.',
        summary: 'Consultoria jurídica para campanhas e estratégias de marketing online.',
        description:
          'Navegue com segurança pelas complexidades legais do marketing digital. Oferecemos orientação especializada para que suas campanhas estejam em conformidade com a legislação, evitando riscos e maximizando resultados.',
        services: [
          'Análise de conformidade de campanhas publicitárias',
          'Orientação sobre uso de dados para segmentação',
          'Revisão de parcerias com influenciadores',
          'Conformidade com as normas do CONAR',
          'Proteção contra práticas comerciais irregulares',
        ],
        faq: [],
        cta: 'Ver a página de marketing digital',
      },
      {
        slug: 'compliance-digital',
        short: 'Compliance e LGPD',
        name: 'Compliance digital e segurança de dados',
        intro:
          'Adequação à LGPD e às demais regras de proteção de dados, com programas de governança que protegem a empresa e as pessoas cujos dados ela trata.',
        summary: 'Adequação à LGPD e implementação de programas de governança de dados.',
        description:
          'Garantimos que sua empresa esteja em conformidade com a LGPD e outras regulamentações de proteção de dados. Implementamos programas de governança que protegem sua organização e seus clientes.',
        services: [
          'Adequação completa à LGPD',
          'Elaboração de políticas de privacidade',
          'Treinamento de equipes',
          'Gestão de consentimentos e direitos dos titulares',
          'Auditorias periódicas de conformidade',
        ],
        faq: ['lgpd', 'vazamento'],
        cta: 'Ver a página de compliance digital',
      },
      {
        slug: 'gestao-de-crise',
        short: 'Gestão de crise',
        name: 'Gestão de crise',
        intro:
          'Quando uma crise digital acontece, cada minuto conta. Resposta rápida e estratégica para conter danos, proteger a reputação e recuperar a normalidade.',
        summary: 'Resposta rápida e estratégica a incidentes e crises digitais.',
        description:
          'Quando crises digitais acontecem, cada minuto conta. Nossa equipe oferece resposta rápida e estratégica para minimizar danos, proteger sua reputação e garantir uma recuperação eficiente.',
        services: [
          'Resposta imediata a incidentes, 24 horas por dia, 7 dias por semana',
          'Comunicação estratégica de crise',
          'Mitigação de danos reputacionais',
          'Coordenação com autoridades competentes',
          'Planos de prevenção e contingência',
        ],
        faq: ['vazamento'],
        cta: 'Ver a página de gestão de crise',
      },
    ],
  },
  situations: {
    title: 'Quando procurar o escritório',
    subtitle: 'Situações que atendemos com frequência e o caminho que seguimos em cada uma.',
    howWeAct: 'Como atuamos',
    related: 'Área relacionada',
    cta: 'Falar sobre o meu caso',
    items: [
      {
        tab: 'Contratação indevida',
        title: 'Seu nome foi usado em uma contratação digital que você não fez.',
        steps: [
          'Pedido de cancelamento das cobranças e do contrato junto às empresas envolvidas',
          'Retirada de negativações e correção dos registros em seu nome',
          'Reclamação no PROCON e no Consumidor.gov.br',
          'Ação judicial, com pedido de indenização, quando necessário',
        ],
      },
      {
        tab: 'Vazamento de dados',
        title: 'Sua empresa sofreu um vazamento de dados.',
        note: 'Resposta a incidentes 24 horas por dia, 7 dias por semana.',
        area: 'gestao-de-crise',
        steps: [
          'Dimensionamento do incidente: o que vazou, de quem e como',
          'Medidas de contenção para interromper e limitar os danos',
          'Comunicação à ANPD e aos titulares afetados, como exige a LGPD',
          'Documentação de todas as ações tomadas',
        ],
      },
      {
        tab: 'Lançamento digital',
        title: 'Você vai lançar um produto, um aplicativo ou uma campanha online.',
        area: 'marketing-digital',
        steps: [
          'Revisão dos termos de uso e da política de privacidade',
          'Contratos com parceiros, fornecedores e influenciadores',
          'Análise da campanha frente às normas do CONAR e ao uso de dados para segmentação',
          'Suporte contínuo para atualizações depois do lançamento',
        ],
      },
      {
        tab: 'Uso indevido de marca',
        title: 'Alguém está usando sua marca ou seu software sem autorização.',
        area: 'propriedade-intelectual',
        steps: [
          'Verificação e registro da marca ou da patente junto ao INPI',
          'Monitoramento do uso não autorizado',
          'Medidas contra pirataria, uso indevido e concorrência desleal',
          'Licenciamento, quando autorizar o uso é o melhor caminho',
        ],
      },
      {
        tab: 'Adequação à LGPD',
        title: 'Sua empresa trata dados pessoais e ainda não se adequou à LGPD.',
        area: 'compliance-digital',
        steps: [
          'Diagnóstico e adequação dos processos à LGPD',
          'Políticas de privacidade, gestão de consentimentos e dos direitos dos titulares',
          'Treinamento das equipes',
          'Auditorias periódicas de conformidade',
        ],
      },
    ],
  },
  team: {
    title: 'Equipe',
    subtitle: 'Quatro profissionais com formações que se complementam.',
    members: {
      rafael: {
        role: 'Advogado',
        highlight: 'Pesquisador em inovação e bioeconomia, fundador da SELVA – Amazonic Blockchain Ecosystem.',
        details: [
          {
            label: 'Formação',
            text: 'Doutorando em Biotecnologia (UFAM). Mestre em Direito Político e Econômico (Mackenzie). Especialista em Direito Digital (USP), Negócios da Amazônia (UEA) e Tecnologias para Negócios (PUC/RS).',
          },
          {
            label: 'Atuação',
            text: 'Consultoria jurídica em novas tecnologias, propriedade intelectual e governança, com ênfase na valorização dos ativos naturais da Amazônia. Membro ativo da OAB/AM.',
          },
          { label: 'Docência', text: 'Professor universitário (UNINORTE).' },
        ],
      },
      dionysio: {
        role: 'Advogado',
        highlight: 'Procurador do Município de Manaus (aposentado).',
        details: [{ label: 'Especialidade', text: 'Direito Tributário e Processos Estratégicos.' }],
      },
      ricardo: {
        role: 'Advogado',
        highlight: '25 anos de advocacia, com atuação destacada em Manaus e Brasília.',
        details: [
          {
            label: 'Docência',
            text: 'Professor universitário e de pós-graduação, com contribuição na formação acadêmica e profissional no campo jurídico.',
          },
          {
            label: 'Liderança',
            text: 'Fundador e CEO do ITEAM, que desenvolve iniciativas de inovação, capacitação e aprimoramento estratégico no setor jurídico.',
          },
        ],
      },
      waleska: {
        role: 'Economista',
        highlight: 'Economista, especialista em métodos ágeis.',
        details: [],
      },
    },
  },
  publications: {
    title: 'Publicações',
    subtitle: 'Artigos da equipe sobre Direito, tecnologia e o desenvolvimento da Amazônia.',
    quote: '“Da floresta em pé, o capital natural, como afirma Bertha Becker, tem mais valor.”',
    quoteSource: 'Dr. Rafael Veiga Paixão, em “Cadeia Produtiva da Bioeconomia (CPB)”, 2019',
    seeAll: 'Todas as publicações',
    read: 'Ler artigo',
    categories: { todas: 'Todas', artigos: 'Artigos', noticias: 'Notícias', eventos: 'Eventos', midia: 'Na mídia' },
    categorySingular: { artigos: 'Artigo', noticias: 'Notícia', eventos: 'Evento', midia: 'Na mídia' },
    filterLabel: 'Filtrar por categoria',
    emptyTitle: (category) => `Ainda não há publicações em ${category.toLowerCase()}.`,
    emptyText: 'Novos conteúdos aparecerão aqui assim que forem publicados.',
    showAll: 'Ver todas as publicações',
  },
  faq: {
    title: 'Dúvidas frequentes',
    subtitle: 'Respostas curtas para as perguntas que mais recebemos.',
    notFound: 'Não encontrou a sua? Escreva para',
    home: ['direito-digital', 'lgpd', 'contratos', 'marca', 'vazamento'],
    items: {
      'direito-digital': {
        question: 'O que é Direito Digital?',
        answer:
          'Direito Digital é o ramo do direito que estuda as relações jurídicas no ambiente virtual, englobando temas como proteção de dados, crimes cibernéticos, propriedade intelectual digital e contratos eletrônicos.',
      },
      lgpd: {
        question: 'Minha empresa precisa se adequar à LGPD?',
        answer:
          'Sim. Toda empresa que coleta, armazena ou processa dados pessoais de cidadãos brasileiros deve estar em conformidade com a Lei Geral de Proteção de Dados (LGPD), independentemente do seu porte ou segmento.',
      },
      contratos: {
        question: 'Contratos digitais têm validade jurídica?',
        answer:
          'Sim. Contratos digitais possuem plena validade jurídica no Brasil, desde que atendam aos requisitos legais. A Medida Provisória 2.200-2/2001 e o Código Civil reconhecem a validade de documentos eletrônicos e assinaturas digitais.',
      },
      marca: {
        question: 'Como proteger minha marca na internet?',
        answer:
          'A proteção da marca na internet envolve o registro junto ao INPI, o monitoramento de uso indevido, ações contra concorrência desleal e a gestão de domínios. Nossa equipe oferece soluções completas para a proteção da sua marca digital.',
      },
      vazamento: {
        question: 'O que fazer em caso de vazamento de dados?',
        answer:
          'Em caso de vazamento, é crucial agir rapidamente: identificar a extensão do incidente, comunicar a ANPD e os titulares afetados conforme exigido pela LGPD, implementar medidas de contenção e documentar todas as ações tomadas.',
      },
    },
  },
  cta: {
    title: 'Fale com o escritório.',
    text: 'Rua 24 de Maio, 220, Edifício Rio Negro Center, sala 620. Centro, Manaus. Atendimento de segunda a sexta, das 9h às 17h.',
  },
  solution: {
    breadcrumb: 'Soluções',
    faqTitle: 'Perguntas sobre o tema',
    asideTitle: 'Fale com um especialista',
    asideText: 'Conte o que você precisa. O assunto já vai preenchido no formulário de contato.',
    others: 'Outras soluções',
  },
  publicationsPage: {
    text: 'Artigos, notícias, eventos e participações do escritório na mídia, sobre Direito, tecnologia e desenvolvimento da Amazônia.',
  },
  article: {
    by: 'Por',
    author: 'Autor',
    readProfile: 'Ler perfil',
    topics: 'Temas',
    readAlso: 'Leia também',
    progress: 'Progresso da leitura',
  },
  contact: {
    text: 'Escreva para o escritório ou agende uma consulta. Atendemos de segunda a sexta, das 9h às 17h.',
    form: {
      name: 'Nome',
      email: 'E-mail',
      phone: 'Telefone',
      optional: '(opcional)',
      subject: 'Assunto',
      subjectPlaceholder: 'Selecione um assunto',
      otherSubject: 'Outro assunto',
      message: 'Mensagem',
      consent: 'Autorizo o uso dos meus dados para que o escritório responda a este contato, conforme a',
      send: 'Enviar mensagem',
      sending: 'Enviando...',
      errors: {
        name: 'Informe seu nome.',
        email: 'Informe um e-mail válido, como nome@empresa.com.br.',
        subject: 'Escolha o assunto da mensagem.',
        message: 'Descreva sua necessidade em pelo menos uma frase.',
        consent: 'Para enviar, autorize o uso dos seus dados para este contato.',
      },
      sentTitle: 'Mensagem enviada.',
      sentText: (name, email) => `Obrigado, ${name}. Retornaremos pelo e-mail ${email} em horário comercial.`,
      again: 'Enviar outra mensagem',
      failure: 'Não foi possível enviar agora. Verifique sua conexão e tente de novo, ou escreva para',
    },
    info: { label: 'Informações de contato', email: 'E-mail', phone: 'Telefone', address: 'Endereço', hours: 'Horário' },
    addressLines: ['Rua 24 de Maio, 220, sala 620', 'Edifício Rio Negro Center, Centro', 'Manaus/AM, CEP 69010-080'],
    hoursText: 'Segunda a sexta, das 9h às 17h',
    maps: 'Abrir no Google Maps',
    mapsNote: 'O mapa abre no Google Maps só quando você pede, para não compartilhar seus dados de navegação sem necessidade.',
  },
  footer: {
    tagline: 'Excelência jurídica em Direito Digital para um mundo conectado.',
    navigation: 'Navegação',
    areas: 'Áreas de atuação',
    social: 'Redes',
    rights: 'Paixão & Paixão Advogados Associados.',
    privacy: 'Política de privacidade',
    credit: 'Experiência digital por',
  },
  privacy: {
    title: 'Política de privacidade',
    updated: 'Última atualização: 30 de março de 2026',
    sections: [
      {
        title: '1. Introdução',
        paragraphs: [
          'A Paixão & Paixão Advogados Associados valoriza a sua privacidade e está comprometida em proteger os seus dados pessoais. Esta política informa como cuidamos dos seus dados quando você visita o nosso site. Ela foi escrita para ser clara e estar alinhada à LGPD.',
        ],
      },
      {
        title: '2. Os dados que coletamos sobre você',
        paragraphs: [
          'Podemos coletar, usar, armazenar e transferir diferentes tipos de dados pessoais sobre você, por meio do nosso formulário de contato. Estes dados podem ser agrupados assim:',
        ],
        list: [
          'Dados de identidade: nome, sobrenome ou cargo na empresa.',
          'Dados de contato: endereço de e-mail e números de telefone.',
          'Dados técnicos: endereço de protocolo de internet (IP), dados do navegador e semelhantes.',
        ],
      },
      {
        title: '3. Como usamos os seus dados pessoais',
        paragraphs: [
          'Só usamos os seus dados quando a lei permite e em rigoroso cumprimento da Lei Geral de Proteção de Dados (LGPD). Na maioria das vezes, nestas situações:',
        ],
        list: [
          'Quando precisamos executar o contrato de prestação de serviços jurídicos que estamos prestes a celebrar ou já celebramos com você.',
          'Quando for estritamente necessário para os nossos interesses legítimos, desde que os seus interesses não se sobreponham a eles.',
          'Quando precisamos cumprir uma obrigação legal ou regulatória.',
        ],
      },
      {
        title: '4. Segurança dos dados',
        paragraphs: [
          'Como escritório focado em Direito Digital, adotamos medidas de segurança para evitar que os seus dados pessoais sejam perdidos, usados de forma inadequada, alterados ou divulgados.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Página não encontrada.',
    text: 'O endereço pode ter mudado ou não existe mais.',
    back: 'Voltar para o início',
  },
};
