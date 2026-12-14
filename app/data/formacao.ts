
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
      "Formação em desenvolvimento de software, arquitetura de sistemas e construção de soluções tecnológicas, unindo fundamentos técnicos, prática e inovação.",

    journey: [
      {
        image: "/assets/trajetoria/fiap_polo.jpg",
        title: "Desenvolvimento de Software",
        category: "knowledge",
        description:
          "Estudo de lógica de programação, algoritmos, orientação a objetos e desenvolvimento de aplicações utilizando diferentes linguagens e tecnologias, abrangendo soluções web e mobile.",
        technologies: [
          "Java",
          "Kotlin",
          "JavaScript",
          "TypeScript",
          "Python",
          "React",
          "Next.js",
          "Spring Boot",
          "Node.js",
        ],
      },
      {
        image: "/assets/trajetoria/fiap-next.png",
        title: "Arquitetura e Integração",
        category: "knowledge",
        description:
          "Conhecimentos em bancos de dados relacionais, modelagem de sistemas, APIs REST, integração entre serviços e arquitetura de aplicações, além de práticas de desenvolvimento colaborativo com metodologias ágeis.",
        technologies: [
          "SQL",
          "Oracle",
          "PostgreSQL",
          "APIs REST",
          "Scrum",
        ],
      },
      {
        image: "/assets/trajetoria/fiap_gs.jpg",
        title: "Ecossistema e Inovação",
        category: "experience",
        description:
          "Participação em iniciativas como FIAP Next e Global Solutions, explorando tendências tecnológicas, inovação e desafios multidisciplinares que conectam tecnologia às necessidades do mercado.",
      },
      {
        image: "/assets/trajetoria/fiap_gs.jpg",
        title: "Challenges Corporativos",
        category: "challenge",
        description:
          "Participação em desafios acadêmicos com empresas parceiras, incluindo CarePlus e LetsSign, colaborando na concepção e desenvolvimento de soluções a partir de problemas e requisitos apresentados pelo mercado.",
      },
    ],

    skills: [
      "Desenvolvimento Web",
      "Desenvolvimento Mobile",
      "Orientação a Objetos",
      "Banco de Dados",
      "APIs REST",
      "Integração de Sistemas",
      "Scrum",
    ],

    topics: [
      "Lógica de Programação",
      "Algoritmos",
      "Programação Orientada a Objetos",
      "Desenvolvimento Web",
      "Desenvolvimento Mobile",
      "Arquitetura de Software",
      "Banco de Dados",
      "Engenharia de Software",
      "Metodologias Ágeis",
      "Prototipagem",
    ],

    highlights: [
      "Participação no FIAP Next",
      "Global Solutions",
      "Challenges com CarePlus e LetsSign",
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
      "Formação multidisciplinar em gestão empresarial, processos administrativos, qualidade e logística, desenvolvendo uma visão integrada do funcionamento das organizações.",

    journey: [
      {
        image: "/assets/trajetoria/senai_boituva.jpg",
        title: "Gestão e Administração",
        category: "knowledge",
        description:
          "Fundamentos de administração, organização empresarial, contabilidade e recursos humanos, compreendendo processos organizacionais, gestão de pessoas e rotinas administrativas.",
      },
      {
        image: "/assets/trajetoria/kaizen.png",
        title: "Qualidade e Melhoria Contínua",
        category: "knowledge",
        description:
          "Estudo e aplicação de ferramentas de gestão da qualidade, como PDCA, 5W2H, 5S, Kaizen e Diagrama de Ishikawa, voltadas à identificação de problemas e otimização de processos.",
      },
      {
        image: "/assets/trajetoria/senai_boituva.jpg",
        title: "Logística e Comunicação",
        category: "knowledge",
        description:
          "Conhecimentos em gestão de estoques e processos logísticos, incluindo Curva ABC, FIFO e FEFO, além de comunicação empresarial, ferramentas do pacote Office e organização de informações.",
      },
    ],

    skills: [
      "Administração",
      "Contabilidade",
      "Recursos Humanos",
      "Gestão da Qualidade",
      "PDCA",
      "5W2H",
      "5S",
      "Logística",
      "Excel",
      "Comunicação Empresarial",
    ],

    topics: [
      "Administração Geral",
      "Contabilidade",
      "Recursos Humanos",
      "Gestão da Qualidade",
      "Melhoria Contínua",
      "Logística",
      "Gestão de Estoques",
      "Pacote Office",
      "Comunicação Empresarial",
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
      "Formação técnica integrada ao ensino médio, construindo fundamentos em infraestrutura, redes de computadores, programação e desenvolvimento de projetos tecnológicos.",

    journey: [
      {
        image: "/assets/trajetoria/ifsp_boituva.png",
        title: "Infraestrutura e Redes",
        category: "knowledge",
        description:
          "Estudo de arquitetura de redes, protocolos TCP/IP, endereçamento IPv4, subnetting, DNS, DHCP, VLANs e roteamento, além de práticas de simulação e configuração utilizando Cisco Packet Tracer.",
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
        image: "/assets/trajetoria/ifsp_boituva.png",
        title: "Prática em Laboratório",
        category: "experience",
        description:
          "Experiência prática com infraestrutura física de redes, montagem e crimpagem de cabos, identificação de componentes e atividades de configuração e diagnóstico em ambientes de laboratório.",
      },
      {
        image: "/assets/trajetoria/portas_abertas_ifsp.png",
        title: "Programação e Projetos",
        category: "experience",
        description:
          "Contato com lógica de programação, desenvolvimento de aplicações e integração de conhecimentos técnicos em projetos acadêmicos, incluindo apresentações e demonstrações de soluções.",
      },
      {
        image: "/assets/trajetoria/artigo_ifsp.png",
        title: "Pesquisa e Comunicação",
        category: "research",
        description:
          "Autor de artigo sobre tecnologia e educação, publicado na Revista Perspectiva da Fatec de Itapetininga (v. 13, n. 26, 2024). Participação como monitor e expositor de projetos na Semana Nacional de Ciência e Tecnologia (SNCT).",
      },
    ],

    skills: [
      "Redes de Computadores",
      "TCP/IP",
      "Cisco",
      "Infraestrutura",
      "Programação",
      "Banco de Dados",
      "Desenvolvimento Web",
      "Comunicação Técnica",
    ],

    topics: [
      "Arquitetura de Redes",
      "Protocolos de Comunicação",
      "Endereçamento IP",
      "Administração de Redes",
      "Infraestrutura de TI",
      "Programação",
      "Desenvolvimento Web",
      "Banco de Dados",
      "Sistemas Operacionais",
    ],

    highlights: [
      "Artigo publicado na Revista Perspectiva (2024)",
      "Monitor e expositor na Semana Nacional de Ciência e Tecnologia",
    ],
  },
];
