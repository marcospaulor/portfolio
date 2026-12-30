export const profile = {
  employer: 'Sibra Tech',
  employerUrl: 'https://sibra.tech/',
  email: 'dev.silva.marcos@gmail.com',
  github: 'https://github.com/marcospaulor',
  linkedin: 'https://www.linkedin.com/in/marcospaulor/',
}

export const copy = {
  pt: {
    nav: {
      projects: 'Projetos',
      work: 'Atuação',
      about: 'Sobre',
      skills: 'Habilidades',
      contact: 'Contato',
    },
    language: 'Idioma',
    dark: 'Ativar tema escuro',
    light: 'Ativar tema claro',
    role: 'Engenheiro de Software',
    prev: 'Projeto anterior',
    next: 'Próximo projeto',
    github: 'Ver no GitHub',
    site: 'Visitar site',
    workTitle: 'Atuação atual',
    jobTitle: 'Desenvolvedor Full Stack',
    workplace:
      'A Sibra Tech desenvolve software sob medida e automatiza processos para pequenas empresas. Trabalho nas interfaces em React e TypeScript, nas APIs e nas integrações com outros serviços.',
    work: [
      {
        title: 'Sistema de gestão para relojoarias',
        description:
          'A oficina registra cada relógio e acompanha o conserto. Pelo aplicativo, o cliente pode aprovar o orçamento, consultar o andamento do serviço e conversar com a equipe.',
        contribution:
          'Desenvolvi a interface e a API de abertura de ordens de serviço, com registro de fotos e observações sobre o estado do relógio na chegada.',
      },
      {
        title: 'ERP para uma rede de escolas de inglês',
        description:
          'O sistema reúne o atendimento a interessados, a gestão de alunos e o controle financeiro das unidades. As equipes acompanham cada aluno desde o primeiro contato até a renovação da matrícula.',
        contribution:
          'Na área comercial, implementei a importação de indicações em lote, o histórico de contatos e o agendamento de entrevistas com integração ao calendário.',
      },
    ],
    about: 'Sobre mim',
    repositories: 'No GitHub',
    bio: [
      'Na Fábrica de Software da UFCAT, aprendi a desenvolver em equipe e a trabalhar com metodologias ágeis. Hoje, além dos projetos profissionais, desenvolvo a Carteira de investimentos, uma aplicação de finanças pessoais em TypeScript.',
      'Na UFCAT, trabalhei nos dois lados do serviço de cardápio do restaurante universitário. No aplicativo, os estudantes consultam o menu e avaliam as refeições. No painel web, a equipe de nutrição publica o cardápio e acompanha essas avaliações.',
      'Sou de Morrinhos, Goiás. Fiz o curso técnico em Informática no IF Goiano, me graduei em Ciência da Computação na UFCAT e hoje curso o mestrado na UFSCar.',
    ],
    talk: 'Vamos conversar?',
    top: 'Voltar ao início',
    other: 'Outros conhecimentos',
  },
  en: {
    nav: {
      projects: 'Projects',
      work: 'Work',
      about: 'About',
      skills: 'Skills',
      contact: 'Contact',
    },
    language: 'Language',
    dark: 'Use dark theme',
    light: 'Use light theme',
    role: 'Software Engineer',
    prev: 'Previous project',
    next: 'Next project',
    github: 'View on GitHub',
    site: 'Visit website',
    workTitle: 'Current work',
    jobTitle: 'Full Stack Developer',
    workplace:
      'Sibra Tech builds custom software and automates workflows for small businesses. I build interfaces with React and TypeScript, develop APIs and integrate external services.',
    work: [
      {
        title: 'Repair management for watchmakers',
        description:
          'Watch repair shops register each watch and track its repair. Customers use the app to approve estimates, check progress and message the shop.',
        contribution:
          'I built the interface and API for opening repair orders, including photos and notes documenting the condition of each watch at intake.',
      },
      {
        title: 'ERP for a network of English schools',
        description:
          'The system brings sales, student records and finances together across branches. Staff can follow each student from the first inquiry through enrollment renewal.',
        contribution:
          'I implemented bulk referral imports, contact history and interview scheduling with calendar integration for the sales team.',
      },
    ],
    about: 'About me',
    repositories: 'On GitHub',
    bio: [
      'At UFCAT’s Software Factory, I learned to build software as part of a team using agile methods. Outside work, I’m building Investment portfolio, a personal finance app in TypeScript.',
      'At UFCAT, I worked on both sides of the university dining service. Students use the mobile app to check the menu and rate meals. The nutrition team uses the web dashboard to publish menus and review feedback.',
      'I’m from Morrinhos, Brazil. I studied IT at IF Goiano, earned a Computer Science degree at UFCAT and am now pursuing a master’s degree at UFSCar.',
    ],
    talk: 'Let’s talk',
    top: 'Back to top',
    other: 'Other skills',
  },
}

export type Language = keyof typeof copy

export const repositories = [
  {
    slug: 'webscrap-site-ufcat',
    pt: 'Coletor de notícias, eventos e editais da UFCAT',
    en: 'UFCAT news, events and notices scraper',
    stack: 'Python, Selenium',
  },
  {
    slug: 'structurizr-spring-boot-example',
    pt: 'Diagramas de arquitetura C4 com Structurizr',
    en: 'C4 architecture diagrams with Structurizr',
    stack: 'Java, Spring Boot',
  },
  {
    slug: 'circle-bresenham',
    pt: 'Simulador do algoritmo de círculo de Bresenham',
    en: 'Bresenham’s circle algorithm simulator',
    stack: 'JavaScript, p5.js',
  },
]

export const projects = [
  {
    id: 'paralaxe',
    url: 'https://marcospaulor.github.io/paralaxe/',
    stack: ['React', 'TypeScript', 'Three.js'],
    pt: {
      category: 'Astronomia em 3D',
      name: 'Paralaxe',
      summary:
        'Identifique estrelas em uma foto do céu e explore suas distâncias em 3D. No celular, aponte a câmera para ver as constelações ao vivo. A foto fica no seu dispositivo.',
    },
    en: {
      category: '3D astronomy',
      name: 'Paralaxe',
      summary:
        'Identify stars in a night sky photo and explore their distances in 3D. On your phone, point the camera at the sky to see constellations live. Your photo stays on your device.',
    },
  },
  {
    id: 'finance',
    url: 'https://financial-saas-nu.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL'],
    pt: {
      category: 'Finanças pessoais',
      name: 'Carteira de investimentos',
      summary:
        'Acompanhe ativos da B3, dividendos e o desempenho da carteira. Simule também como distribuir um novo aporte. A demonstração usa uma carteira fictícia e dispensa cadastro.',
    },
    en: {
      category: 'Personal finance',
      name: 'Investment portfolio',
      summary:
        'Track Brazilian stocks and funds, dividends and portfolio performance. You can also simulate how to split a new contribution. The app is in Portuguese. Its demo uses a fictional portfolio and needs no sign-up.',
    },
  },
  {
    id: 'mobile',
    url: profile.github + '/ufcat_app',
    stack: ['Flutter', 'Firebase', 'Python'],
    pt: {
      category: 'Aplicativo móvel',
      name: 'UFCAT Serviços',
      summary:
        'Notícias, eventos e cardápios da Universidade Federal de Catalão em um só aplicativo. Integrei o conteúdo do site da universidade com um coletor em Python.',
    },
    en: {
      category: 'Mobile application',
      name: 'UFCAT Serviços',
      summary:
        'Campus news, events and dining menus in one app for the Federal University of Catalão. I built a Python scraper to pull in content from the university website.',
    },
  },
  {
    id: 'menu',
    url: profile.github + '/ru-ufcat-menu',
    stack: ['Next.js', 'Tailwind CSS', 'Firebase'],
    pt: {
      category: 'Aplicação web',
      name: 'Cardápio do RU',
      summary:
        'Integrei o painel web ao UFCAT Serviços via Firebase. As alterações no cardápio aparecem em tempo real no aplicativo.',
    },
    en: {
      category: 'Web application',
      name: 'Dining hall menu',
      summary:
        'I connected the web dashboard to UFCAT Serviços through Firebase so menu changes appear in the mobile app in real time.',
    },
  },
  {
    id: 'essence',
    url: 'https://essence-henna.vercel.app/',
    stack: ['Branding', 'Kanban'],
    pt: {
      category: 'Identidade visual',
      name: 'Essence',
      summary:
        'Manual interativo que reúne as diretrizes de identidade visual da Essence em uma experiência web.',
    },
    en: {
      category: 'Visual identity',
      name: 'Essence',
      summary:
        'An interactive web guide to the visual identity and brand guidelines of Essence.',
    },
  },
] as const
