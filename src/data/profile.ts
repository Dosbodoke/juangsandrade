import type { ImageMetadata } from "astro";
import type { Localized } from "../i18n/ui";
import ecotrakLogo from "../assets/logos/ecotrak.png";
import totvsLogo from "../assets/logos/totvs.png";
import certiLogo from "../assets/logos/certi.png";
import santuuLogo from "../assets/logos/santuu.png";
import iesbLogo from "../assets/logos/iesb.png";

export const profile = {
  name: "Juan Andrade",
  handle: "juangsandrade",
  role: { en: "Software engineer", pt: "Engenheiro de software" } satisfies Localized,
  location: { en: "Brasília, Brazil", pt: "Brasília, Brasil" } satisfies Localized,
  tagline: {
    en: "A self-taught software engineer from Brazil, fascinated by building high-quality software and, lately, by making things move.",
    pt: "Engenheiro de software autodidata do Brasil, fascinado por construir software de qualidade e, ultimamente, por fazer as coisas se moverem.",
  } satisfies Localized,
  links: [
    { label: "GitHub", href: "https://github.com/Dosbodoke" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/juangsandrade/" },
    { label: "X", href: "https://x.com/bodok0" },
    { label: "YouTube", href: "https://www.youtube.com/@bodok" },
  ],
  toolbox: [
    "TypeScript",
    "React",
    "React Native",
    "Next.js",
    "Python",
    "Go",
    "Postgres",
    "Supabase",
    "Kafka",
    "RabbitMQ",
    "Docker",
    "Linux",
    "Tailwind",
    "Figma",
    "After Effects",
  ],
};

export type Job = {
  company: string;
  logo?: ImageMetadata;
  role: Localized;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", omitted while it's the current job */
  end?: string;
  summary: Localized;
  highlights: Localized[];
  stack: string[];
};

// Newest first. Source: LinkedIn profile export, December 2026.
export const experience: Job[] = [
  {
    company: "Ecotrak",
    logo: ecotrakLogo,
    role: { en: "Full Stack Engineer", pt: "Engenheiro Full Stack" },
    start: "2026-04",
    summary: {
      en: "Facility and asset management software for multi-site restaurant and retail operators. I work on the web dashboard, mostly frontend with regular backend work, shipping features across work orders, inventory, dispatch, purchase orders and budgets.",
      pt: "Software de gestão de facilities e ativos para redes de restaurantes e varejo. Trabalho no dashboard web, principalmente no front-end e com frequência no back-end, entregando funcionalidades de ordens de serviço, estoque, despacho, pedidos de compra e orçamentos.",
    },
    highlights: [
      {
        en: "Audited the frontend for technical debt and turned the findings into a 53-ticket program covering forms, tables, data fetching and error handling. I write the tickets and review the work, and five other engineers build from them.",
        pt: "Auditei o front-end em busca de dívida técnica e transformei o resultado em um programa de 53 tickets cobrindo formulários, tabelas, busca de dados e tratamento de erros. Eu escrevo os tickets e reviso as entregas, e outros cinco engenheiros trabalham a partir deles.",
      },
      {
        en: "Built the shared form and table components the dashboard now standardizes on, and migrated the first 13 legacy forms onto them.",
        pt: "Criei os componentes compartilhados de formulário e tabela que viraram o padrão do dashboard, e migrei os primeiros 13 formulários legados para eles.",
      },
      {
        en: "Shipped AI troubleshooting inside the service request flow, including photo processing, and replaced the previous chat integration with MCP.",
        pt: "Entreguei um assistente de troubleshooting com IA dentro do fluxo de chamados, incluindo processamento de fotos, e substituí a integração de chat anterior por MCP.",
      },
      {
        en: "Rebuilt the global error boundary so production crashes are logged with enough context to debug, before a user has to report them.",
        pt: "Reconstruí o error boundary global para que falhas em produção sejam registradas com contexto suficiente para depurar, antes que um usuário precise reportar.",
      },
      {
        en: "Moved the build from the unmaintained Create React App to Vite, and removed deprecated and broken dependencies.",
        pt: "Migrei o build do Create React App, que não é mais mantido, para o Vite, e removi dependências obsoletas e quebradas.",
      },
      {
        en: "Fixed production bugs users hit every day: broken list pagination, tables losing their position on back navigation, and stale cache after edits.",
        pt: "Corrigi bugs de produção que afetavam usuários todos os dias: paginação de listas quebrada, tabelas perdendo a posição ao voltar de página e cache desatualizado após edições.",
      },
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "MUI", "Vite", "Luxon"],
  },
  {
    company: "TOTVS",
    logo: totvsLogo,
    role: { en: "Software Engineer, Growth", pt: "Engenheiro de Software, Growth" },
    start: "2025-11",
    end: "2026-02",
    summary: {
      en: "On the Growth team, working on the design system infrastructure shared across TOTVS products.",
      pt: "No time de Growth, trabalhando na infraestrutura de design system compartilhada entre os produtos da TOTVS.",
    },
    highlights: [
      {
        en: "Updated the Tangram Design System to keep the interface consistent across multiple products.",
        pt: "Atualizei o Tangram Design System para manter a interface consistente entre vários produtos.",
      },
      {
        en: "Wrote and maintained unit test suites so releases shipped without regressions in a high-scale environment.",
        pt: "Escrevi e mantive suítes de testes unitários para que as entregas saíssem sem regressões em um ambiente de alta escala.",
      },
    ],
    stack: [],
  },
  {
    company: "Instituto CERTI",
    logo: certiLogo,
    role: { en: "Software Engineer", pt: "Engenheiro de Software" },
    start: "2021-12",
    end: "2025-10",
    summary: {
      en: "Research and development at Instituto CERTI Sapientia, mostly on systems that sit between hardware and the people operating it.",
      pt: "Pesquisa e desenvolvimento no Instituto CERTI Sapientia, principalmente em sistemas que ficam entre o hardware e as pessoas que o operam.",
    },
    highlights: [
      {
        en: "Architected event-driven systems for IoT and video processing with RabbitMQ, MQTT and Docker, handling high-throughput data and significantly reducing network overhead.",
        pt: "Arquitetei sistemas orientados a eventos para IoT e processamento de vídeo com RabbitMQ, MQTT e Docker, lidando com alto volume de dados e reduzindo bastante o tráfego de rede.",
      },
      {
        en: "Built a backend that works as a hardware abstraction layer, talking to devices over SNMP, MQTT and Modbus and exposing them to a React frontend through GraphQL.",
        pt: "Construí um back-end que funciona como camada de abstração de hardware, conversando com dispositivos via SNMP, MQTT e Modbus e expondo tudo para um front-end React via GraphQL.",
      },
      {
        en: "Wrote the technical documentation in English.",
        pt: "Escrevi a documentação técnica em inglês.",
      },
    ],
    stack: ["Node.js", "React", "GraphQL", "RabbitMQ", "MQTT", "Docker", "SNMP", "Modbus"],
  },
  {
    company: "Santuu",
    logo: santuuLogo,
    role: { en: "Full-stack Developer", pt: "Desenvolvedor Full-stack" },
    start: "2021-06",
    end: "2021-10",
    summary: {
      en: "A bike insurance company operating in major Brazilian cities like São Paulo, Rio de Janeiro and Brasília. Remote.",
      pt: "Uma empresa de seguros para bicicletas presente em grandes capitais como São Paulo, Rio de Janeiro e Brasília. Remoto.",
    },
    highlights: [
      {
        en: "Refactored and maintained the Django platform end to end, from the REST API down to the hand-written CSS.",
        pt: "Refatorei e mantive a plataforma em Django de ponta a ponta, da API REST até o CSS escrito à mão.",
      },
    ],
    stack: ["Python", "Django", "REST", "CSS"],
  },
];

export const yearsOfExperience = "5+";

export type Education = {
  school: string;
  logo?: ImageMetadata;
  degree: Localized;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", expected graduation */
  end: string;
};

export const education: Education[] = [
  {
    school: "IESB",
    logo: iesbLogo,
    degree: {
      en: "Bachelor of Engineering, Computer Software Engineering",
      pt: "Bacharelado em Engenharia de Software",
    },
    start: "2024-09",
    end: "2028-11",
  },
];

export type Certification = {
  name: string;
  detail?: string;
};

export const certifications: Certification[] = [
  { name: "EF SET English Certificate", detail: "C1 Proficient · 70/100" },
  { name: "Build an Apache Kafka® Event Streaming Pipeline" },
  { name: "Apache Kafka Fundamentals" },
  { name: "AlgoExpert" },
  { name: "Python (Basic)" },
];
