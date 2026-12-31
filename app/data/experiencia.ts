import type { ExperienceEntry } from "./timeline";

export type Experiencia = ExperienceEntry;

export const experience: Experiencia[] = [
  {
    id: 2,
    startDate: 2026,
    isCurrent: true,
    institution: "BR Conecta",
    title: "Desenvolvedor de Software Júnior",
    employmentType: "CLT",
    linkedin: "https://www.linkedin.com/company/brconecta/",
    logo: "/assets/logos/brc.png",

    impactStatement:
      "Atuação no desenvolvimento e manutenção de aplicações web e mobile, integração de sistemas e implementação de funcionalidades, utilizando ferramentas de IA como apoio ao ciclo de desenvolvimento.",

    journey: [
      {
        image: "/assets/trajetoria/brc/brc-logo.png",
        title: "Desenvolvimento de Aplicações",
        category: "experience",
        description:
          "Desenvolvimento e manutenção de aplicações web e mobile, com implementação de funcionalidades, ajustes em interfaces e evolução de sistemas conforme as necessidades dos projetos.",
        technologies: [
          "Desenvolvimento Web",
          "Desenvolvimento Mobile",
          "JavaScript",
          "React",
        ],
      },
      {
        image: "/assets/trajetoria/brc/integracao-sistemas.png",
        title: "APIs e Integração de Dados",
        category: "experience",
        description:
          "Integração entre interfaces e serviços de back-end por meio de APIs REST, além de consultas, validação e manipulação de dados em banco, contribuindo para a comunicação entre sistemas e a consistência das informações.",
        technologies: [
          "APIs REST",
          "SQL",
          "Banco de Dados",
          "Integração de Sistemas",
        ],
      },
      {
        image: "/assets/trajetoria/brc/ia-desenvolvimento.png",
        title: "IA Aplicada ao Desenvolvimento",
        category: "experience",
        description:
          "Utilização de ferramentas de IA generativa, como Claude, para apoiar a implementação de funcionalidades, refatoração de código, investigação de problemas técnicos e resolução de bugs durante o desenvolvimento.",
        technologies: [
          "Claude",
          "IA Generativa",
          "Engenharia de Software",
          "Refatoração de Código",
        ],
      },
    ],

    skills: [
      "Desenvolvimento Web",
      "Desenvolvimento Mobile",
      "JavaScript",
      "React",
      "APIs REST",
      "SQL",
      "Banco de Dados",
      "Integração de Sistemas",
      "IA Generativa",
    ],
  },

  {
    id: 0,
    startDate: 2025,
    endDate: 2025,
    isCurrent: false,
    institution: "Grupo Petrópolis",
    title: "Aprendiz em Governança de TI",
    employmentType: "Aprendiz",
    website: "https://www.grupopetropolis.com.br/",
    linkedin:
      "https://www.linkedin.com/company/grupopetropolis/posts/?feedView=all",
    logo: "/assets/logos/grupo_petropolis.jpg",

    impactStatement:
      "Atuação em Governança de TI, com experiência em Business Intelligence, automação de processos, gestão de indicadores, ITSM e comunicação corporativa.",

    journey: [
      {
        image: "/assets/trajetoria/grupo_petropolis/gp-produtos.jpeg",
        // image: "/assets/trajetoria/grupo_petropolis/grupo_petropolis.png",
        title: "Governança e Gestão de TI",
        category: "experience",
        description:
          "Acompanhamento de processos de Governança de TI, gestão de demandas via ServiceNow, documentação técnica e apoio à organização e padronização de processos corporativos.",
        technologies: [
          "Governança de TI",
          "ServiceNow",
          "ITSM",
          "SharePoint",
          "Documentação Técnica",
        ],
      },
      {
        image: "/assets/trajetoria/grupo_petropolis/business-intelligence.png",
        title: "Business Intelligence e Indicadores",
        category: "experience",
        description:
          "Desenvolvimento de dashboards em Power BI com consultas SQL para acompanhamento de indicadores e monitoramento de informações operacionais, ampliando a visibilidade dos dados para apoiar decisões.",
        technologies: [
          "Power BI",
          "SQL",
          "Excel",
          "Dashboards",
          "Análise de Indicadores",
        ],
      },
      {
        image: "/assets/trajetoria/grupo_petropolis/inova-gp.png",
        title: "Automação e Inovação: InovaGP",
        category: "achievement",
        description:
          "Desenvolvimento de uma solução para monitoramento de normativos de TI, integrando Power BI, Power Automate e SoftExpert para acompanhar prazos, identificar pendências e automatizar notificações. Projeto reconhecido entre os Top 5 do InovaGP.",
        technologies: [
          "Power BI",
          "Power Automate",
          "SoftExpert",
          "Automação de Processos",
          "Integração de Sistemas",
        ],
      },
      {
        image:
          "/assets/trajetoria/grupo_petropolis/comunicacao-corporativa.jpeg",
        title: "Comunicação Corporativa de TI",
        category: "experience",
        description:
          "Produção de comunicados internos, documentação e materiais de orientação, traduzindo informações técnicas em conteúdos claros e acessíveis para diferentes públicos e apoiando a comunicação entre TI e áreas de negócio.",
        technologies: [
          "Comunicação Corporativa",
          "Documentação Técnica",
          "Comunicação com Stakeholders",
          "TI e Negócios",
        ],
      },
    ],

    skills: [
      "Power BI",
      "SQL",
      "Power Automate",
      "Governança de TI",
      "ServiceNow",
      "ITSM",
      "SoftExpert",
      "SharePoint",
      "Documentação Técnica",
      "Análise de Indicadores",
      "Comunicação Corporativa",
    ],

    highlights: [
      "Top 5 projetos de inovação no programa InovaGP",
      "Desenvolvimento de solução de monitoramento automatizado de normativos de TI",
    ],
  },
];
