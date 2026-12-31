import type { EducationEntry } from "./timeline";

export type Formacao = EducationEntry;

export const formacao: Formacao[] = [
  {
    id: 0,
    startDate: 2025,
    endDate: 2027,
    isCurrent: true,
    institution: "FIAP",
    logo: "/assets/logos/fiap.png",
    website:
      "https://www.fiap.com.br/graduacao/tecnologo/analise-e-desenvolvimento-de-sistemas/",
    linkedin: "https://www.linkedin.com/school/fiap",
    title: "Análise e Desenvolvimento de Sistemas",

    level: "Tecnólogo",
    status: "in_progress",
    modality: "EAD",

    impactStatement:
      "Formação em desenvolvimento de software, dados e tecnologias digitais, com aprendizado aplicado em projetos, desafios corporativos e soluções multidisciplinares.",

    journey: [
      {
        image: "/assets/trajetoria/fiap/fiap-polo.png",
        title: "Desenvolvimento de Software",
        category: "knowledge",
        description:
          "Lógica de programação, orientação a objetos e construção de aplicações web e mobile, do front-end ao back-end.",
      },
      {
        image: "/assets/trajetoria/fiap/fiap-you-will-rock.jpg",
        title: "Dados e Banco de Dados",
        category: "knowledge",
        description:
          "Modelagem relacional, SQL e persistência de dados para estruturar informações e dar suporte às aplicações.",
      },
      {
        image: "/assets/trajetoria/fiap/fiap-challenges.png",
        title: "Challenges Corporativos",
        category: "challenge",
        description:
          "Soluções para desafios da CarePlus e LetsSign, incluindo protótipo gamificado para redução de no-show e aplicativo Android de assinatura digital.",
      },
      {
        image: "/assets/trajetoria/fiap/fiap-next.png",
        title: "FIAP Next",
        category: "experience",
        description:
          "Participação em evento acadêmico de tecnologia e inovação, ampliando o contato com tendências, mercado e desenvolvimento profissional.",
      },
      {
        image: "/assets/trajetoria/fiap/fiap-global-solution.png",
        title: "Global Solution",
        category: "experience",
        description:
          "Desenvolvimento colaborativo de soluções multidisciplinares, da identificação de problemas à prototipação e apresentação de propostas.",
      },
    ],

    skills: [
      "Desenvolvimento Web",
      "Desenvolvimento Mobile",
      "Banco de Dados & SQL",
      "APIs REST",
      "Engenharia de Software",
      "Metodologias Ágeis",
    ],

    topics: [
      "Lógica e Programação",
      "Desenvolvimento Full Stack",
      "Desenvolvimento Mobile",
      "Modelagem de Dados",
      "SQL e Bancos de Dados",
      "APIs e Integração",
      "Engenharia de Software",
      "Prototipação UI/UX",
      "Metodologias Ágeis",
    ],

    highlights: [
      "Challenge CarePlus: solução gamificada para redução de no-show",
      "Challenge LetsSign: aplicativo Android de assinatura digital",
      "Participação no Global Solution e FIAP Next",
    ],
  },

  {
    id: 1,
    startDate: 2025,
    endDate: 2025,
    isCurrent: false,
    institution: "SENAI",
    logo: "/assets/logos/senai.jpg",
    linkedin: "https://www.linkedin.com/school/senaisp/",
    website: "https://www.sp.senai.br/",
    title: "Assistente Administrativo",
    level: "Profissionalizante",
    status: "completed",
    modality: "Presencial",
    impactStatement:
      "Formação profissionalizante realizada durante o programa de Jovem Aprendiz, com conhecimentos em administração, recursos humanos, contabilidade, logística e gestão de processos.",
    journey: [
      {
        image: "/assets/trajetoria/senai/senai-boituva.jpg",
        title: "Formação em Assistente Administrativo",
        description:
          "Formação profissional voltada à compreensão das rotinas administrativas e dos processos organizacionais, abrangendo áreas como administração, recursos humanos, contabilidade e logística.",
      },
      {
        image: "/assets/trajetoria/senai/administracao-senai.jpeg",
        title: "Administração, RH e Contabilidade",
        description:
          "Estudo de rotinas administrativas, estrutura organizacional, fundamentos contábeis, departamento pessoal e processos de gestão.",
      },
      {
        image: "/assets/trajetoria/senai/logistica-estoques.jpeg",
        title: "Logística e Gestão de Estoques",
        description:
          "Aprendizado sobre controle de materiais, Curva ABC, FIFO e FEFO, organização de estoques e fundamentos dos processos logísticos.",
      },
      {
        image: "/assets/trajetoria/senai/qualidade-melhoria.png",
        title: "Qualidade e Melhoria Contínua",
        description:
          "Conhecimento de ferramentas como PDCA, 5W2H, 5S, Kaizen e Diagrama de Ishikawa para análise, padronização e melhoria de processos.",
      },
      {
        image: "/assets/trajetoria/senai/projeto-empresa.jpeg",
        title: "Projeto Integrador: Criação de Empresa",
        description:
          "Planejamento e estruturação de uma empresa fictícia, envolvendo concepção do negócio, simulação de formalização, identidade visual, materiais de marketing e desenvolvimento de site.",
      },
    ],
    skills: [
      "Processos Administrativos",
      "Recursos Humanos",
      "Contabilidade Básica",
      "Logística e Estoques",
      "Gestão da Qualidade",
      "Melhoria Contínua",
      "Excel",
      "Comunicação Empresarial",
    ],
    topics: [
      "Administração Geral",
      "Recursos Humanos",
      "Contabilidade",
      "Logística",
      "Gestão de Estoques",
      "Gestão da Qualidade",
      "Empreendedorismo",
      "Marketing",
      "Comunicação Empresarial",
      "Excel e Pacote Office",
    ],
  },
  {
    id: 2,
    startDate: 2022,
    endDate: 2024,
    isCurrent: false,
    institution: "IFSP",
    logo: "/assets/logos/ifsp.jpg",
    linkedin: "https://www.linkedin.com/school/ifspoficial",
    website: "https://btv.ifsp.edu.br/",
    title: "Técnico em Redes de Computadores",

    level: "Ensino Médio Técnico",
    status: "completed",
    modality: "Presencial",

    impactStatement:
      "Base técnica sólida em infraestrutura de redes, lógica de programação e pesquisa científica aplicada.",

    journey: [
      {
        image: "/assets/trajetoria/ifsp_boituva.png",
        title: "Infraestrutura e Protocolos de Rede",
        category: "knowledge",
        description:
          "Arquitetura de redes, TCP/IP, subnetting IPv4, DNS, DHCP, VLANs e roteamento, com simulação e configuração prática de topologias no Cisco Packet Tracer.",
        technologies: [
          "TCP/IP",
          "IPv4",
          "DNS",
          "DHCP",
          "VLAN",
          "Cisco Packet Tracer",
        ],
      },
      {
        image: "/assets/trajetoria/rede.jpg",
        title: "Prática em Laboratório e Diagnóstico",
        category: "experience",
        description:
          "Atuação prática com cabeamento estruturado, crimpagem, montagem de infraestrutura física e diagnóstico de falhas de conectividade em laboratório.",
      },
      {
        image: "/assets/trajetoria/portas_abertas_ifsp.png",
        title: "Programação e Projetos Práticos",
        category: "experience",
        description:
          "Desenvolvimento de lógica, projetos web/Canvas e demonstração prática de soluções tecnológicas para o público em eventos do campus.",
      },
      {
        image: "/assets/trajetoria/artigo_ifsp.png",
        title: "Publicação Científica e Monitoria",
        category: "research",
        description:
          "Coautor de artigo sobre plataforma colaborativa para EAD publicado na Revista Perspectiva (Fatec Itapetininga, v. 13, n. 26, 2024) e monitor expositor na SNCT.",
      },
    ],

    skills: [
      "Redes de Computadores",
      "TCP/IP",
      "Cisco Packet Tracer",
      "Infraestrutura de TI",
      "Programação",
      "Comunicação Técnica",
    ],

    topics: [
      "Arquitetura de Redes",
      "Protocolos TCP/IP",
      "Endereçamento IPv4",
      "Administração de Redes",
      "Infraestrutura de TI",
      "Lógica de Programação",
      "Banco de Dados",
    ],

    highlights: [
      "Artigo publicado na Revista Perspectiva (2024)",
      "Monitor e expositor na Semana Nacional de Ciência e Tecnologia (SNCT)",
    ],
  },
];
