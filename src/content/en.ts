import type { SiteContent } from './types';

/** Todos os textos do site em inglês. Mesmo molde de pt.ts. */
export const en: SiteContent = {
  meta: {
    title: 'Paixão & Paixão Advogados Associados',
    description:
      'Legal excellence in Digital Law for a connected world. Contracts, trademarks, personal data and reputation, from downtown Manaus.',
  },
  nav: {
    areas: 'Practice areas',
    team: 'Team',
    publications: 'Publications',
    faq: 'FAQ',
    contact: 'Contact',
    schedule: 'Book a consultation',
    menu: 'Menu',
    close: 'Close',
    home: 'Paixão & Paixão Advogados Associados, home',
    skip: 'Skip to content',
    main: 'Main',
    language: 'Language',
  },
  hero: {
    title: 'Legal excellence in Digital Law for a connected world.',
    text: 'Contracts, trademarks, personal data and reputation: the firm protects what companies and people build online, from downtown Manaus.',
  },
  office: {
    title: 'The firm',
    subtitle: 'Who we are, what we do and how we work.',
    lead: 'A traditional law practice, ready for the legal questions that technology has brought to companies and people.',
    paragraphs: [
      'Paixão & Paixão Advogados Associados practices Digital Law: electronic contracts, intellectual property, data protection, legal guidance for online marketing and incident response. We serve those who depend on the digital world to work, sell and communicate.',
      'The team brings 25 years of legal practice in Manaus and Brasília, experience in public law and training in Digital Law, Political and Economic Law, Tax Law, Biotechnology and Economics.',
      'This combination supports a practice that goes from prevention, with contracts and compliance programs, to administrative and judicial defense when the problem has already happened.',
    ],
  },
  areas: {
    title: 'Practice areas',
    subtitle: 'Five fronts of Digital Law, from prevention to defense.',
    whatWeDo: 'What we do',
    items: [
      {
        slug: 'contratos-digitais',
        short: 'Digital contracts',
        name: 'Digital contracts',
        intro:
          'Drafting, review and management of electronic contracts, so that every agreement made online is fully legally valid and protects your interests.',
        summary: 'Drafting and review of contracts for the digital environment, with legal certainty.',
        description:
          'We offer complete services for drafting, reviewing and managing digital contracts. Our team makes sure your electronic agreements are fully legally valid, protecting your interests online.',
        services: [
          'Legal validity under current legislation',
          'Clauses tailored to your business model',
          'Integration with digital signature platforms',
          'Review of terms of use and privacy policies',
          'Ongoing support for contract updates',
        ],
        faq: ['contratos'],
        cta: 'See the digital contracts page',
      },
      {
        slug: 'propriedade-intelectual',
        short: 'Intellectual property',
        name: 'Intellectual property',
        intro:
          'Protection of trademarks, patents, copyrights and digital assets, from registration to defense against misuse online.',
        summary: 'Protection of trademarks, patents, copyrights and digital assets.',
        description:
          'We protect your intellectual assets in the digital world. From trademark and patent registration to copyright defense online, we offer complete solutions to value and protect your creativity.',
        services: [
          'National and international trademark and patent registration',
          'Software and app protection',
          'Defense against piracy and misuse',
          'Technology licensing and transfer',
          'Monitoring of unauthorized use',
        ],
        faq: ['marca'],
        cta: 'See the intellectual property page',
      },
      {
        slug: 'marketing-digital',
        short: 'Digital marketing',
        name: 'Legal guidance for digital marketing',
        intro:
          'Legal guidance so that online marketing campaigns and strategies comply with the law, avoiding risks without losing results.',
        summary: 'Legal advice for online marketing campaigns and strategies.',
        description:
          'Navigate the legal complexities of digital marketing safely. We offer specialized guidance so your campaigns comply with the law, avoiding risks and maximizing results.',
        services: [
          'Compliance review of advertising campaigns',
          'Guidance on using data for targeting',
          'Review of influencer partnerships',
          'Compliance with CONAR advertising standards',
          'Protection against irregular commercial practices',
        ],
        faq: [],
        cta: 'See the digital marketing page',
      },
      {
        slug: 'compliance-digital',
        short: 'Compliance and LGPD',
        name: 'Digital compliance and data security',
        intro:
          'Compliance with the LGPD and other data protection rules, with governance programs that protect the company and the people whose data it handles.',
        summary: 'LGPD compliance and data governance programs.',
        description:
          'We make sure your company complies with the LGPD and other data protection regulations. We implement governance programs that protect your organization and your customers.',
        services: [
          'Full LGPD compliance',
          'Privacy policy drafting',
          'Team training',
          'Consent management and data subject rights',
          'Periodic compliance audits',
        ],
        faq: ['lgpd', 'vazamento'],
        cta: 'See the digital compliance page',
      },
      {
        slug: 'gestao-de-crise',
        short: 'Crisis management',
        name: 'Crisis management',
        intro:
          'When a digital crisis happens, every minute counts. Fast, strategic response to contain damage, protect reputation and get back to normal.',
        summary: 'Fast, strategic response to digital incidents and crises.',
        description:
          'When digital crises happen, every minute counts. Our team offers a fast, strategic response to minimize damage, protect your reputation and ensure an efficient recovery.',
        services: [
          'Immediate incident response, 24 hours a day, 7 days a week',
          'Strategic crisis communication',
          'Reputational damage mitigation',
          'Coordination with the competent authorities',
          'Prevention and contingency plans',
        ],
        faq: ['vazamento'],
        cta: 'See the crisis management page',
      },
    ],
  },
  situations: {
    title: 'When to contact the firm',
    subtitle: 'Situations we handle often, and the path we follow in each one.',
    howWeAct: 'How we act',
    related: 'Related area',
    cta: 'Talk about my case',
    items: [
      {
        tab: 'Fraudulent contract',
        title: 'Your name was used in a digital contract you never signed.',
        steps: [
          'Request to cancel the charges and the contract with the companies involved',
          'Removal of credit restrictions and correction of records in your name',
          'Complaints to PROCON and Consumidor.gov.br',
          'Lawsuit, with a claim for damages, when necessary',
        ],
      },
      {
        tab: 'Data breach',
        title: 'Your company suffered a data breach.',
        note: 'Incident response 24 hours a day, 7 days a week.',
        area: 'gestao-de-crise',
        steps: [
          'Sizing the incident: what leaked, whose data and how',
          'Containment measures to stop and limit the damage',
          'Notice to the ANPD and to affected data subjects, as the LGPD requires',
          'Documentation of every action taken',
        ],
      },
      {
        tab: 'Digital launch',
        title: 'You are about to launch a product, an app or an online campaign.',
        area: 'marketing-digital',
        steps: [
          'Review of the terms of use and privacy policy',
          'Contracts with partners, suppliers and influencers',
          'Review of the campaign against CONAR standards and the use of data for targeting',
          'Ongoing support for updates after the launch',
        ],
      },
      {
        tab: 'Trademark misuse',
        title: 'Someone is using your trademark or your software without permission.',
        area: 'propriedade-intelectual',
        steps: [
          'Checking and registering the trademark or patent with the INPI',
          'Monitoring of unauthorized use',
          'Action against piracy, misuse and unfair competition',
          'Licensing, when authorizing the use is the best path',
        ],
      },
      {
        tab: 'LGPD compliance',
        title: 'Your company handles personal data and is not yet LGPD compliant.',
        area: 'compliance-digital',
        steps: [
          'Assessment and adaptation of processes to the LGPD',
          'Privacy policies, consent management and data subject rights',
          'Team training',
          'Periodic compliance audits',
        ],
      },
    ],
  },
  team: {
    title: 'Team',
    subtitle: 'Four professionals with complementary backgrounds.',
    members: {
      rafael: {
        role: 'Lawyer',
        highlight: 'Researcher in innovation and bioeconomy, founder of SELVA – Amazonic Blockchain Ecosystem.',
        details: [
          {
            label: 'Education',
            text: 'PhD candidate in Biotechnology (UFAM). Master in Political and Economic Law (Mackenzie). Specialist in Digital Law (USP), Amazon Business (UEA) and Technologies for Business (PUC/RS).',
          },
          {
            label: 'Practice',
            text: 'Legal consulting in new technologies, intellectual property and governance, with emphasis on valuing the natural assets of the Amazon. Active member of the OAB/AM.',
          },
          { label: 'Teaching', text: 'University professor (UNINORTE).' },
        ],
      },
      dionysio: {
        role: 'Lawyer',
        highlight: 'Municipal Attorney of Manaus (retired).',
        details: [{ label: 'Specialty', text: 'Tax Law and Strategic Litigation.' }],
      },
      ricardo: {
        role: 'Lawyer',
        highlight: '25 years of legal practice, with a distinguished career in Manaus and Brasília.',
        details: [
          {
            label: 'Teaching',
            text: 'University and graduate professor, contributing to academic and professional training in law.',
          },
          {
            label: 'Leadership',
            text: 'Founder and CEO of ITEAM, which develops innovation, training and strategic improvement initiatives in the legal sector.',
          },
        ],
      },
      waleska: {
        role: 'Economist',
        highlight: 'Economist, specialist in agile methods.',
        details: [],
      },
    },
  },
  publications: {
    title: 'Publications',
    subtitle: 'Articles by the team on Law, technology and the development of the Amazon.',
    quote: '“From the standing forest, natural capital, as Bertha Becker states, has more value.”',
    quoteSource: 'Dr. Rafael Veiga Paixão, in “Bioeconomy Productive Chain (CPB)”, 2019',
    seeAll: 'All publications',
    read: 'Read article',
    categories: { todas: 'All', artigos: 'Articles', noticias: 'News', eventos: 'Events', midia: 'In the media' },
    categorySingular: { artigos: 'Article', noticias: 'News', eventos: 'Event', midia: 'In the media' },
    filterLabel: 'Filter by category',
    emptyTitle: (category) => `There are no publications in ${category.toLowerCase()} yet.`,
    emptyText: 'New content will appear here as soon as it is published.',
    showAll: 'See all publications',
  },
  faq: {
    title: 'Frequently asked questions',
    subtitle: 'Short answers to the questions we hear most.',
    notFound: 'Didn’t find yours? Write to',
    home: ['direito-digital', 'lgpd', 'contratos', 'marca', 'vazamento'],
    items: {
      'direito-digital': {
        question: 'What is Digital Law?',
        answer:
          'Digital Law is the branch of law that studies legal relationships in the virtual environment, covering topics such as data protection, cybercrime, digital intellectual property and electronic contracts.',
      },
      lgpd: {
        question: 'Does my company need to comply with the LGPD?',
        answer:
          'Yes. Every company that collects, stores or processes personal data of Brazilian citizens must comply with the General Data Protection Law (LGPD), regardless of its size or sector.',
      },
      contratos: {
        question: 'Are digital contracts legally valid?',
        answer:
          'Yes. Digital contracts are fully legally valid in Brazil, as long as they meet the legal requirements. Provisional Measure 2.200-2/2001 and the Civil Code recognize electronic documents and digital signatures.',
      },
      marca: {
        question: 'How do I protect my brand online?',
        answer:
          'Protecting a brand online involves registration with the INPI, monitoring misuse, action against unfair competition and domain management. Our team offers complete solutions to protect your digital brand.',
      },
      vazamento: {
        question: 'What should I do in case of a data breach?',
        answer:
          'In case of a breach, act quickly: identify the extent of the incident, notify the ANPD and the affected data subjects as required by the LGPD, take containment measures and document every action taken.',
      },
    },
  },
  cta: {
    title: 'Talk to the firm.',
    text: 'Rua 24 de Maio, 220, Edifício Rio Negro Center, room 620. Downtown Manaus. Open Monday to Friday, 9 am to 5 pm.',
  },
  solution: {
    breadcrumb: 'Solutions',
    faqTitle: 'Questions about this topic',
    asideTitle: 'Talk to a specialist',
    asideText: 'Tell us what you need. The subject is already filled in on the contact form.',
    others: 'Other solutions',
  },
  publicationsPage: {
    text: 'Articles, news, events and media appearances by the firm, on Law, technology and the development of the Amazon.',
  },
  article: {
    by: 'By',
    author: 'Author',
    readProfile: 'Read profile',
    topics: 'Topics',
    readAlso: 'Read also',
    progress: 'Reading progress',
  },
  contact: {
    text: 'Write to the firm or book a consultation. We are open Monday to Friday, 9 am to 5 pm.',
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      optional: '(optional)',
      subject: 'Subject',
      subjectPlaceholder: 'Choose a subject',
      otherSubject: 'Other subject',
      message: 'Message',
      consent: 'I authorize the use of my data so the firm can reply to this message, according to the',
      send: 'Send message',
      sending: 'Sending...',
      errors: {
        name: 'Enter your name.',
        email: 'Enter a valid email, such as name@company.com.',
        subject: 'Choose the subject of your message.',
        message: 'Describe what you need in at least one sentence.',
        consent: 'To send, authorize the use of your data for this message.',
      },
      sentTitle: 'Message sent.',
      sentText: (name, email) => `Thank you, ${name}. We will reply to ${email} during business hours.`,
      again: 'Send another message',
      failure: 'We couldn’t send it right now. Check your connection and try again, or write to',
    },
    info: { label: 'Contact information', email: 'Email', phone: 'Phone', address: 'Address', hours: 'Hours' },
    addressLines: ['Rua 24 de Maio, 220, room 620', 'Edifício Rio Negro Center, Centro', 'Manaus/AM, Brazil, 69010-080'],
    hoursText: 'Monday to Friday, 9 am to 5 pm',
    maps: 'Open in Google Maps',
    mapsNote: 'The map opens in Google Maps only when you ask, so your browsing data isn’t shared without need.',
  },
  footer: {
    tagline: 'Legal excellence in Digital Law for a connected world.',
    navigation: 'Navigation',
    areas: 'Practice areas',
    social: 'Social',
    rights: 'Paixão & Paixão Advogados Associados.',
    privacy: 'Privacy policy',
    credit: 'Digital experience by',
  },
  privacy: {
    title: 'Privacy policy',
    updated: 'Last updated: March 30, 2026',
    sections: [
      {
        title: '1. Introduction',
        paragraphs: [
          'Paixão & Paixão Advogados Associados values your privacy and is committed to protecting your personal data. This policy explains how we handle your data when you visit our website. It was written to be clear and aligned with the LGPD.',
        ],
      },
      {
        title: '2. The data we collect about you',
        paragraphs: [
          'We may collect, use, store and transfer different kinds of personal data about you through our contact form. This data can be grouped as follows:',
        ],
        list: [
          'Identity data: first name, last name or job title.',
          'Contact data: email address and phone numbers.',
          'Technical data: internet protocol (IP) address, browser data and similar.',
        ],
      },
      {
        title: '3. How we use your personal data',
        paragraphs: [
          'We only use your data when the law allows it and in strict compliance with the General Data Protection Law (LGPD). Most often, in these situations:',
        ],
        list: [
          'When we need to perform the legal services contract we are about to sign or have signed with you.',
          'When strictly necessary for our legitimate interests, as long as your interests do not override them.',
          'When we need to comply with a legal or regulatory obligation.',
        ],
      },
      {
        title: '4. Data security',
        paragraphs: [
          'As a firm focused on Digital Law, we adopt security measures to prevent your personal data from being lost, misused, altered or disclosed.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Page not found.',
    text: 'The address may have changed or no longer exists.',
    back: 'Back to home',
  },
};
