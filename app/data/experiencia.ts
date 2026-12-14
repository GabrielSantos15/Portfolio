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
    website: "https://brconecta.com.br/",
    linkedin: "https://www.linkedin.com/company/br-conecta/",
    logo: "/assets/logos/br_conecta.png",

    impactStatement:
      "Atuação no desenvolvimento de soluções digitais, aplicações web e mobile e integração de sistemas, participando da implementação e evolução de funcionalidades.",

    journey: [
      {
        image: "/assets/trajetoria/br-logo.png",
        title: "Desenvolvimento de Aplicações",
        category: "experience",
        description:
          "Desenvolvimento e manutenção de aplicações web e mobile, participando da implementação de funcionalidades, evolução de sistemas e construção de soluções alinhadas às necessidades dos clientes.",
        technologies: [
          "Desenvolvimento Web",
          "Desenvolvimento Mobile",
          "JavaScript",
          "React",
        ],
      },
      {
        image: "/assets/trajetoria/desenvolvimento_web.png",
        title: "Integração e Dados",
        category: "knowledge",
        description:
          "Integração entre interfaces e serviços de back-end por meio de APIs REST, além da realização de consultas, validação e manipulação de dados em banco para garantir a consistência e integridade das informações.",
        technologies: [
          "APIs REST",
          "SQL",
          "Banco de Dados",
          "Integração de Sistemas",
        ],
      },
      {
        image: "/assets/trajetoria/ia_desenvolvimento.png",
        title: "IA Aplicada ao Desenvolvimento",
        category: "experience",
        description:
          "Utilização de ferramentas de inteligência artificial, como Claude, no fluxo de desenvolvimento para apoiar a implementação de funcionalidades, refatoração de código, investigação técnica e resolução de bugs.",
        technologies: [
          "Claude",
          "IA Generativa",
          "Engenharia de Software",
          "Refatoração",
        ],
      },
    ],

    skills: [
      "Desenvolvimento Web",
      "Desenvolvimento Mobile",
      "APIs REST",
      "SQL",
      "Banco de Dados",
      "Integração de Sistemas",
      "IA Generativa",
      "Refatoração de Código",
    ],
  },

  {
    id: 0,
    startDate: 2025,
    endDate: 2025,
    isCurrent: false,
    institution: "Grupo Petrópolis",
    title: "Jovem Aprendiz em Governança de TI",
    employmentType: "Aprendiz",
    website: "https://www.grupopetropolis.com.br/",
    linkedin:
      "https://www.linkedin.com/company/grupopetropolis/posts/?feedView=all",
    logo: "/assets/logos/grupo_petropolis.jpg",

    impactStatement:
      "Experiência em Governança de TI em um dos maiores grupos cervejeiros do Brasil, com atuação em inteligência de dados, automação de processos, gestão de indicadores e documentação corporativa.",

    journey: [
      {
        image: "/assets/trajetoria/temp.jpg",
        title: "Governança e Processos de TI",
        category: "experience",
        description:
          "Atuação no acompanhamento de processos de Governança de TI, com produção de documentação técnica, elaboração de comunicados internos e apoio à padronização de informações e processos corporativos.",
        technologies: [
          "Governança de TI",
          "Documentação Técnica",
          "Gestão de Processos",
        ],
      },
      {
        image: "/assets/trajetoria/automacao_bi.png",
        title: "Business Intelligence e Automação",
        category: "experience",
        description:
          "Desenvolvimento de dashboards em Power BI, utilizando consultas SQL para acompanhamento de indicadores e monitoramento de informações operacionais. Criação de fluxos no Power Automate para automatizar notificações e ampliar a visibilidade dos dados.",
        technologies: ["Power BI", "SQL", "Power Automate", "Dashboards"],
      },
      {
        image: "/assets/trajetoria/inova_gp.png",
        title: "Reconhecimento no InovaGP",
        category: "achievement",
        description:
          "Projeto de monitoramento de normativos de TI reconhecido entre os Top 5 do programa interno de inovação InovaGP. A solução integrou Power BI, Power Automate e SoftExpert para acompanhar prazos e automatizar notificações relacionadas aos documentos normativos.",
        technologies: [
          "Power BI",
          "Power Automate",
          "SoftExpert",
          "Automação de Processos",
        ],
      },
      {
        image: "/assets/trajetoria/ferramentas_gp.png",
        title: "Comunicação Corporativa de TI",
        category: "experience",
        description:
          "Produção de comunicados internos, documentação e materiais de orientação relacionados à TI, traduzindo informações técnicas em conteúdos claros e acessíveis para diferentes públicos da organização, apoiando o alinhamento entre a área de tecnologia e as demais áreas do negócio.",
        technologies: [
          "Comunicação Corporativa",
          "Documentação Técnica",
          "Comunicação com Stakeholders",
          "TI e Negócios",
        ],
      },
      {
        image: "/assets/trajetoria/ferramentas_gp.png",
        title: "ITSM e Indicadores Operacionais",
        category: "experience",
        description:
          "Apoio ao acompanhamento de processos de ITSM por meio do ServiceNow, com monitoramento de chamados, elaboração de relatórios e indicadores operacionais, contribuindo para a visibilidade e organização das demandas de TI.",
        technologies: ["ServiceNow", "ITSM", "Indicadores", "Relatórios"],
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
      "Documentação Técnica",
      "Análise de Indicadores",
    ],

    highlights: [
      "Top 5 projetos de inovação no programa InovaGP",
      "Desenvolvimento de solução de monitoramento automatizado de normativos de TI",
    ],
  },
];
