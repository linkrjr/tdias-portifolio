import type { Content } from './types'

/**
 * The single content file of the site. Every visible text, in Portuguese (pt) and
 * English (en), lives here, together with the photo, résumé files, SEO fields and
 * the analytics token. See README.md for how to edit it.
 *
 * - A plain string is used as is in both languages.
 * - `{ pt, en }` holds one text per language; if one is missing the other is shown.
 * - Leave a list empty (`education: []`) to hide its section and nav link.
 */
export const content: Content = {
  name: 'Tiago Dias',
  initials: 'TD',
  // Put a file in public/ (e.g. public/photo.jpg) and set '/photo.jpg' here to show it in the Hero.
  photo: '',

  headline: {
    pt: 'Especialista Comercial\u00A0| B2B\u00A0| Vendas Consultivas\u00A0| Prospecção\u00A0| Negociação\u00A0| SAP\u00A0| Salesforce\u00A0| Food Service\u00A0| Horeca',
    en: 'Sales Specialist\u00A0| B2B\u00A0| Consultative Selling\u00A0| Prospecting\u00A0| Negotiation\u00A0| SAP\u00A0| Salesforce\u00A0| Food Service\u00A0| Horeca',
  },
  location: {
    pt: 'São Paulo, São Paulo, Brasil',
    en: 'São Paulo, São Paulo, Brazil',
  },
  summary: {
    pt: 'Profissional da Área Comercial de Vendas com mais de 17 anos de experiência em vendas, prospecção, gestão de contas B2B, negociações consultivas e expansão de carteira de clientes. Atuação estratégica na gestão de distribuidores, análise de KPIs, liderança de equipes e desenvolvimento de planos comerciais para aumento de Market Share. Já efetuei negociação de até R$ 7 milhões, expertise em grandes contas e vendas complexas. Perfil analítico, orientado a resultados e focado em performance comercial.',
    en: 'Sales professional with more than 17 years of experience in sales, prospecting, B2B account management, consultative negotiation and growth of the customer portfolio. Strategic work in distributor management, KPI analysis, team leadership and the development of commercial plans to increase market share. I have negotiated deals worth up to R$ 7 million, with expertise in key accounts and complex sales. Analytical, results-oriented profile focused on commercial performance.',
  },

  // Order does not matter: roles are shown newest first (by start date).
  // A role without `end` is the current one.
  experience: [
    {
      company: 'Grupo 3corações',
      title: { pt: 'Consultor de vendas', en: 'Sales Consultant' },
      start: { year: 2026, month: 8 },
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      bullets: {
        pt: [
          'Gestão e desenvolvimento de contas, fortalecendo o relacionamento comercial e identificando novas oportunidades de negócios.',
          'Prospecção e conquista de novos clientes, ampliando a presença da marca no mercado.',
          'Negociação comercial e elaboração de estratégias para crescimento de Sell-In e Sell-Out.',
          'Gestão de indicadores de performance (KPIs), acompanhamento de resultados e desenvolvimento de planos de ação.',
          'Análise de mercado, concorrência e tendências, identificando oportunidades de crescimento e expansão.',
        ],
        en: [
          'Account management and development, strengthening commercial relationships and identifying new business opportunities.',
          'Prospecting and winning new customers, expanding the brand’s presence in the market.',
          'Commercial negotiation and strategy development to grow Sell-In and Sell-Out.',
          'Management of performance indicators (KPIs), results tracking and development of action plans.',
          'Analysis of the market, competition and trends, identifying opportunities for growth and expansion.',
        ],
      },
    },
    {
      company: 'TDO Assessoria Empresarial',
      title: { pt: 'Executivo de vendas', en: 'Sales Executive' },
      start: { year: 2022, month: 9 },
      end: { year: 2026, month: 5 },
      location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
      bullets: {
        pt: [
          'Vendas de serviços fiscais para empresas.',
          'Prospecção de novos clientes.',
          'Desenvolvimento e execução de campanhas online de marketing.',
        ],
        en: [
          'Sales of tax services to companies.',
          'Prospecting of new customers.',
          'Development and execution of online marketing campaigns.',
        ],
      },
    },
    {
      company: 'ADS Group',
      title: { pt: 'Executivo de vendas', en: 'Sales Executive' },
      start: { year: 2016, month: 8 },
      end: { year: 2022, month: 5 },
      location: {
        pt: 'Sydney, Nova Gales do Sul, Austrália',
        en: 'Sydney, New South Wales, Australia',
      },
      bullets: {
        pt: ['Vendas de móveis de escritório.', 'Prospecção de novos clientes e negociações comerciais.'],
        en: ['Sales of office furniture.', 'Prospecting of new customers and commercial negotiations.'],
      },
    },
    {
      company: 'Mimaki Brasil',
      title: { pt: 'Analista Regional Comercial', en: 'Regional Sales Analyst' },
      start: { year: 2014, month: 1 },
      end: { year: 2016, month: 1 },
      location: { pt: 'São Paulo e Região', en: 'São Paulo and region' },
      bullets: {
        pt: [
          'Vendas de equipamentos de comunicação visual nas regiões de MG, BA e ES.',
          'Gestão de distribuidores e acompanhamento de vendas Sell-In e Sell-Out.',
          'Liderança de equipe de 14 vendedores, incluindo recrutamento, treinamento e desenvolvimento.',
          'Acompanhamento de performance e KPIs, além de apresentação de resultados para a diretoria.',
        ],
        en: [
          'Sales of visual communication equipment in the states of MG, BA and ES.',
          'Distributor management and tracking of Sell-In and Sell-Out sales.',
          'Leadership of a team of 14 salespeople, including recruitment, training and development.',
          'Performance and KPI tracking, plus presentation of results to the board.',
        ],
      },
    },
    {
      company: 'Seara Alimentos S/A (Marfrig Group)',
      title: { pt: 'Vendedor Externo', en: 'Field Sales Representative' },
      start: { year: 2012, month: 7 },
      end: { year: 2012, month: 12 },
      location: { pt: 'São Paulo e Região', en: 'São Paulo and region' },
      bullets: {
        pt: [
          'Gestão da carteira de clientes e visitas periódicas.',
          'Planejamento semanal e cumprimento de metas estabelecidas.',
          'Prospecção de novos mercados e acompanhamento de frequência de compras dos clientes.',
        ],
        en: [
          'Management of the customer portfolio and periodic visits.',
          'Weekly planning and achievement of set targets.',
          'Prospecting of new markets and tracking of customers’ purchase frequency.',
        ],
      },
    },
    {
      company: 'Sodexo do Brasil Serviço e Comércio',
      title: { pt: 'Estagiário de vendas', en: 'Sales Intern' },
      start: { year: 2009, month: 7 },
      end: { year: 2011, month: 9 },
      location: 'Alphaville, São Paulo',
      bullets: {
        pt: [
          'Gerenciamento de carteira de clientes.',
          'Atendimento completo no ciclo de vendas (Pré-Venda, Venda e Pós-Venda).',
          'Negociações personalizadas com clientes corporativos e realização de vendas de alto volume.',
        ],
        en: [
          'Management of the customer portfolio.',
          'Full service across the sales cycle (pre-sales, sales and after-sales).',
          'Tailored negotiations with corporate customers and high-volume sales.',
        ],
      },
    },
    {
      company: 'Financeira Alfa',
      title: { pt: 'Estagiário de Administração', en: 'Administration Intern' },
      start: { year: 2006, month: 12 },
      end: { year: 2008, month: 12 },
      location: { pt: 'São Paulo e Região', en: 'São Paulo and region' },
      bullets: {
        pt: [
          'Controle de orçamento.',
          'Atualização banco de dados dos fornecedores no sistema SAP.',
          'Análise de documentos para preparação de contratos.',
          'Realização do arquivo mensal das despesas do departamento.',
          'Controle e lançamento no sistema Oracle das notas fiscais para pagamento.',
          'Elaboração de planilhas.',
          'Atendimento a clientes e fornecedores.',
          'Substituição de garantia / Sinistro / Carta de saldo devedor.',
          'Fechamento diário da produção de financiamentos do departamento.',
          'Acompanhamento das pendências de documentos dos operadores.',
          'Inclusão e baixa de gravame no site megadata.',
          'Termo de quitação / Autorização de faturamento / Alteração de vencimento das parcelas.',
          'Confecção de aditivo dos contratos.',
          'Acompanhamento e atribuição de atividades aos motoboys.',
          'Treinamento de novos funcionários.',
        ],
        en: [
          'Budget control.',
          'Updating of the supplier database in the SAP system.',
          'Analysis of documents for contract preparation.',
          'Monthly filing of the department’s expenses.',
          'Control and entry of invoices for payment in the Oracle system.',
          'Preparation of spreadsheets.',
          'Customer and supplier service.',
          'Warranty replacement / Claims / Outstanding balance letters.',
          'Daily closing of the department’s financing production.',
          'Follow-up of operators’ pending documents.',
          'Registration and release of liens on the megadata website.',
          'Payoff statements / Billing authorization / Change of installment due dates.',
          'Preparation of contract addenda.',
          'Monitoring and assignment of tasks to motorcycle couriers.',
          'Training of new employees.',
        ],
      },
    },
  ],

  // Order does not matter: entries are shown newest first (by start date).
  education: [
    {
      institution: 'Australian Pacific College',
      course: 'Project Management',
      start: { year: 2020 },
      end: { year: 2022 },
    },
    {
      institution: 'Australian Pacific College',
      course: 'Marketing & Communication',
      start: { year: 2018 },
      end: { year: 2019 },
    },
    {
      institution: 'ELSIS English Language Schools',
      course: 'General English',
      start: { year: 2016 },
      end: { year: 2017 },
    },
    {
      institution: 'Uninove - Universidade Nove de Julho',
      course: {
        pt: 'Bacharelado em Administração, Administração de Empresas',
        en: 'Bachelor’s Degree in Administration, Business Administration',
      },
      start: { year: 2010, month: 2 },
      end: { year: 2013, month: 12 },
    },
    {
      institution: 'Colégio Rocha Marmo',
      course: {
        pt: 'Ensino Médio e Técnico, Técnico em Informática',
        en: 'High School and Technical Education, Computer Technician',
      },
      start: { year: 2001, month: 1 },
      end: { year: 2003, month: 12 },
    },
  ],

  skills: [
    {
      label: { pt: 'Competências principais', en: 'Core competencies' },
      tags: [
        { label: { pt: 'Proposta comercial', en: 'Commercial proposals' } },
        { label: { pt: 'Gestão de contas', en: 'Account management' } },
        { label: { pt: 'Gerenciamento de metas', en: 'Goal management' } },
        { label: 'B2B' },
        { label: { pt: 'Vendas consultivas', en: 'Consultative selling' } },
        { label: { pt: 'Prospecção', en: 'Prospecting' } },
        { label: { pt: 'Negociação', en: 'Negotiation' } },
      ],
    },
    {
      label: { pt: 'Ferramentas', en: 'Tools' },
      tags: [{ label: 'SAP' }, { label: 'Salesforce' }, { label: 'Oracle' }],
    },
    {
      label: { pt: 'Setores', en: 'Sectors' },
      tags: [{ label: 'Food Service' }, { label: 'Horeca' }],
    },
    {
      label: { pt: 'Idiomas', en: 'Languages' },
      tags: [
        { label: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
        {
          label: { pt: 'Inglês', en: 'English' },
          level: { pt: 'Full Professional', en: 'Full professional' },
        },
      ],
    },
  ],

  contact: {
    email: 'ti_oliveira@hotmail.com',
    linkedin: 'www.linkedin.com/in/tiagodiaso',
  },

  // Replace the PDF in public/ (or change the path). A language without a file uses the other one.
  resume: { pt: '/tiago-dias-resume.pdf' },

  // Cloudflare Web Analytics token. Empty: no analytics script and no request.
  analyticsToken: '',

  seo: {
    // Public address of the deployed site, e.g. 'https://tiagodias.pages.dev'. Makes og:image absolute.
    siteUrl: 'https://linkrjr.github.io/tdias-portifolio',
    title: {
      pt: 'Tiago Dias | Especialista Comercial B2B',
      en: 'Tiago Dias | B2B Sales Specialist',
    },
    description: {
      pt: 'Tiago Dias, especialista comercial com mais de 17 anos de experiência em vendas B2B consultivas, prospecção, gestão de contas e negociação. São Paulo, Brasil.',
      en: 'Tiago Dias, sales specialist with more than 17 years of experience in consultative B2B sales, prospecting, account management and negotiation. São Paulo, Brazil.',
    },
    image: '/og-image.png',
    favicon: '/favicon.svg',
  },

  labels: {
    siteName: 'Tiago Dias',
    skipToContent: { pt: 'Ir para o conteúdo', en: 'Skip to content' },
    mainNavigation: { pt: 'Navegação principal', en: 'Main navigation' },
    backToTop: { pt: 'Tiago Dias, voltar ao topo', en: 'Tiago Dias, back to top' },
    openMenu: { pt: 'Abrir menu', en: 'Open menu' },
    closeMenu: { pt: 'Fechar menu', en: 'Close menu' },
    languageGroup: { pt: 'Idioma', en: 'Language' },
    languageNames: { pt: 'PT', en: 'EN' },
    switchToDark: { pt: 'Mudar para o tema escuro', en: 'Switch to dark theme' },
    switchToLight: { pt: 'Mudar para o tema claro', en: 'Switch to light theme' },
    contactButton: { pt: 'Contato', en: 'Contact' },
    downloadResume: { pt: 'Baixar currículo', en: 'Download résumé' },
    present: { pt: 'Atual', en: 'Present' },
    opensInNewTab: { pt: '(abre em nova aba)', en: '(opens in a new tab)' },
    emailLabel: { pt: 'E-mail', en: 'Email' },
    linkedinLabel: 'LinkedIn',
    months: {
      pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
      en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    // {year} and {name} are replaced.
    footer: '© {year} {name}',
    nav: {
      about: { pt: 'Sobre', en: 'About' },
      experience: { pt: 'Experiência', en: 'Experience' },
      education: { pt: 'Formação', en: 'Education' },
      skills: { pt: 'Competências', en: 'Skills' },
      contact: { pt: 'Contato', en: 'Contact' },
    },
    headings: {
      about: { pt: 'Sobre', en: 'About' },
      experience: { pt: 'Experiência', en: 'Experience' },
      education: { pt: 'Formação acadêmica', en: 'Education' },
      skills: { pt: 'Competências', en: 'Skills' },
      contact: { pt: 'Vamos conversar', en: 'Let’s talk' },
    },
  },
}
