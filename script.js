window.PORTAL_CONFIG = {
  company: "FACCHINI",
  productName: "Engenharia de Processos",
  department: "Engenharia de Processos",
  openLinksInNewTab: true,
  version: "98.43.0",
  releaseName: "Portal Engenharia de Processos V98.43 · ícone padronizado e lista lateral dos setores do MES",
  updatedAt: "10/11/2026",
  governance: {
    contentOwner: "Engenharia de Processos",
    status: "Em evolução",
    reviewCycle: "Revisão contínua"
  },
  analytics: {
    storageKey: "facchini.engprocessos.analytics.v9"
  },
  healthChecks: {
    enabled: true,
    auto: true,
    timeoutMs: 3500,
    endpoint: "/api/health"
  },
  runtime: {
    backendPort: 8000,
    allowSameOriginBackend: true
  }
};
window.SYSTEMS = [
  {
    id: "gestao-chapas",
    name: "Gestão de Chapas",
    category: "Cadastro & Auditoria",
    description: "Centraliza o cadastro, acompanhamento e auditoria das solicitações de novos códigos de chapas, garantindo rastreabilidade do início à conclusão.",
    url: "http://gestaochapas.facchini.com.br/",
    status: "active",
    statusLabel: "Disponível",
    icon: "layers",
    tone: "red",
    featured: true,
    details: ["Novos códigos", "Rastreabilidade", "Auditoria"]
  },
  {
    id: "guia-diagnostico-teep",
    name: "Guia de Diagnóstico TEEP",
    category: "MES & Desempenho Fabril",
    description: "Apoia o diagnóstico do ambiente TEEP/MES e o acompanhamento do desempenho fabril, com foco em OEE, disponibilidade, ociosidade e eficiência das máquinas.",
    url: "http://172.16.8.218/facchini-guia-de-diagnostico/index.html",
    status: "active",
    statusLabel: "Disponível",
    icon: "factory",
    tone: "slate",
    featured: true,
    details: ["TEEP", "MES", "OEE", "Desempenho"]
  },
  {
    id: "eficiencia-fabril",
    name: "Eficiência Fabril",
    category: "Eficiência & Alocação",
    description: "Compara a necessidade produtiva com a meta diária por tipo de produto e fábrica, usando 85% como referência de eficiência teórica e apoiando decisões sobre empréstimo e redistribuição de colaboradores.",
    url: "",
    status: "planned",
    statusLabel: "Em desenvolvimento",
    icon: "efficiency",
    tone: "amber",
    featured: false,
    details: ["Eficiência teórica 85%", "Meta diária", "Fábrica", "Alocação de pessoas"]
  },
  {
    id: "melhoria-continua",
    name: "Melhoria Contínua",
    category: "Projetos & KPIs",
    description: "Centraliza os KPIs dos projetos de melhoria, acompanha propostas auditadas como aprovadas ou reprovadas e monitora o cumprimento da meta de melhoria por fábrica.",
    url: "",
    status: "planned",
    statusLabel: "Em desenvolvimento",
    icon: "improvement",
    tone: "green",
    featured: false,
    details: ["KPIs de melhoria", "Auditorias", "Aprovadas / Reprovadas", "Meta por fábrica"]
  },
  {
    id: "cronoanalise",
    name: "Cronoanálise",
    category: "Tempos & Métodos",
    description: "Organiza tabelas e visualizações dos tempos de produção por produto e fábrica, detalhando operação por operação do processo produtivo e os tempos de peças, conjuntos e etapas completas.",
    url: "",
    status: "planned",
    statusLabel: "Em desenvolvimento",
    icon: "chrono",
    tone: "cobalt",
    featured: false,
    details: ["Tempos por operação", "Produtos", "Fábricas", "Peças & conjuntos"]
  }
];
window.ORGANIZATION = {
  roles: [
    {
      id: "gerencia",
      level: 1,
      title: "Gerente de Engenharia de Processos",
      group: "Gerente",
      summary: "Define a estratégia, a governança e as prioridades da Engenharia de Processos para todas as fábricas.",
      responsibilities: [
        "Definir diretrizes, prioridades e metas da Engenharia de Processos alinhadas à estratégia industrial.",
        "Governar o portfólio de industrialização, capacidade, produtividade, padronização e melhoria contínua entre as fábricas.",
        "Integrar Produção, PCP, Qualidade, Engenharia, Logística, Tecnologia e demais áreas na tomada de decisão sobre processos industriais.",
        "Aprovar prioridades de recursos, investimentos, riscos e mudanças relevantes de processo com base em capacidade, desempenho e retorno esperado.",
        "Acompanhar indicadores executivos da área e assegurar que ganhos implantados sejam sustentados e replicados quando aplicável."
      ],
      occupants: [
        {
          name: "Ricardo Lucio Lourenco Morais Franco",
          label: "Gerente",
          email: "",
          phone: "",
          location: "Engenharia de Processos",
          focus: "Estratégia industrial, governança da área, prioridades entre fábricas e integração das frentes de Engenharia de Processos."
        }
      ]
    },
    {
      id: "supervisao",
      level: 2,
      parent: "gerencia",
      title: "Supervisor de Engenharia de Processos",
      group: "Supervisor",
      summary: "Converte as diretrizes da gerência em rotina de execução, padrões técnicos, prioridades e acompanhamento das fábricas.",
      responsibilities: [
        "Desdobrar as prioridades da gerência em planos, rotinas, responsáveis, prazos e critérios de entrega.",
        "Coordenar a atuação dos Key Users e Analistas, distribuindo demandas entre fábricas conforme criticidade, capacidade e prazo.",
        "Revisar e acompanhar liberações de pedidos, cadastros, roteiros SAP, tempos, eficiência, projetos e ações de melhoria da área.",
        "Consolidar indicadores, desvios, riscos e backlog, conduzindo fóruns de acompanhamento e escalonamento quando necessário.",
        "Assegurar aderência aos métodos, padrões técnicos, documentação e governança definidos para os processos industriais."
      ],
      occupants: [
        {
          name: "Murilo Ferrari",
          label: "Supervisor",
          email: "",
          phone: "",
          location: "Engenharia de Processos",
          focus: "Gestão da rotina, priorização de demandas, coordenação técnica das fábricas e acompanhamento das entregas."
        }
      ]
    },
    {
      id: "key-user",
      level: 3,
      parent: "supervisao",
      title: "Key User de Engenharia de Processos",
      group: "Key User",
      summary: "Representa as regras de negócio da Engenharia de Processos nos sistemas corporativos, especialmente SAP, e sustenta a padronização funcional entre fábricas.",
      responsibilities: [
        "Traduzir necessidades da Engenharia de Processos em regras funcionais, requisitos, cenários de teste e critérios de aceite nos sistemas corporativos.",
        "Executar e apoiar testes, homologações, implantações e validações de alterações que impactem cadastros, roteiros, pedidos, tempos e fluxos industriais.",
        "Atuar como referência funcional para dúvidas, incidentes, inconsistências de dados e oportunidades de melhoria relacionadas aos sistemas da área.",
        "Padronizar procedimentos de uso, orientar usuários e apoiar treinamentos e disseminação de mudanças nas fábricas.",
        "Conectar Engenharia de Processos e Tecnologia, preservando rastreabilidade, qualidade de dados e aderência às regras de negócio."
      ],
      occupants: [
        {
          name: "Guilherme Nascimento",
          label: "Key User",
          email: "",
          phone: "",
          location: "Engenharia de Processos",
          focus: "Regras funcionais, homologação, suporte aos sistemas e padronização dos processos digitais da área."
        },
        {
          name: "Henrique Batista",
          label: "Key User",
          email: "",
          phone: "",
          location: "Engenharia de Processos",
          focus: "Regras funcionais, homologação, suporte aos sistemas e padronização dos processos digitais da área."
        },
        {
          name: "Victorio Prates",
          label: "Key User",
          email: "",
          phone: "",
          location: "Engenharia de Processos",
          focus: "Regras funcionais, homologação, suporte aos sistemas e padronização dos processos digitais da área."
        },
        {
          name: "Pedro de Nadai",
          label: "Key User",
          email: "",
          phone: "",
          location: "Engenharia de Processos",
          focus: "Regras funcionais, homologação, suporte aos sistemas e padronização dos processos digitais da área."
        }
      ]
    },
    {
      id: "analistas-rio-preto-ii",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Rio Preto II",
      group: "Analistas · Rio Preto II",
      summary: "Equipe local responsável por sustentar processos, dados, desempenho, treinamento e melhoria da fábrica Rio Preto II.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Conduzir treinamento ou melhoria contínua conforme a responsabilidade específica de cada integrante da equipe."
      ],
      occupants: [
        { name: "Julia", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Rio Preto II", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Joao", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Rio Preto II", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Arthur", label: "Treinamento", email: "", phone: "", location: "Rio Preto II", focus: "Treinamento e disseminação de padrões e práticas da Engenharia de Processos." },
        { name: "Guilherme", label: "Melhoria", email: "", phone: "", location: "Rio Preto II", focus: "Melhoria contínua, oportunidades de ganho e acompanhamento de ações da fábrica." }
      ]
    },
    {
      id: "analistas-rio-preto-i",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Rio Preto I",
      group: "Analistas · Rio Preto I",
      summary: "Equipe local responsável por sustentar processos, dados, desempenho e melhoria da fábrica Rio Preto I.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Conduzir iniciativas de melhoria contínua conforme a responsabilidade específica de cada integrante da equipe."
      ],
      occupants: [
        { name: "Henrique G.", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Rio Preto I", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Mariana", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Rio Preto I", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Lucas", label: "Melhoria", email: "", phone: "", location: "Rio Preto I", focus: "Melhoria contínua, oportunidades de ganho e acompanhamento de ações da fábrica." }
      ]
    },
    {
      id: "analistas-mirassol",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Mirassol",
      group: "Analistas · Mirassol",
      summary: "Equipe local responsável por sustentar processos, dados, desempenho, treinamento e melhoria da fábrica Mirassol.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Conduzir treinamento ou melhoria contínua conforme a responsabilidade específica de cada integrante da equipe."
      ],
      occupants: [
        { name: "Gustavo", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Mirassol", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Tiago", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Mirassol", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Any", label: "Treinamento", email: "", phone: "", location: "Mirassol", focus: "Treinamento e disseminação de padrões e práticas da Engenharia de Processos." },
        { name: "Matheus", label: "Melhoria", email: "", phone: "", location: "Mirassol", focus: "Melhoria contínua, oportunidades de ganho e acompanhamento de ações da fábrica." }
      ]
    },
    {
      id: "analistas-implementos",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Implementos",
      group: "Analistas · Implementos",
      summary: "Equipe local responsável por sustentar processos, dados, desempenho e melhoria da operação de Implementos.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Conduzir iniciativas de melhoria contínua conforme a responsabilidade específica de cada integrante da equipe."
      ],
      occupants: [
        { name: "Cristovam", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Implementos", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Guilherme M.", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Implementos", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Inês", label: "Melhoria", email: "", phone: "", location: "Implementos", focus: "Melhoria contínua, oportunidades de ganho e acompanhamento de ações da operação." }
      ]
    },
    {
      id: "analistas-votuporanga-4",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Votuporanga 4",
      group: "Analistas · Votuporanga 4",
      summary: "Equipe local responsável por sustentar processos, dados, desempenho e melhoria da fábrica Votuporanga 4.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Conduzir iniciativas de melhoria contínua conforme a responsabilidade específica de cada integrante da equipe."
      ],
      occupants: [
        { name: "Maykon", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Votuporanga 4", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Zoccal", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Votuporanga 4", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Ruan", label: "Melhoria", email: "", phone: "", location: "Votuporanga 4", focus: "Melhoria contínua, oportunidades de ganho e acompanhamento de ações da fábrica." }
      ]
    },
    {
      id: "analistas-roseira",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Roseira",
      group: "Analistas · Roseira",
      summary: "Equipe local responsável por sustentar processos, dados, desempenho e projetos da fábrica Roseira.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Dar suporte técnico às alterações de processo e à implantação dos projetos da fábrica."
      ],
      occupants: [
        { name: "Nathália", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Roseira", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Pedro", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Roseira", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." },
        { name: "Welinton", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Roseira", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." }
      ]
    },
    {
      id: "analistas-industria",
      level: 3,
      parent: "supervisao",
      title: "Analistas — Industria",
      group: "Analistas · Industria",
      summary: "Atuação dedicada às rotinas de processo, dados, eficiência, tempos e projetos da operação Industria.",
      responsibilities: [
        "Executar as rotinas de liberação de pedidos, cadastros, análise de eficiência, gestão de tempos e suporte a projetos conforme a atribuição local.",
        "Realizar levantamentos no chão de fábrica, cronoanálises, validações de método, capacidade e balanceamento quando aplicável.",
        "Manter cadastros, roteiros, tempos e documentação de processo consistentes com a condição produtiva vigente.",
        "Acompanhar indicadores, desvios e planos de ação, apoiando a estabilização dos processos e o atendimento das metas da fábrica.",
        "Dar suporte técnico às alterações de processo e à implantação dos projetos da operação."
      ],
      occupants: [
        { name: "Yuri", label: "Liberação de Pedidos · Cadastros · Eficiência · Tempos · Projetos", email: "", phone: "", location: "Industria", focus: "Liberação de pedidos, cadastros, eficiência, tempos e projetos." }
      ]
    }
  ]
};

window.AREA_RESPONSIBILITIES = [
  {
    id: "metodos",
    index: "01",
    title: "Métodos, Tempos & Cronoanálise",
    text: "Definir métodos de trabalho e tempos padrão confiáveis para operações, peças, conjuntos e produtos das linhas de veículos pesados.",
    icon: "timer",
    details: [
      "Executar cronoanálises por operação e validar tempos observados, normais e padrão conforme o método adotado.",
      "Definir e revisar sequências operacionais, métodos de execução e tempos de referência usados no planejamento e na gestão fabril.",
      "Comparar ciclo, takt time e capacidade para identificar gargalos, esperas, retrabalhos e variações relevantes.",
      "Sustentar estudos de balanceamento de linha e distribuição de carga com dados coletados no chão de fábrica.",
      "Manter rastreabilidade das premissas utilizadas nos tempos e apoiar sua atualização quando houver mudança de produto, processo ou recurso."
    ]
  },
  {
    id: "industrializacao",
    index: "02",
    title: "Industrialização & Roteiros SAP",
    text: "Transformar requisitos de produto em processos produtivos executáveis, com roteiros, recursos, cadastros e parâmetros prontos para a fábrica.",
    icon: "cube",
    details: [
      "Estruturar e revisar roteiros SAP, operações, centros de trabalho, tempos e parâmetros necessários à fabricação.",
      "Preparar processos para novos produtos, alterações de engenharia, ampliações e mudanças de configuração em peças, conjuntos e implementos.",
      "Validar recursos, ferramental, sequência produtiva, documentação e condições de atendimento antes da liberação para produção.",
      "Acompanhar implantação e início de produção, tratando inconsistências até a estabilização do processo.",
      "Garantir coerência entre definição técnica, cadastros, lista técnica, roteiro e condição real do chão de fábrica."
    ]
  },
  {
    id: "capacidade",
    index: "03",
    title: "Capacidade, Layout & Balanceamento",
    text: "Dimensionar capacidade, recursos e arranjos físicos para atender demanda com fluxo seguro, estável e produtivo.",
    icon: "layout",
    details: [
      "Avaliar carga versus capacidade por recurso, operação, linha e fábrica, destacando restrições e riscos de atendimento.",
      "Desenvolver e validar balanceamentos considerando takt time, tempos padrão, mão de obra, equipamentos e mix produtivo.",
      "Propor layouts e fluxos que reduzam movimentação, cruzamentos, estoques intermediários e perdas de produtividade.",
      "Simular impactos de mudanças de volume, produto, sequência e alocação de recursos antes da implantação.",
      "Suportar decisões de expansão, redistribuição e priorização operacional com base em dados de capacidade."
    ]
  },
  {
    id: "desempenho",
    index: "04",
    title: "Eficiência & Desempenho Fabril",
    text: "Medir o desempenho real das fábricas e converter perdas de disponibilidade, eficiência e produtividade em ações objetivas.",
    icon: "chart",
    details: [
      "Acompanhar eficiência, OEE, disponibilidade, produtividade, ociosidade, cumprimento de meta e demais indicadores definidos pela área.",
      "Estratificar perdas por fábrica, linha, produto, operação e recurso para direcionar tratativas com maior impacto.",
      "Comparar desempenho real com tempos padrão, capacidade e metas para detectar desvios de processo.",
      "Conectar indicadores a planos de ação, responsáveis e prazos, acompanhando a recuperação do desempenho.",
      "Disponibilizar leituras executivas consistentes para suportar decisões de gestão e priorização."
    ]
  },
  {
    id: "melhoria",
    index: "05",
    title: "Melhoria Contínua & Projetos",
    text: "Estruturar projetos que eliminem desperdícios, reduzam variabilidade e aumentem produtividade, qualidade e estabilidade operacional.",
    icon: "spark",
    details: [
      "Priorizar oportunidades de melhoria com base em impacto, recorrência, esforço, risco e retorno esperado.",
      "Conduzir análises de causa, definição de contramedidas, testes e validação dos ganhos obtidos.",
      "Acompanhar projetos por fábrica com responsáveis, prazo, benefício esperado, status e evidência de resultado.",
      "Avaliar aderência das ações implantadas e evitar perda do ganho por ausência de padronização ou acompanhamento.",
      "Disseminar práticas bem-sucedidas entre fábricas quando houver aplicabilidade técnica e operacional."
    ]
  },
  {
    id: "padronizacao",
    index: "06",
    title: "Padronização & Cadastros",
    text: "Assegurar que padrões, cadastros, roteiros, instruções e parâmetros representem de forma clara e auditável o processo produtivo vigente.",
    icon: "file",
    details: [
      "Manter cadastros de processo, roteiros, tempos, operações e documentos coerentes com a condição liberada para fabricação.",
      "Controlar revisão e rastreabilidade das informações críticas utilizadas por Produção, PCP, Qualidade e áreas de apoio.",
      "Padronizar critérios de cadastro e documentação para reduzir variações entre produtos, linhas e fábricas.",
      "Apoiar auditorias e verificações de aderência, tratando divergências entre sistema, documento e execução real.",
      "Garantir que alterações de processo sejam refletidas nos registros antes de se tornarem referência operacional."
    ]
  },
  {
    id: "dados",
    index: "07",
    title: "Dados, Sistemas & Key User",
    text: "Sustentar a confiabilidade dos dados e representar as regras de negócio da Engenharia de Processos nos sistemas corporativos.",
    icon: "database",
    details: [
      "Estruturar bases, indicadores e aplicações que apoiem cronoanálise, eficiência, cadastros, projetos e gestão da rotina.",
      "Atuar funcionalmente sobre SAP e demais sistemas da área, conduzindo requisitos, testes, homologações e suporte de negócio.",
      "Validar consistência e rastreabilidade dos dados utilizados em estudos, dashboards e decisões operacionais.",
      "Integrar Engenharia de Processos e Tecnologia na evolução de fluxos, automações e soluções digitais.",
      "Padronizar uso dos sistemas e apoiar usuários para reduzir erros de operação e divergências de informação."
    ]
  },
  {
    id: "suporte",
    index: "08",
    title: "Treinamento & Suporte à Operação",
    text: "Garantir que alterações de processo sejam compreendidas, aplicadas e sustentadas pelas equipes que executam a fabricação.",
    icon: "support",
    details: [
      "Treinar usuários e equipes operacionais em novos métodos, padrões, cadastros, sistemas e alterações de processo.",
      "Apoiar a fábrica na solução de dúvidas, desvios e inconsistências que comprometam fluxo, tempo, qualidade ou produtividade.",
      "Atuar como elo técnico entre chão de fábrica, Engenharia de Processos e áreas parceiras na estabilização de mudanças.",
      "Registrar recorrências e transformar ocorrências operacionais em ações de padronização, treinamento ou melhoria.",
      "Verificar entendimento e aderência após implantação para reduzir retorno a práticas anteriores ou execução fora do padrão."
    ]
  }
];
window.PROCESS_FLOW = {
  steps: [
    {
      id: "demanda",
      number: "01",
      phase: "Entrada",
      title: "Demanda & Priorização",
      summary: "Registrar a necessidade, definir criticidade e direcionar a demanda para a fábrica e frente responsáveis.",
      objective: "Converter solicitações, desvios e oportunidades em demandas rastreáveis, priorizadas e vinculadas ao impacto industrial.",
      inputs: ["Solicitação da fábrica", "Novo produto ou alteração", "Indicador fora da meta", "Necessidade de cadastro ou liberação", "Oportunidade de melhoria"],
      activities: ["Registrar demanda", "Definir escopo inicial", "Classificar criticidade e prazo", "Identificar fábrica e áreas envolvidas", "Definir responsável pela condução"],
      outputs: ["Demanda formalizada", "Prioridade definida", "Responsável identificado", "Critério inicial de atendimento"],
      roles: ["Gerente", "Supervisor", "Key Users", "Analistas"],
      systems: ["gestao-chapas", "melhoria-continua"]
    },
    {
      id: "diagnostico",
      number: "02",
      phase: "Entendimento",
      title: "Diagnóstico no Processo",
      summary: "Entender a condição real no chão de fábrica antes de alterar método, cadastro, tempo ou capacidade.",
      objective: "Construir uma linha de base factual do processo, das perdas e das restrições que explicam a necessidade de intervenção.",
      inputs: ["Demanda priorizada", "Dados de produção", "Roteiros e cadastros atuais", "Tempos e indicadores", "Histórico de ocorrências"],
      activities: ["Ir ao gemba", "Observar método e fluxo", "Coletar tempos e dados", "Comparar sistema versus processo real", "Analisar causas, gargalos e restrições"],
      outputs: ["Diagnóstico estruturado", "Linha de base", "Causas e restrições priorizadas", "Dados validados para o estudo"],
      roles: ["Analistas", "Key Users"],
      systems: ["guia-diagnostico-teep", "cronoanalise", "eficiencia-fabril"]
    },
    {
      id: "estudo",
      number: "03",
      phase: "Engenharia",
      title: "Estudo & Definição do Processo",
      summary: "Dimensionar método, tempo, capacidade, balanceamento, layout e parâmetros necessários à solução.",
      objective: "Desenvolver uma condição futura tecnicamente viável, mensurável e compatível com demanda, recursos e regras de fabricação.",
      inputs: ["Diagnóstico", "Tempos coletados", "Demanda e mix", "Requisitos de produto", "Restrições de recurso e layout"],
      activities: ["Cronoanálise", "Cálculo de capacidade", "Balanceamento por takt time", "Definição de método e layout", "Definição de roteiro e parâmetros SAP"],
      outputs: ["Processo proposto", "Tempos e capacidade definidos", "Balanceamento validado", "Parâmetros e cadastros requeridos", "Estimativa de ganho"],
      roles: ["Analistas", "Key Users", "Supervisor"],
      systems: ["cronoanalise", "eficiencia-fabril"]
    },
    {
      id: "validacao",
      number: "04",
      phase: "Decisão",
      title: "Validação Técnica & Liberação",
      summary: "Validar solução, riscos, cadastros e condições necessárias antes da liberação para uso produtivo.",
      objective: "Garantir que método, tempos, cadastros, roteiro, recursos e responsabilidades estejam consistentes antes da implantação.",
      inputs: ["Processo proposto", "Roteiros e cadastros", "Estimativa de ganho", "Riscos", "Necessidade de recursos"],
      activities: ["Revisar tecnicamente a solução", "Homologar cadastros e regras funcionais", "Validar com fábrica e áreas parceiras", "Definir responsáveis e critérios de sucesso", "Liberar pedidos ou parâmetros aplicáveis"],
      outputs: ["Solução validada", "Cadastros e roteiros aprovados", "Plano de implantação", "Critérios de sucesso", "Liberação para execução"],
      roles: ["Supervisor", "Key Users", "Analistas", "Áreas parceiras"],
      systems: ["gestao-chapas", "melhoria-continua"]
    },
    {
      id: "implantacao",
      number: "05",
      phase: "Execução",
      title: "Implantação & Treinamento",
      summary: "Aplicar a condição aprovada, orientar os envolvidos e acompanhar a partida no ambiente produtivo.",
      objective: "Implantar a mudança com controle, entendimento dos usuários e mínima ruptura da produção.",
      inputs: ["Plano aprovado", "Cadastros liberados", "Roteiros e tempos definidos", "Recursos disponíveis", "Padrões de trabalho"],
      activities: ["Implantar alteração", "Atualizar documentos", "Treinar usuários e operação", "Acompanhar início de produção", "Tratar desvios iniciais"],
      outputs: ["Processo implantado", "Equipe treinada", "Registros atualizados", "Pendências de estabilização identificadas"],
      roles: ["Analistas", "Key Users", "Produção", "Áreas de apoio"],
      systems: ["gestao-chapas", "melhoria-continua"]
    },
    {
      id: "desempenho",
      number: "06",
      phase: "Controle",
      title: "Desempenho & Estabilização",
      summary: "Comparar a condição implantada com a linha de base e agir sobre desvios até estabilizar o resultado.",
      objective: "Confirmar capacidade, eficiência, tempo, qualidade e ganho esperados antes de considerar a mudança sustentada.",
      inputs: ["Processo implantado", "Linha de base", "Meta", "Tempos padrão", "Dados de produção"],
      activities: ["Monitorar eficiência e OEE", "Comparar ciclo com padrão e takt time", "Validar ganhos", "Analisar desvios", "Executar ações de estabilização"],
      outputs: ["Resultado validado", "Indicadores atualizados", "Desvios tratados", "Evidência de estabilização"],
      roles: ["Analistas", "Supervisor", "Produção"],
      systems: ["guia-diagnostico-teep", "eficiencia-fabril", "melhoria-continua"]
    },
    {
      id: "padronizacao",
      number: "07",
      phase: "Sustentação",
      title: "Padronização & Melhoria",
      summary: "Consolidar o novo padrão, auditar aderência e alimentar o próximo ciclo de melhoria quando necessário.",
      objective: "Evitar regressão do processo e transformar o resultado validado em referência replicável e auditável.",
      inputs: ["Resultado estabilizado", "Lições aprendidas", "Roteiros e cadastros finais", "Documentação de processo", "Indicadores pós-implantação"],
      activities: ["Atualizar padrão e documentação", "Consolidar cadastros e tempos", "Auditar aderência", "Compartilhar aprendizado", "Registrar novas oportunidades"],
      outputs: ["Padrão atualizado", "Processo auditável", "Dados e documentos consistentes", "Oportunidades para novo ciclo"],
      roles: ["Supervisor", "Key Users", "Analistas", "Lideranças operacionais"],
      systems: ["gestao-chapas", "cronoanalise", "melhoria-continua"]
    }
  ]
};


window.SAP_FLOW_DETAILS = {
  "inicio": {
    title: "Início",
    owner: "Adm. Vendas",
    summary: "Ponto de entrada do macrofluxo de pedidos de fabricação.",
    context: "Marca o início da sequência representada no fluxo SAP.",
    next: "Segue para Implantação OV."
  },
  "implantacao-ov": {
    title: "Implantação OV",
    owner: "Adm. Vendas",
    summary: "Etapa inicial de implantação da ordem de venda no macrofluxo.",
    context: "Precede a definição de características do pedido.",
    next: "Segue para Definição de características."
  },
  "definicao-caracteristicas": {
    title: "Definição de características",
    owner: "Adm. Vendas",
    summary: "Configuração das características do pedido em Variant Configuration.",
    context: "Ponto crítico 04 destacado no macrofluxo.",
    next: "Segue para a verificação de remanejamento ou filial.",
    critical: "04"
  },
  "remanejamento-filial": {
    title: "Remanejamento ou filial?",
    owner: "Adm. Vendas",
    summary: "Decisão que direciona o pedido conforme a condição de remanejamento ou filial.",
    context: "A etapa possui duas rotas identificadas por Sim e Não.",
    next: "A rota Sim segue para a lista técnica conforme estoque; a rota Não mantém a sequência de decisões do pedido."
  },
  "faturamento-antecipado": {
    title: "Faturamento antecipado?",
    owner: "Adm. Vendas",
    summary: "Decisão do macrofluxo relacionada à condição de faturamento antecipado.",
    context: "A etapa possui duas rotas identificadas por Sim e Não.",
    next: "A rota Sim segue para a lista técnica padrão; a rota Não segue para a validação de FG padrão."
  },
  "fg-padrao": {
    title: "FG padrão?",
    owner: "Adm. Vendas",
    summary: "Validação que separa o caminho padrão do atendimento da rota conduzida pela Engenharia de Projetos.",
    context: "A etapa possui duas rotas identificadas por Sim e Não.",
    next: "A rota Sim segue para o atendimento em Engenharia de Processos; a rota Não direciona para Criação do atendimento (GPF1) em Engenharia de Projetos."
  },
  "atendimento-gpf1-projetos": {
    title: "Criação do atendimento (GPF1)",
    owner: "Eng. Projetos",
    summary: "Criação do atendimento GPF1 na raia da Engenharia de Projetos.",
    context: "Representa a rota alternativa originada na validação de FG padrão.",
    next: "Converge para Montar estrutura GPF2."
  },
  "atendimento-gpf1-processos": {
    title: "Criação do atendimento (GPF1)",
    owner: "Eng. Processos",
    summary: "Criação do atendimento GPF1 na raia da Engenharia de Processos.",
    context: "Ponto crítico 01 destacado no macrofluxo.",
    next: "Segue para Montar estrutura GPF2.",
    critical: "01"
  },
  "montar-gpf2": {
    title: "Montar estrutura GPF2",
    owner: "Eng. Processos",
    summary: "Montagem da estrutura GPF2 no fluxo de Engenharia de Processos.",
    context: "Ponto crítico 02 destacado no macrofluxo.",
    next: "Segue para a decisão Itens novos?.",
    critical: "02"
  },
  "itens-novos": {
    title: "Itens novos?",
    owner: "Eng. Processos",
    summary: "Decisão que verifica a existência de itens novos no atendimento.",
    context: "A etapa possui duas rotas identificadas por Sim e Não.",
    next: "Quando necessário, direciona para completar cadastros dos itens; a outra rota segue para integração da LT no SAP."
  },
  "completar-cadastros-itens": {
    title: "Completar cadastros dos itens",
    owner: "Cadastros",
    summary: "Ação complementar de cadastro quando o fluxo identifica itens novos.",
    context: "Executada na raia de Cadastros antes do retorno ao fluxo principal.",
    next: "Retorna para Integrar LT SAP."
  },
  "alteracao-itens-mts": {
    title: "Alteração de itens MTS",
    owner: "Eng. Projetos",
    summary: "Ação de alteração de itens MTS indicada no macrofluxo.",
    context: "Ponto crítico 05 destacado na raia da Engenharia de Projetos.",
    next: "Converge para Integrar LT SAP.",
    critical: "05"
  },
  "integrar-lt-sap": {
    title: "Integrar LT SAP",
    owner: "Eng. Processos",
    summary: "Integração da lista técnica no SAP dentro do fluxo de Engenharia de Processos.",
    context: "Recebe o fluxo principal e os retornos das ações complementares de cadastro.",
    next: "Segue para a decisão Itens ampliados?."
  },
  "itens-ampliados": {
    title: "Itens ampliados?",
    owner: "Eng. Processos",
    summary: "Validação da ampliação dos itens antes dos cadastros de processos SAP.",
    context: "A etapa possui duas rotas identificadas por Sim e Não.",
    next: "A rota que exige ampliação direciona para Cadastros; a outra segue para Cadastros de processos SAP."
  },
  "ampliar-itens": {
    title: "Ampliar itens",
    owner: "Cadastros",
    summary: "Ação de ampliação dos itens na raia de Cadastros.",
    context: "É acionada a partir da validação Itens ampliados?.",
    next: "Retorna para Cadastros de processos SAP."
  },
  "cadastrar-lt-padrao": {
    title: "Cadastrar LT padrão",
    owner: "Eng. Processos",
    summary: "Rota de cadastro de lista técnica padrão.",
    context: "Recebe a ramificação correspondente do conjunto de decisões iniciais.",
    next: "Converge para Cadastros de processos SAP."
  },
  "cadastrar-lt-estoque": {
    title: "Cadastrar LT conforme estoque",
    owner: "Eng. Processos",
    summary: "Rota de cadastro de lista técnica conforme estoque.",
    context: "Recebe a ramificação correspondente da decisão de remanejamento ou filial.",
    next: "Converge para Cadastros de processos SAP."
  },
  "cadastros-processos-sap": {
    title: "Cadastros de processos SAP",
    owner: "Eng. Processos",
    summary: "Consolidação dos cadastros de processo antes da programação.",
    context: "Ponto crítico 03 destacado no macrofluxo e ponto de convergência das rotas de lista técnica.",
    next: "Segue para Programação.",
    critical: "03"
  },
  "programacao": {
    title: "Programação",
    owner: "Adm. Vendas",
    summary: "Etapa de programação após a conclusão dos cadastros de processos SAP.",
    context: "Retoma a raia de Administração de Vendas na parte final do macrofluxo.",
    next: "Segue para a decisão Alteração de pedido?."
  },
  "alteracao-pedido": {
    title: "Alteração de pedido?",
    owner: "Adm. Vendas",
    summary: "Decisão final que verifica se o pedido exige alteração.",
    context: "A etapa possui duas rotas identificadas por Sim e Não.",
    next: "A rota de alteração retorna à definição de características; a outra segue para Liberado MRP."
  },
  "liberado-mrp": {
    title: "Liberado MRP",
    owner: "Adm. Vendas",
    summary: "Liberação do pedido no MRP ao final da sequência principal.",
    context: "Representa a condição de liberação antes do encerramento.",
    next: "Segue para Fim."
  },
  "fim": {
    title: "Fim",
    owner: "Adm. Vendas",
    summary: "Encerramento do macrofluxo representado no portal.",
    context: "Marca a conclusão visual do fluxo de pedidos de fabricação.",
    next: "Fluxo concluído."
  }
};

window.TRAINING_TOPICS = [
  {
    id: "centro-trabalho",
    index: "01",
    title: "Centro de Trabalho",
    description: "Apresenta como localizar, consultar e manter as informações do Centro de Trabalho utilizadas pela Engenharia de Processos no SAP.",
    orientation: "O treinamento deve mostrar a sequência de acesso, os campos que precisam ser conferidos, os vínculos com as operações e os cuidados antes de gravar alterações."
  },
  {
    id: "cadastro-roteiro",
    index: "02",
    title: "Cadastro de Roteiro",
    description: "Explica a criação e a revisão do roteiro de fabricação, relacionando operações, centros de trabalho e tempos do processo produtivo.",
    orientation: "O conteúdo deve demonstrar o cadastro passo a passo, a sequência operacional, a revisão dos dados e a validação do roteiro antes da utilização na produção."
  },
  {
    id: "versao-producao",
    index: "03",
    title: "Versão de Produção",
    description: "Mostra como a versão de produção conecta a condição de fabricação utilizada para um material dentro do SAP.",
    orientation: "O treinamento deve orientar a consulta, criação ou manutenção da versão, os vínculos que precisam ser verificados e a validação da condição antes da liberação."
  },
  {
    id: "materiais-alternativos",
    index: "04",
    title: "Materiais Alternativos",
    description: "Apresenta o tratamento de materiais alternativos utilizados quando o processo produtivo precisa considerar opções previamente definidas.",
    orientation: "O conteúdo deve explicar quando utilizar a alternativa, como registrar ou revisar a informação e quais validações devem ser feitas para evitar divergências na fabricação."
  },
  {
    id: "cadastro-subproduto",
    index: "05",
    title: "Cadastro de Subproduto",
    description: "Orienta o cadastro e a conferência das informações relacionadas aos subprodutos gerados ou utilizados no processo produtivo.",
    orientation: "O treinamento deve apresentar os passos de cadastro, os relacionamentos que precisam ser verificados e os cuidados necessários para manter o processo coerente no SAP."
  },
  {
    id: "gerenciamento-documentos",
    index: "06",
    title: "Gerenciamento de Documentos",
    description: "Mostra como consultar, organizar e manter documentos utilizados como referência técnica ou operacional pela Engenharia de Processos.",
    orientation: "O conteúdo deve demonstrar criação ou consulta, revisão, identificação do documento, vínculos necessários e boas práticas para garantir rastreabilidade das informações."
  },
  {
    id: "configuracoes-variante",
    index: "07",
    title: "Configurações de Variante",
    description: "Apresenta a lógica utilizada na configuração das características que determinam diferentes condições de produto e fabricação.",
    orientation: "O treinamento deve explicar como interpretar e validar as características, seus valores e o impacto das configurações sobre o fluxo conduzido pela Engenharia de Processos."
  },
  {
    id: "tratativas-pedidos-vendas",
    index: "08",
    title: "Tratativas de Pedidos de Vendas",
    description: "Detalha as verificações do pedido que impactam o macrofluxo SAP, incluindo as decisões que direcionam o atendimento da Engenharia de Processos.",
    orientation: "O conteúdo deve relacionar o passo a passo às decisões já exibidas no Fluxo SAP, mostrando como analisar a condição do pedido, identificar o caminho correto e encaminhar a tratativa."
  },
  {
    id: "listas-tecnicas",
    index: "09",
    title: "Listas Técnicas",
    description: "Explica a criação, revisão e validação das listas técnicas utilizadas no processo de fabricação e nas rotas representadas no Fluxo SAP.",
    orientation: "O treinamento deve demonstrar as verificações necessárias, a diferença entre as condições de lista representadas no macrofluxo e os cuidados antes da integração ou continuidade do processo."
  }
];

(() => {
  "use strict";

  // V98.14: cada abertura/recarregamento volta ao início do Portal.
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
    const resetPortalStart = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    resetPortalStart();
    window.addEventListener("pageshow", () => requestAnimationFrame(resetPortalStart), { once: true });
  } catch (_) {
    window.scrollTo(0, 0);
  }

  const config = window.PORTAL_CONFIG || {};
  const systems = Array.isArray(window.SYSTEMS) ? window.SYSTEMS : [];
  const organization = window.ORGANIZATION || { roles: [], disclaimer: "" };
  const responsibilities = Array.isArray(window.AREA_RESPONSIBILITIES) ? window.AREA_RESPONSIBILITIES : [];
  const processFlow = window.PROCESS_FLOW || { steps: [], disclaimer: "" };
  const processSteps = Array.isArray(processFlow.steps) ? processFlow.steps : [];
  const sapFlowDetails = window.SAP_FLOW_DETAILS || {};
  const trainingTopics = Array.isArray(window.TRAINING_TOPICS) ? window.TRAINING_TOPICS : [];

  const state = {
    search: "",
    category: "Todos",
    selectedProcessId: null,
    processSearch: "",
    health: new Map(),
    activeSearchResult: -1,
    voiceRecognition: null,
    trainingSearch: "",
    selectedTrainingId: null
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  const portalBackendAvailable = () => {
    if (window.location.protocol === "file:") return false;

    if (config.runtime?.allowSameOriginBackend === true) {
      return true;
    }

    const host = String(window.location.hostname || "").toLowerCase();
    const localHosts = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);
    const backendPort = String(config.runtime?.backendPort || 3000);

    return localHosts.has(host) && String(window.location.port || "") === backendPort;
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const els = {
    progress: $("#pageProgress"),
    ambientBackdrop: $("#portalAmbientBackdrop"),
    brandHome: $("#brandHome"),
    globalSearchControl: $("#globalSearchControl"),
    globalSearchInput: $("#globalSearchInput"),
    globalSearchResults: $("#globalSearchResults"),
    voiceSearchButton: $("#voiceSearchButton"),
    processVoiceSearchButton: $("#processVoiceSearchButton"),
    trainingVoiceSearchButton: $("#trainingVoiceSearchButton"),
    fullscreenToggle: $("#fullscreenToggle"),
    heroExplorePortal: $("#heroExplorePortal"),
    heroProcessFlow: $("#heroProcessFlow"),
    checkSystemsHealth: $("#checkSystemsHealth"),
    openGovernancePanelFooter: $("#openGovernancePanelFooter"),
    governanceDialog: $("#governanceDialog"),
    closeGovernanceDialog: $("#closeGovernanceDialog"),
    governanceMetaGrid: $("#governanceMetaGrid"),
    governanceHealthList: $("#governanceHealthList"),
    governanceAnalyticsGrid: $("#governanceAnalyticsGrid"),
    checkSystemsHealthPanel: $("#checkSystemsHealthPanel"),
    resetPortalAnalytics: $("#resetPortalAnalytics"),
    metricSystems: $("#metricSystems"),
    metricResponsibilities: $("#metricResponsibilities"),
    metricProcesses: $("#metricProcesses"),
    heroVisual: $("#heroVisual"),
    heroMonolith: $("#heroMonolith"),
    storyTrack: $("#storyTrack"),
    digitalObject: $("#digitalObject"),
    objectCaption: $("#objectCaption"),
    storySteps: $$("[data-story-step]"),
    search: $("#systemSearch"),
    categories: $("#categoryFilters"),
    grid: $("#systemsGrid"),
    summary: $("#resultSummary"),
    empty: $("#emptyState"),
    clear: $("#clearFiltersButton"),
    organizationChart: $("#organizationChart"),
    responsibilityGrid: $("#responsibilityGrid"),
    roleDialog: $("#roleDialog"),
    closeRoleDialog: $("#closeRoleDialog"),
    roleDialogGroup: $("#roleDialogGroup"),
    roleDialogTitle: $("#roleDialogTitle"),
    roleDialogSummary: $("#roleDialogSummary"),
    roleDialogResponsibilities: $("#roleDialogResponsibilities"),
    roleDialogOccupants: $("#roleDialogOccupants"),
    roleDialogOccupantCount: $("#roleDialogOccupantCount"),
    responsibilityDialog: $("#responsibilityDialog"),
    closeResponsibilityDialog: $("#closeResponsibilityDialog"),
    responsibilityDialogTitle: $("#responsibilityDialogTitle"),
    responsibilityDialogSummary: $("#responsibilityDialogSummary"),
    responsibilityDialogDetails: $("#responsibilityDialogDetails"),
    personDialog: $("#personDialog"),
    closePersonDialog: $("#closePersonDialog"),
    personDialogTitle: $("#personDialogTitle"),
    personDialogRole: $("#personDialogRole"),
    personDialogEmail: $("#personDialogEmail"),
    personDialogPhone: $("#personDialogPhone"),
    personDialogLocation: $("#personDialogLocation"),
    personDialogFocus: $("#personDialogFocus"),
    processSearch: $("#processSearch"),
    resetProcess: $("#resetProcess"),
    processMap: $("#processMap"),
    processDetail: $("#processDetail"),
    trainingSearch: $("#trainingSearch"),
    trainingResultCount: $("#trainingResultCount"),
    trainingClearSearch: $("#trainingClearSearch"),
    trainingCatalog: $("#trainingCatalog"),
    trainingDetailPanel: $("#trainingDetailPanel"),
    trainingViewerDialog: $("#trainingViewerDialog"),
    closeTrainingViewer: $("#closeTrainingViewer"),
    trainingViewerBody: $("#trainingViewerBody"),
    trainingViewerTitle: $("#trainingViewerTitle"),
    sapDetailDialog: $("#sapDetailDialog"),
    closeSapDetailDialog: $("#closeSapDetailDialog"),
    sapDetailOwner: $("#sapDetailOwner"),
    sapDetailCritical: $("#sapDetailCritical"),
    sapDetailTitle: $("#sapDetailTitle"),
    sapDetailSummary: $("#sapDetailSummary"),
    sapDetailContext: $("#sapDetailContext"),
    sapDetailNext: $("#sapDetailNext"),
    sapMicroflowPanel: $("#sapMicroflowPanel"),
    sapMicroflowNumber: $("#sapMicroflowNumber"),
    toast: $("#toast"),
    currentYear: $("#currentYear")
  };

  const systemIconMap = {
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z"></path><path d="m4 12 8 4.5 8-4.5"></path><path d="m4 16.5 8 4.5 8-4.5"></path></svg>',
    factory: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V10l5 3V9l5 3V6h3l3 15H4Z"></path><path d="M7 17h2M12 17h2M17 17h2"></path></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg>',
    wrench: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6a5 5 0 0 0-6.4 6.4L3 17l4 4 4.6-4.6A5 5 0 0 0 18 10l-3 3-4-4 3-3Z"></path></svg>',
    monitor: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Z"></path><path d="M14 3v5h5M9 13h6M9 17h6"></path></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.5-2.4 1A7 7 0 0 0 15 6l-.4-2.6h-4L10 6a7 7 0 0 0-1.5 1L6 6 4 9.5 6 11a7 7 0 0 0 0 2l-2 1.5L6 18l2.5-1a7 7 0 0 0 1.5 1l.5 2.6h4L15 18a7 7 0 0 0 1.5-1l2.5 1 2-3.5-2-1.5a7 7 0 0 0 0-1Z"></path></svg>',
    efficiency: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h16"></path><path d="m7 15 4-4 3 2 5-7"></path><path d="M16 6h3v3"></path></svg>',
    improvement: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V8M10 18V4M16 18v-7M22 18H2"></path><path d="m4 7 5-3 5 4 6-5"></path></svg>',
    chrono: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"></circle><path d="M9 2h6M12 5V3M12 13l4-3M6 13H4"></path></svg>'
  };

  const responsibilityIconMap = {
    timer: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"></circle><path d="M9 2h6M12 5v3M12 13l3-2"></path></svg>',
    cube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"></path><path d="m4 7.5 8 4.5 8-4.5M12 12v9"></path></svg>',
    layout: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M9 3v18M9 10h12"></path></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"></path></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"></path></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Z"></path><path d="M14 3v5h5M9 13h6M9 17h6"></path></svg>',
    database: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="7" ry="3"></ellipse><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"></path></svg>',
    support: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-3a8 8 0 0 1 16 0v3"></path><path d="M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2v1ZM20 14a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2v1ZM17 18c-1 2-3 3-5 3"></path></svg>'
  };

  const escapeHtml = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const normalizeText = (value) => String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (start, end, amount) => start + (end - start) * amount;

  let toastTimer = null;

  const showToast = (message) => {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 3200);
  };

  const analyticsStorageKey = config.analytics?.storageKey || "facchini.engprocessos.analytics.v9";
  const defaultPortalAnalytics = () => ({
    pageViews: 0,
    systemOpens: 0,
    processViews: 0,
    sapViews: 0,
    searches: 0,
    fullscreenStarts: 0,
    lastVisit: null
  });

  const loadPortalAnalytics = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(analyticsStorageKey) || "null");
      return stored && typeof stored === "object" ? { ...defaultPortalAnalytics(), ...stored } : defaultPortalAnalytics();
    } catch {
      return defaultPortalAnalytics();
    }
  };

  let portalAnalytics = loadPortalAnalytics();

  const savePortalAnalytics = () => {
    try { localStorage.setItem(analyticsStorageKey, JSON.stringify(portalAnalytics)); } catch { /* armazenamento local indisponível */ }
  };

  const trackPortalMetric = (metric) => {
    if (!(metric in portalAnalytics)) return;
    portalAnalytics[metric] = Number(portalAnalytics[metric] || 0) + 1;
    portalAnalytics.lastVisit = new Date().toISOString();
    savePortalAnalytics();
  };

  const renderGovernanceMeta = () => {
    if (!els.governanceMetaGrid) return;
    const governance = config.governance || {};
    const cards = [
      ["Versão", config.version || "98.6.0"],
      ["Última atualização", config.updatedAt || "Não informada"],
      ["Responsável", governance.contentOwner || config.department || "Não informado"],
      ["Ciclo de revisão", governance.reviewCycle || governance.status || "Não informado"]
    ];
    els.governanceMetaGrid.innerHTML = cards.map(([label, value]) => `<div class="governance-meta-card"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
  };

  const renderGovernanceAnalytics = () => {
    if (!els.governanceAnalyticsGrid) return;
    const cards = [
      [portalAnalytics.pageViews, "aberturas do portal"],
      [portalAnalytics.systemOpens, "acessos a sistemas"],
      [portalAnalytics.processViews, "consultas a processos"],
      [portalAnalytics.sapViews, "consultas ao Fluxo SAP"],
      [portalAnalytics.searches, "resultados abertos pela pesquisa"],
      [portalAnalytics.fullscreenStarts, "ativações de Fullscreen"]
    ];
    els.governanceAnalyticsGrid.innerHTML = cards.map(([value, label]) => `<div class="governance-analytics-card"><strong>${Number(value || 0)}</strong><span>${escapeHtml(label)}</span></div>`).join("");
  };

  const resetPortalAnalytics = () => {
    portalAnalytics = defaultPortalAnalytics();
    portalAnalytics.lastVisit = new Date().toISOString();
    savePortalAnalytics();
    renderGovernanceAnalytics();
    showToast("Indicadores locais zerados.");
  };

  const renderMetrics = () => {
    if (els.metricSystems) els.metricSystems.textContent = String(systems.length).padStart(2, "0");
    if (els.metricResponsibilities) els.metricResponsibilities.textContent = String(responsibilities.length).padStart(2, "0");
    if (els.metricProcesses) els.metricProcesses.textContent = String(processSteps.length).padStart(2, "0");
  };

  const getCategories = () => ["Todos", ...new Set(systems.map((item) => item.category).filter(Boolean))];

  const renderCategories = () => {
    if (!els.categories) return;
    els.categories.innerHTML = "";

    getCategories().forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `category-button${state.category === category ? " is-active" : ""}`;
      button.textContent = category;
      button.setAttribute("aria-pressed", String(state.category === category));
      button.addEventListener("click", () => {
        state.category = category;
        renderCategories();
        renderSystems();
      });
      els.categories.appendChild(button);
    });
  };

  const filteredSystems = () => {
    const search = normalizeText(state.search);

    return systems.filter((system) => {
      const categoryMatch = state.category === "Todos" || system.category === state.category;
      const haystack = normalizeText([
        system.name,
        system.category,
        system.description,
        ...(Array.isArray(system.details) ? system.details : [])
      ].join(" "));
      return categoryMatch && (!search || haystack.includes(search));
    });
  };

  const detailsMarkup = (details) => {
    if (!Array.isArray(details) || !details.length) return "";
    return `<div class="card-detail-list">${details.map((detail) => `<span>${escapeHtml(detail)}</span>`).join("")}</div>`;
  };

  const systemHealthPresentation = (system) => {
    if (system.status === "planned") return { className: "is-planned", text: "Ainda não publicado", detail: "Em desenvolvimento" };
    const health = state.health.get(system.id);
    if (!health) return { className: "is-operational", text: "Em funcionamento", detail: "Validação automática pendente" };
    if (health.state === "checking") return { className: "is-checking", text: "Validando conectividade", detail: "Teste em andamento" };
    if (health.state === "online") return { className: "is-online", text: "Online", detail: `Resposta em ${health.ms} ms` };
    if (health.state === "blocked") return { className: "is-operational", text: "Em funcionamento", detail: health.reason || "Teste bloqueado" };
    return { className: "is-operational", text: "Em funcionamento", detail: health.reason || "Teste não conclusivo" };
  };

  const systemHealthDiagnostic = (system) => {
    const health = state.health.get(system.id);
    if (!health) return "Validação automática ainda não executada.";
    if (health.diagnostic) return health.diagnostic;
    if (health.state === "checking") return "Teste de conectividade em andamento.";
    if (health.state === "online") {
      const parts = [`Resposta HTTP em ${health.ms} ms`];
      if (Number.isFinite(health.tcpMs)) parts.push(`TCP ${health.tcpMs} ms`);
      if (Number.isFinite(health.dnsMs)) parts.push(`DNS ${health.dnsMs} ms`);
      if (Number.isFinite(health.statusCode)) parts.push(`HTTP ${health.statusCode}`);
      parts.push(health.source === "server" ? "medição pelo servidor do portal" : "medição pelo navegador");
      return parts.join(" · ");
    }
    return health.reason || "Teste não conclusivo.";
  };

  const updateSystemConnectivityLabels = () => {
    systems.forEach((system) => {
      const presentation = systemHealthPresentation(system);
      const diagnostic = systemHealthDiagnostic(system);
      $$(`[data-connectivity-for="${CSS.escape(system.id)}"]`).forEach((node) => {
        node.className = `connectivity-state ${presentation.className}`;
        node.title = diagnostic;
        const strong = $("strong", node);
        const small = $("small", node);
        if (strong) strong.textContent = presentation.text;
        if (small) small.textContent = presentation.detail;
      });
    });
    renderGovernanceHealthList();
  };

  const checkSystemHealth = async (system) => {
    if (system.status !== "active" || !String(system.url || "").trim()) return;

    if (!portalBackendAvailable()) {
      state.health.set(system.id, {
        state: "blocked",
        ms: 0,
        reason: "Validação automática indisponível neste modo",
        diagnostic: "A verificação de conectividade é executada apenas pelo servidor local do portal para evitar bloqueios de origem e requisições diretas entre aplicações."
      });
      updateSystemConnectivityLabels();
      return;
    }

    state.health.set(system.id, { state: "checking", ms: 0 });
    updateSystemConnectivityLabels();

    const timeoutMs = config.healthChecks?.timeoutMs || 3500;
    const healthEndpoint = String(config.healthChecks?.endpoint || "/api/health").trim();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), timeoutMs + 1400);

    try {
      const endpoint = new URL(healthEndpoint, window.location.href);
      endpoint.searchParams.set("target", system.id);

      const response = await fetch(endpoint, {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
        signal: controller.signal
      });

      const contentType = String(response.headers.get("content-type") || "").toLowerCase();
      const isJsonResponse = contentType.includes("application/json");
      const payload = isJsonResponse ? await response.json().catch(() => ({})) : {};
      const httpMs = Number(payload?.http_ms);
      const tcpMs = Number(payload?.tcp_ms);
      const dnsMs = Number(payload?.dns_ms);
      const statusCode = Number(payload?.status_code);

      if (!isJsonResponse || (response.status === 404 && !payload?.state)) {
        state.health.set(system.id, {
          state: "inconclusive",
          ms: 0,
          reason: "Servidor do portal incorreto",
          diagnostic: "A rota /api/health não está sendo atendida pelo backend do Portal. Encerre o servidor atual e execute o arquivo iniciar-servidor-facchini-multissistemas.bat deste pacote; ele seleciona o backend do portal."
        });
      } else if (response.ok && payload?.state === "online") {
        const ms = Number.isFinite(httpMs) ? Math.max(1, Math.round(httpMs)) : 0;
        const diagnosticParts = [];
        if (Number.isFinite(dnsMs)) diagnosticParts.push(`DNS ${Math.max(0, Math.round(dnsMs))} ms`);
        if (Number.isFinite(tcpMs)) diagnosticParts.push(`TCP ${Math.max(0, Math.round(tcpMs))} ms`);
        if (ms) diagnosticParts.push(`HTTP ${ms} ms`);
        if (Number.isFinite(statusCode)) diagnosticParts.push(`Status ${statusCode}`);
        diagnosticParts.push("medição executada pelo servidor local do portal");

        state.health.set(system.id, {
          state: "online",
          ms,
          tcpMs: Number.isFinite(tcpMs) ? Math.max(0, Math.round(tcpMs)) : undefined,
          dnsMs: Number.isFinite(dnsMs) ? Math.max(0, Math.round(dnsMs)) : undefined,
          statusCode: Number.isFinite(statusCode) ? statusCode : undefined,
          source: "server",
          diagnostic: String(payload?.diagnostic || diagnosticParts.join(" · "))
        });
      } else {
        state.health.set(system.id, {
          state: "inconclusive",
          ms: Number.isFinite(httpMs) ? Math.max(0, Math.round(httpMs)) : 0,
          tcpMs: Number.isFinite(tcpMs) ? Math.max(0, Math.round(tcpMs)) : undefined,
          dnsMs: Number.isFinite(dnsMs) ? Math.max(0, Math.round(dnsMs)) : undefined,
          statusCode: Number.isFinite(statusCode) ? statusCode : undefined,
          reason: String(payload?.reason || `Teste não conclusivo${response.ok ? "" : ` · HTTP ${response.status}`}`),
          diagnostic: String(payload?.diagnostic || "O servidor local não conseguiu concluir a verificação do destino.")
        });
      }
    } catch (error) {
      state.health.set(system.id, {
        state: "inconclusive",
        ms: 0,
        reason: error?.name === "AbortError" ? "Tempo limite excedido" : "Teste não conclusivo",
        diagnostic: error?.name === "AbortError"
          ? `A validação excedeu ${timeoutMs + 1400} ms.`
          : "Não foi possível executar a verificação pelo servidor local do portal."
      });
    } finally {
      window.clearTimeout(timeout);
      updateSystemConnectivityLabels();
    }
  };

  const checkAllSystemsHealth = async ({ silent = false } = {}) => {
    if (config.healthChecks?.enabled === false) {
      if (!silent) showToast("A verificação de conectividade está desativada.");
      return;
    }

    const activeSystems = systems.filter((system) => system.status === "active" && String(system.url || "").trim());
    if (!activeSystems.length) return;

    if (!portalBackendAvailable()) {
      activeSystems.forEach((system) => {
        state.health.set(system.id, {
          state: "blocked",
          ms: 0,
          reason: "Validação disponível pelo inicializador do portal",
          diagnostic: "Nenhuma requisição externa foi executada pelo navegador neste modo."
        });
      });
      updateSystemConnectivityLabels();
      if (!silent) showToast("A validação automática fica disponível ao iniciar o portal pelo servidor local.");
      return;
    }

    if (!silent) showToast("Validando conectividade das aplicações em funcionamento...");
    await Promise.allSettled(activeSystems.map(checkSystemHealth));
    if (!silent) showToast("Validação concluída. Falhas de teste não alteram o status operacional conhecido.");
  };

  const renderGovernanceHealthList = () => {
    if (!els.governanceHealthList) return;
    els.governanceHealthList.innerHTML = systems.map((system) => {
      const presentation = systemHealthPresentation(system);
      return `<div class="governance-health-row">
        <div class="governance-health-copy"><strong>${escapeHtml(system.name)}</strong><small>${escapeHtml(system.url || system.statusLabel || "Sem endereço publicado")}</small></div>
        <span class="connectivity-state governance-health-state ${presentation.className}" data-connectivity-for="${escapeHtml(system.id)}"><strong>${escapeHtml(presentation.text)}</strong><small>${escapeHtml(presentation.detail)}</small></span>
      </div>`;
    }).join("");
  };

  const openGovernanceDialog = () => {
    if (!els.governanceDialog) return;
    renderGovernanceMeta();
    renderGovernanceHealthList();
    renderGovernanceAnalytics();
    if (typeof els.governanceDialog.showModal === "function") els.governanceDialog.showModal();
    else els.governanceDialog.setAttribute("open", "");
  };

  const openSystem = (system) => {
    const url = String(system.url || "").trim();
    if (system.status !== "active") {
      const statusMessage = system.statusLabel || "Indisponível";
      showToast(`${system.name}: ${statusMessage}.`);
      return;
    }
    if (!url) {
      showToast(`A URL de ${system.name} ainda não foi configurada.`);
      return;
    }

    trackPortalMetric("systemOpens");
    if (config.openLinksInNewTab !== false) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
  };

  const createSystemCard = (system, index) => {
    const canOpen = system.status === "active" && Boolean(String(system.url || "").trim());
    const isPlanned = system.status === "planned";
    const purposeLabel = canOpen
      ? "Acesso interno corporativo"
      : isPlanned
        ? "Solução no roadmap da área"
        : "Aplicação da Engenharia de Processos";
    const icon = systemIconMap[system.icon] || systemIconMap.monitor;
    const tone = ["red", "slate", "amber", "green", "cobalt", "graphite", "black"].includes(system.tone) ? system.tone : "red";

    const article = document.createElement("article");
    article.className = `system-card tone-${tone}${system.featured ? " is-featured" : ""}${canOpen ? " is-clickable" : ""}`;
    article.style.setProperty("--delay", `${Math.min(index * 90, 360)}ms`);
    article.dataset.systemId = system.id;
    article.tabIndex = canOpen ? 0 : -1;
    article.setAttribute("role", canOpen ? "link" : "article");
    article.setAttribute("aria-label", canOpen ? `Abrir ${system.name}` : system.name);

    article.innerHTML = `
      <div class="card-header">
        <div class="system-icon-wrap">
          <span class="system-icon">${icon}</span>
          <span class="system-index">0${index + 1}</span>
        </div>
        <div class="system-status-stack">
          <span class="status-badge status-${escapeHtml(system.status)}"><span class="status-dot"></span>${escapeHtml(system.statusLabel || "Disponível")}</span>
          <span class="connectivity-state ${systemHealthPresentation(system).className}" data-connectivity-for="${escapeHtml(system.id)}"><strong>${escapeHtml(systemHealthPresentation(system).text)}</strong><small>${escapeHtml(systemHealthPresentation(system).detail)}</small></span>
        </div>
      </div>
      <div class="card-content">
        <span class="category-label">${escapeHtml(system.category)}</span>
        <h3>${escapeHtml(system.name)}</h3>
        <p>${escapeHtml(system.description)}</p>
        ${detailsMarkup(system.details)}
      </div>
      <div class="card-footer">
        <span class="card-purpose">${purposeLabel}</span>
        <button class="access-link${canOpen ? "" : " is-disabled"}" type="button" ${canOpen ? "" : 'aria-disabled="true"'}>
          <span>${canOpen ? "Abrir sistema" : isPlanned ? "Em desenvolvimento" : "Indisponível"}</span>
          <span class="access-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>
        </button>
      </div>
    `;

    $(".access-link", article).addEventListener("click", (event) => {
      event.stopPropagation();
      openSystem(system);
    });

    if (canOpen) {
      article.addEventListener("click", (event) => {
        if (!event.target.closest("button")) openSystem(system);
      });
      article.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openSystem(system);
        }
      });
    }

    return article;
  };

  const renderSystems = () => {
    if (!els.grid) return;
    const list = filteredSystems();
    els.grid.innerHTML = "";
    list.forEach((system, index) => els.grid.appendChild(createSystemCard(system, index)));

    if (els.empty) els.empty.hidden = list.length !== 0;
    els.grid.hidden = list.length === 0;

    if (els.summary) {
      const total = systems.length;
      els.summary.textContent = list.length === total && !state.search && state.category === "Todos"
        ? `${total} ${total === 1 ? "sistema centralizado" : "sistemas centralizados"}`
        : `${list.length} de ${total} ${total === 1 ? "sistema" : "sistemas"}`;
    }
    updateSystemConnectivityLabels();
  };

  const focusSearch = () => {
    const target = document.getElementById("sistemas") || els.grid;
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    const firstFilter = target.querySelector ? target.querySelector("button") : null;
    if (firstFilter) {
      window.setTimeout(() => firstFilter.focus({ preventScroll: true }), reduceMotion ? 0 : 250);
    }
  };

  const clearFilters = () => {
    state.search = "";
    state.category = "Todos";
    if (els.search) els.search.value = "";
    renderCategories();
    renderSystems();
    focusSearch();
  };

  const getRoleById = (id) => organization.roles.find((role) => role.id === id);

  const openRoleDialog = (roleId) => {
    const role = getRoleById(roleId);
    if (!role || !els.roleDialog) return;

    const occupants = Array.isArray(role.occupants) ? role.occupants : [];
    els.roleDialogGroup.textContent = role.group;
    els.roleDialogTitle.textContent = role.title;
    els.roleDialogSummary.textContent = role.summary;
    els.roleDialogResponsibilities.innerHTML = role.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    if (els.roleDialogOccupantCount) {
      els.roleDialogOccupantCount.textContent = `${occupants.length} ${occupants.length === 1 ? "colaborador" : "colaboradores"}`;
    }
    if (els.roleDialogOccupants) {
      els.roleDialogOccupants.innerHTML = occupants.length
        ? occupants.map((occupant, occupantIndex) => {
            const initials = occupant.name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "--";
            return `
              <button class="role-person-card" type="button" data-role-id="${escapeHtml(role.id)}" data-occupant-index="${occupantIndex}">
                <span class="role-person-avatar">${escapeHtml(initials)}</span>
                <span class="role-person-copy">
                  <strong>${escapeHtml(occupant.name)}</strong>
                  <small>${escapeHtml(occupant.label || role.group)}</small>
                  <em>${escapeHtml(occupant.focus || role.summary || "Atuação vinculada à função")}</em>
                </span>
                <span class="role-person-action">Contato <b aria-hidden="true">→</b></span>
              </button>
            `;
          }).join("")
        : '<div class="role-team-empty"><strong>Nenhum colaborador cadastrado.</strong><span>Adicione os ocupantes desta função em organization.js.</span></div>';

      $$(".role-person-card", els.roleDialogOccupants).forEach((button) => {
        button.addEventListener("click", () => {
          const targetRoleId = button.dataset.roleId;
          const occupantIndex = Number(button.dataset.occupantIndex);
          if (typeof els.roleDialog.close === "function") els.roleDialog.close();
          openPersonDialog(targetRoleId, occupantIndex);
        });
      });
    }

    $$(".role-node", els.organizationChart).forEach((button) => {
      const selected = button.dataset.roleId === roleId;
      const sameLevel = Number(button.dataset.roleLevel || 0) === Number(role.level || 0);
      button.classList.toggle("is-selected", selected);
      button.classList.toggle("is-dimmed", !selected && sameLevel);
    });

    if (typeof els.roleDialog.showModal === "function") {
      els.roleDialog.showModal();
    } else {
      els.roleDialog.setAttribute("open", "");
    }
  };

  const renderOrganization = () => {
    if (!els.organizationChart) return;
    els.organizationChart.innerHTML = "";

    const brainGraph = $("#organizationBrainGraph");
    const brainSvg = $("#organizationBrainSvg");

    if (brainSvg) brainSvg.innerHTML = "";

    const initialsFor = (name) => String(name || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "--";

    const createRoleCard = (role, variant = "default") => {
      if (!role) return null;

      const occupants = Array.isArray(role.occupants) ? role.occupants : [];
      const button = document.createElement("button");
      button.type = "button";
      button.className = `role-node role-node--${variant}`;
      button.dataset.roleId = role.id;
      button.dataset.roleLevel = String(role.level || 0);
      button.dataset.roleVariant = variant;
      button.setAttribute("aria-label", `Abrir detalhes de ${role.title}`);

      const connectorPins = [];
      if (variant === "manager") connectorPins.push("bottom");
      if (variant === "supervisor") connectorPins.push("top", "bottom");
      if (variant === "keyuser" || variant === "factory") connectorPins.push("top");

      const connectorPinsMarkup = connectorPins.map((position) => (
        `<span class="role-node__connector-pin role-node__connector-pin--${position}" aria-hidden="true"></span>`
      )).join("");

      const peopleMarkup = occupants.length
        ? occupants.map((occupant) => `
            <span class="role-node-person" title="${escapeHtml(`${occupant.name} · ${occupant.label || role.group}`)}">
              <span class="role-node-person__avatar" aria-hidden="true">${escapeHtml(initialsFor(occupant.name))}</span>
              <span class="role-node-person__copy">
                <strong>${escapeHtml(occupant.name)}</strong>
                <small>${escapeHtml(occupant.label || role.group)}</small>
              </span>
            </span>
          `).join("")
        : '<span class="role-node__empty">Nenhum ocupante cadastrado</span>';

      button.innerHTML = `
        ${connectorPinsMarkup}
        <span class="role-node__accent" aria-hidden="true"></span>
        <div class="role-node__header">
          <span class="role-node__group">${escapeHtml(role.group)}</span>
          <span class="role-node__count">${String(occupants.length).padStart(2, "0")} ${occupants.length === 1 ? "ocupante" : "ocupantes"}</span>
        </div>
        <div class="role-node__content">
          <strong class="role-node__title">${escapeHtml(role.title)}</strong>
          <p class="role-node__summary">${escapeHtml(role.summary)}</p>
        </div>
        <div class="role-node__people" aria-label="Ocupantes de ${escapeHtml(role.title)}">
          ${peopleMarkup}
        </div>
        <span class="role-node__action">Ver equipe e escopo do cargo <b aria-hidden="true">→</b></span>
      `;

      button.addEventListener("click", () => openRoleDialog(role.id));
      return button;
    };

    const createVerticalConnector = (className = "") => {
      const connector = document.createElement("div");
      connector.className = `org-v32-connector ${className}`.trim();
      connector.setAttribute("aria-hidden", "true");
      connector.innerHTML = '<span class="org-v32-connector__line"></span>';
      return connector;
    };

    const createForkConnector = () => {
      const connector = document.createElement("div");
      connector.className = "org-v32-fork";
      connector.setAttribute("aria-hidden", "true");
      connector.innerHTML = `
        <span class="org-v32-fork__trunk"></span>
        <span class="org-v32-fork__rail"></span>
        <span class="org-v32-fork__drop org-v32-fork__drop--left"></span>
        <span class="org-v32-fork__drop org-v32-fork__drop--right"></span>
      `;
      return connector;
    };

    const factoryNameFor = (role) => {
      const firstOccupant = Array.isArray(role?.occupants) ? role.occupants[0] : null;
      if (firstOccupant?.location) return firstOccupant.location;
      return String(role?.title || "Analistas")
        .replace(/^Analistas\s*[—-]\s*/i, "")
        .trim();
    };

    const manager = organization.roles.find((role) => role.id === "gerencia");
    const supervisor = organization.roles.find((role) => role.id === "supervisao");
    const keyUser = organization.roles.find((role) => role.id === "key-user");
    const analysts = organization.roles.filter((role) => String(role.id || "").startsWith("analistas-"));

    const tree = document.createElement("div");
    tree.className = "org-hierarchy-v32";

    const managerTier = document.createElement("section");
    managerTier.className = "org-hierarchy-v32__single org-hierarchy-v32__manager";
    const managerCard = createRoleCard(manager, "manager");
    if (managerCard) managerTier.appendChild(managerCard);

    const supervisorTier = document.createElement("section");
    supervisorTier.className = "org-hierarchy-v32__single org-hierarchy-v32__supervisor";
    const supervisorCard = createRoleCard(supervisor, "supervisor");
    if (supervisorCard) supervisorTier.appendChild(supervisorCard);

    const baseTier = document.createElement("section");
    baseTier.className = "org-hierarchy-v32__base";

    const keyUserBranch = document.createElement("div");
    keyUserBranch.className = "org-hierarchy-v32__branch org-hierarchy-v32__branch--keyusers";
    const keyUserCard = createRoleCard(keyUser, "keyuser");
    if (keyUserCard) keyUserBranch.appendChild(keyUserCard);

    const analystBranch = document.createElement("div");
    analystBranch.className = "org-hierarchy-v32__branch org-hierarchy-v32__branch--analysts org-analyst-composite-v33";

    const factorySwitcher = document.createElement("div");
    factorySwitcher.className = "org-factory-switcher org-v35-factory-switcher";
    factorySwitcher.setAttribute("role", "group");
    factorySwitcher.setAttribute("aria-label", "Alternador de fábricas dos analistas");

    const previousFactory = document.createElement("button");
    previousFactory.type = "button";
    previousFactory.className = "org-factory-nav org-factory-nav--previous";
    previousFactory.setAttribute("aria-label", "Visualizar fábrica anterior");
    previousFactory.innerHTML = '<span aria-hidden="true">←</span>';

    const currentFactory = document.createElement("button");
    currentFactory.type = "button";
    currentFactory.className = "org-factory-current";
    currentFactory.setAttribute("aria-live", "polite");
    currentFactory.setAttribute("aria-label", "Alternar fábrica dos analistas");

    const nextFactory = document.createElement("button");
    nextFactory.type = "button";
    nextFactory.className = "org-factory-nav org-factory-nav--next";
    nextFactory.setAttribute("aria-label", "Visualizar próxima fábrica");
    nextFactory.innerHTML = '<span aria-hidden="true">→</span>';

    factorySwitcher.append(previousFactory, currentFactory, nextFactory);

    const factoryStack = document.createElement("div");
    factoryStack.className = "org-factory-stack org-v32-factory-stack org-v33-factory-stack";
    factoryStack.setAttribute("aria-live", "polite");

    const analystCards = analysts.map((role, index) => {
      const card = createRoleCard(role, "factory");
      if (!card) return null;
      card.classList.add("org-factory-stack__card");
      card.dataset.factoryIndex = String(index);
      card.dataset.factoryName = factoryNameFor(role);
      factoryStack.appendChild(card);
      return card;
    }).filter(Boolean);

    let activeFactoryIndex = 0;
    let factoryAnimationTimer = null;
    let graphSelectById = null;
    let graphMarkCurrentFactory = null;
    let drawHierarchyLinks = () => {};

    const highlightLeftRole = (roleId) => {
      $$(".role-node", els.organizationChart).forEach((card) => card.classList.remove("is-graph-focus"));
      els.organizationChart.querySelectorAll(".org-hierarchy-v32__branch").forEach((branch) => branch.classList.remove("is-graph-focus"));

      if (roleId === "analistas") {
        analystBranch.classList.add("is-graph-focus");
        const activeCard = analystCards[activeFactoryIndex];
        if (activeCard) activeCard.classList.add("is-graph-focus");
        return;
      }

      const card = $$(".role-node", els.organizationChart).find((item) => item.dataset.roleId === roleId);
      if (card) {
        card.classList.add("is-graph-focus");
        card.closest(".org-hierarchy-v32__branch")?.classList.add("is-graph-focus");
      }
    };

    const updateFactoryStack = (nextIndex, animate = false, source = "cards") => {
      if (!analystCards.length) return;

      const total = analystCards.length;
      const previousIndex = activeFactoryIndex;
      const normalizedIndex = ((nextIndex % total) + total) % total;
      const changed = normalizedIndex !== previousIndex;
      const outgoingCard = analystCards[previousIndex];

      if (factoryAnimationTimer) {
        window.clearTimeout(factoryAnimationTimer);
        factoryAnimationTimer = null;
      }

      activeFactoryIndex = normalizedIndex;
      const selectedRole = analysts[activeFactoryIndex];
      const incomingCard = analystCards[activeFactoryIndex];

      currentFactory.textContent = factoryNameFor(selectedRole);
      currentFactory.title = `Analistas · ${factoryNameFor(selectedRole)}`;
      factoryStack.dataset.activeFactory = factoryNameFor(selectedRole);
      factorySwitcher.dataset.activeFactory = selectedRole.id;

      if (graphMarkCurrentFactory) {
        graphMarkCurrentFactory(selectedRole.id);
      }

      analystCards.forEach((card, index) => {
        const isActive = index === activeFactoryIndex;
        card.classList.remove("is-cycling-out", "is-stack-back", "is-fading-out", "is-fading-in");
        card.classList.toggle("is-active", isActive);
        card.classList.toggle("is-stack-hidden", !isActive);
        card.setAttribute("aria-hidden", isActive ? "false" : "true");
        card.tabIndex = isActive ? 0 : -1;
        card.style.removeProperty("--stack-x");
        card.style.removeProperty("--stack-y");
        card.style.removeProperty("--stack-scale");
        card.style.removeProperty("--stack-rotate");
        card.style.removeProperty("--stack-opacity");
        card.style.zIndex = isActive ? "2" : "1";
      });

      if (animate && changed && incomingCard) {
        if (outgoingCard) {
          outgoingCard.classList.remove("is-stack-hidden");
          outgoingCard.classList.add("is-fading-out");
          outgoingCard.setAttribute("aria-hidden", "true");
          outgoingCard.tabIndex = -1;
          outgoingCard.style.zIndex = "3";
        }

        incomingCard.classList.add("is-fading-in");
        incomingCard.style.zIndex = "4";
        factoryStack.classList.add("is-switching");

        factoryAnimationTimer = window.setTimeout(() => {
          analystCards.forEach((card, index) => {
            const isActive = index === activeFactoryIndex;
            card.classList.remove("is-fading-out", "is-fading-in");
            card.classList.toggle("is-stack-hidden", !isActive);
            card.style.zIndex = isActive ? "2" : "1";
          });
          factoryStack.classList.remove("is-switching");
          factoryAnimationTimer = null;
        }, 260);
      }

      highlightLeftRole(selectedRole.id);
      window.requestAnimationFrame(drawHierarchyLinks);

      if (graphSelectById && source !== "graph") {
        graphSelectById(`factory:${selectedRole.id}`, { syncLeft: false, announce: false });
      }
    };

    previousFactory.addEventListener("click", () => updateFactoryStack(activeFactoryIndex - 1, true, "cards"));
    nextFactory.addEventListener("click", () => updateFactoryStack(activeFactoryIndex + 1, true, "cards"));
    currentFactory.addEventListener("click", () => updateFactoryStack(activeFactoryIndex + 1, true, "cards"));

    analystBranch.append(factoryStack, factorySwitcher);
    baseTier.append(keyUserBranch, analystBranch);

    tree.append(
      managerTier,
      createVerticalConnector("org-v32-connector--manager"),
      supervisorTier,
      createForkConnector(),
      baseTier
    );

    const hierarchyLinks = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    hierarchyLinks.classList.add("org-hierarchy-links");
    hierarchyLinks.setAttribute("aria-hidden", "true");
    hierarchyLinks.setAttribute("preserveAspectRatio", "none");
    tree.prepend(hierarchyLinks);

    const hierarchyPath = (className, d) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("class", `org-hierarchy-link ${className}`);
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      hierarchyLinks.appendChild(path);
    };

    const pinCenter = (card, position, treeRect) => {
      if (!card) return null;
      const pin = card.querySelector(`.role-node__connector-pin--${position}`);
      const rect = (pin || card).getBoundingClientRect();
      return {
        x: rect.left + (rect.width / 2) - treeRect.left,
        y: rect.top + (rect.height / 2) - treeRect.top
      };
    };

    drawHierarchyLinks = () => {
      if (!tree.isConnected || !managerCard || !supervisorCard || !keyUserCard) return;
      const analystCard = analystCards[activeFactoryIndex];
      if (!analystCard) return;

      const treeRect = tree.getBoundingClientRect();
      if (!treeRect.width || !treeRect.height) return;

      hierarchyLinks.setAttribute("viewBox", `0 0 ${treeRect.width} ${treeRect.height}`);
      hierarchyLinks.setAttribute("width", String(treeRect.width));
      hierarchyLinks.setAttribute("height", String(treeRect.height));
      hierarchyLinks.innerHTML = "";

      const managerBottom = pinCenter(managerCard, "bottom", treeRect);
      const supervisorTop = pinCenter(supervisorCard, "top", treeRect);
      const supervisorBottom = pinCenter(supervisorCard, "bottom", treeRect);
      const keyUserTop = pinCenter(keyUserCard, "top", treeRect);
      const analystsTop = pinCenter(analystCard, "top", treeRect);

      if (managerBottom && supervisorTop) {
        hierarchyPath("org-hierarchy-link--primary", `M ${managerBottom.x} ${managerBottom.y} L ${supervisorTop.x} ${supervisorTop.y}`);
      }

      if (supervisorBottom && keyUserTop && analystsTop) {
        const junctionY = supervisorBottom.y + Math.max(18, Math.min(34, (Math.min(keyUserTop.y, analystsTop.y) - supervisorBottom.y) * .42));
        hierarchyPath("org-hierarchy-link--primary", `M ${supervisorBottom.x} ${supervisorBottom.y} L ${supervisorBottom.x} ${junctionY}`);
        hierarchyPath("org-hierarchy-link--branch", `M ${keyUserTop.x} ${junctionY} L ${analystsTop.x} ${junctionY}`);
        hierarchyPath("org-hierarchy-link--branch", `M ${keyUserTop.x} ${junctionY} L ${keyUserTop.x} ${keyUserTop.y}`);
        hierarchyPath("org-hierarchy-link--branch", `M ${analystsTop.x} ${junctionY} L ${analystsTop.x} ${analystsTop.y}`);
      }
    };

    els.organizationChart.appendChild(tree);
    updateFactoryStack(0, false, "initial");
    window.requestAnimationFrame(drawHierarchyLinks);
    window.addEventListener("resize", drawHierarchyLinks, { passive: true });
    window.addEventListener("orientationchange", drawHierarchyLinks, { passive: true });
    if ("ResizeObserver" in window) {
      const hierarchyObserver = new ResizeObserver(() => window.requestAnimationFrame(drawHierarchyLinks));
      hierarchyObserver.observe(tree);
    }

    [managerCard, supervisorCard, keyUserCard, ...analystCards].filter(Boolean).forEach((card) => {
      card.addEventListener("pointerenter", () => window.requestAnimationFrame(drawHierarchyLinks));
      card.addEventListener("pointerleave", () => window.setTimeout(drawHierarchyLinks, 230));
      card.addEventListener("transitionend", () => window.requestAnimationFrame(drawHierarchyLinks));
    });

    if (!brainGraph || !brainSvg) return;

    const SVG_NS = "http://www.w3.org/2000/svg";
    const VIEWBOX_WIDTH = 1000;
    const VIEWBOX_HEIGHT = 1300;

    const makeSvgElement = (name, attributes = {}) => {
      const element = document.createElementNS(SVG_NS, name);
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
      return element;
    };

    const factoryShortLabel = (name) => {
      const normalized = String(name || "").toLowerCase();
      if (normalized.includes("rio preto ii")) return "RP2";
      if (normalized.includes("rio preto i")) return "RP1";
      if (normalized.includes("votuporanga")) return "V4";
      if (normalized.includes("implementos")) return "IMP";
      if (normalized.includes("mirassol")) return "MIR";
      if (normalized.includes("roseira")) return "ROS";
      if (normalized.includes("industria") || normalized.includes("indústria")) return "IND";
      return String(name || "FAB").slice(0, 3).toUpperCase();
    };

    const personShortLabel = (name) => String(name || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "AN";

    const compactRoleLabel = (label) => {
      const value = String(label || "Analista");
      if (/treinamento/i.test(value)) return "Treinamento";
      if (/melhoria/i.test(value)) return "Melhoria";
      if (/liberação|cadastros|eficiência|tempos|projetos/i.test(value)) return "Pedidos · Cadastros · Eficiência";
      return value.length > 34 ? `${value.slice(0, 31)}...` : value;
    };

    const circularPoint = (centerX, centerY, radiusX, radiusY, angleDeg) => {
      const angle = (angleDeg * Math.PI) / 180;
      return {
        x: centerX + Math.cos(angle) * radiusX,
        y: centerY + Math.sin(angle) * radiusY
      };
    };

    const graphNodes = [
      { id: "role:gerencia", label: "Gerente", short: "GER", kind: "role", roleId: "gerencia", x: 500, y: 185, tx: 500, ty: 185, radius: 62 },
      { id: "role:supervisao", label: "Supervisor", short: "SUP", kind: "role", roleId: "supervisao", x: 500, y: 450, tx: 500, ty: 450, radius: 60 },
      { id: "role:key-user", label: "Key User", short: "KU", kind: "role", roleId: "key-user", x: 285, y: 840, tx: 285, ty: 840, radius: 58 },
      { id: "role:analistas", label: "Analistas", short: "AN", kind: "role", roleId: "analistas", x: 715, y: 840, tx: 715, ty: 840, radius: 64 }
    ];

    const addRolePeopleNodes = (roleNodeId, role, centerX, centerY, orbit = 52) => {
      const occupants = Array.isArray(role?.occupants) ? role.occupants : [];
      const count = Math.max(1, occupants.length);

      occupants.forEach((occupant, occupantIndex) => {
        const angle = (-Math.PI / 2) + ((Math.PI * 2) * occupantIndex / count);
        const px = centerX + Math.cos(angle) * orbit;
        const py = centerY + Math.sin(angle) * orbit;

        graphNodes.push({
          id: `person-role:${role.id}:${occupantIndex}`,
          label: occupant.name,
          short: personShortLabel(occupant.name),
          kind: "person",
          roleId: role.id,
          parentNodeId: roleNodeId,
          parentRoleId: role.id,
          occupantIndex,
          roleLabel: compactRoleLabel(occupant.label || role.group),
          fullRoleLabel: occupant.label || role.group,
          x: px,
          y: py,
          tx: px,
          ty: py,
          radius: 15
        });
      });
    };

    addRolePeopleNodes("role:gerencia", manager, 500, 185, 124);
    addRolePeopleNodes("role:supervisao", supervisor, 500, 450, 122);
    addRolePeopleNodes("role:key-user", keyUser, 285, 840, 128);

    const factoryTargets = analysts.map((_, index) => (
      circularPoint(715, 840, 195, 215, -58 + ((360 / Math.max(1, analysts.length)) * index))
    ));

    analysts.forEach((role, index) => {
      const name = factoryNameFor(role);
      const target = factoryTargets[index] || { x: 460 + (index % 3) * 125, y: 360 + Math.floor(index / 3) * 110 };
      const factoryId = `factory:${role.id}`;

      graphNodes.push({
        id: factoryId,
        label: name,
        short: factoryShortLabel(name),
        kind: "factory",
        roleId: role.id,
        factoryIndex: index,
        x: target.x,
        y: target.y,
        tx: target.x,
        ty: target.y,
        radius: 34
      });

      const occupants = Array.isArray(role.occupants) ? role.occupants : [];
      const count = Math.max(1, occupants.length);
      occupants.forEach((occupant, occupantIndex) => {
        const angle = (-Math.PI / 2) + ((Math.PI * 2) * occupantIndex / count);
        const orbit = occupants.length <= 2 ? 78 : 92;
        const px = target.x + Math.cos(angle) * orbit;
        const py = target.y + Math.sin(angle) * orbit;
        graphNodes.push({
          id: `person:${role.id}:${occupantIndex}`,
          label: occupant.name,
          short: personShortLabel(occupant.name),
          kind: "person",
          roleId: role.id,
          parentFactoryId: factoryId,
          parentNodeId: factoryId,
          factoryIndex: index,
          occupantIndex,
          roleLabel: compactRoleLabel(occupant.label || role.group),
          fullRoleLabel: occupant.label || role.group,
          x: px,
          y: py,
          tx: px,
          ty: py,
          radius: 15
        });
      });
    });

    const graphEdges = [
      { id: "edge:gerencia-supervisao", source: "role:gerencia", target: "role:supervisao", length: 260, kind: "main" },
      { id: "edge:supervisao-keyuser", source: "role:supervisao", target: "role:key-user", length: 430, kind: "main" },
      { id: "edge:supervisao-analistas", source: "role:supervisao", target: "role:analistas", length: 430, kind: "main" },
      ...analysts.map((role) => ({
        id: `edge:analistas-${role.id}`,
        source: "role:analistas",
        target: `factory:${role.id}`,
        length: 195,
        kind: "factory"
      })),
      ...graphNodes
        .filter((node) => node.kind === "person" && node.parentNodeId)
        .map((node) => ({
          id: `edge:${node.parentNodeId}-${node.id}`,
          source: node.parentNodeId,
          target: node.id,
          length: node.parentFactoryId ? 86 : 96,
          kind: "person",
          parentNodeId: node.parentNodeId,
          parentFactoryId: node.parentFactoryId || null
        }))
    ];

    const nodeById = new Map(graphNodes.map((node) => [node.id, node]));
    const initialGraphPositions = new Map(graphNodes.map((node) => [node.id, {
      x: node.x,
      y: node.y,
      tx: node.tx,
      ty: node.ty
    }]));
    let graphHomeState = null;

    graphNodes.forEach((node) => {
      node.vx = 0;
      node.vy = 0;
      node.fixed = false;
    });

    const viewport = makeSvgElement("g", { class: "org-brain-viewport" });
    const edgeLayer = makeSvgElement("g", { class: "org-brain-edges" });
    const nodeLayer = makeSvgElement("g", { class: "org-brain-nodes" });
    viewport.append(edgeLayer, nodeLayer);
    brainSvg.appendChild(viewport);

    const edgeElements = new Map();
    graphEdges.forEach((edge) => {
      const line = makeSvgElement("line", { class: `org-brain-edge org-brain-edge--${edge.kind || "main"}`, "data-edge-id": edge.id });
      edgeLayer.appendChild(line);
      edgeElements.set(edge.id, line);
    });

    const nodeElements = new Map();

    graphNodes.forEach((node) => {
      const group = makeSvgElement("g", {
        class: `org-brain-node org-brain-node--${node.kind}`,
        tabindex: "0",
        role: "button",
        "aria-hidden": "false",
        "aria-label": node.kind === "person"
          ? `${node.parentFactoryId ? "Analista" : "Ocupante do cargo"}: ${node.label}. ${node.fullRoleLabel || node.roleLabel}`
          : `${node.kind === "factory" ? "Fábrica" : "Cargo"}: ${node.label}`,
        "data-node-id": node.id
      });

      const title = makeSvgElement("title");
      title.textContent = node.kind === "person"
        ? `${node.label} — ${node.fullRoleLabel || node.roleLabel}`
        : `${node.kind === "factory" ? "Fábrica" : "Cargo"}: ${node.label}`;
      const halo = makeSvgElement("circle", { class: "org-brain-node__halo", r: node.radius + (node.kind === "person" ? 5 : 8) });
      const detailRing = makeSvgElement("circle", {
        class: `org-brain-node__detail-ring org-brain-node__detail-ring--${node.kind}`,
        r: node.radius + (node.kind === "person" ? 7 : 11)
      });
      const activityMarker = makeSvgElement("g", {
        class: `org-brain-node__activity-marker org-brain-node__activity-marker--${node.kind}`
      });
      const activityDot = makeSvgElement("circle", {
        class: "org-brain-node__activity-dot",
        cx: 0,
        cy: -(node.radius + (node.kind === "person" ? 7 : 11)),
        r: node.kind === "person" ? 1.45 : 2.15
      });
      activityMarker.appendChild(activityDot);
      const core = makeSvgElement("circle", { class: "org-brain-node__core", r: node.radius });
      const short = makeSvgElement("text", { class: "org-brain-node__short", "text-anchor": "middle", dy: ".35em" });
      short.textContent = node.short;
      const label = makeSvgElement("text", {
        class: "org-brain-node__label",
        "text-anchor": "middle",
        y: node.radius + (node.kind === "person" ? 15 : 20)
      });
      label.textContent = node.label;
      const roleLabel = node.kind === "person"
        ? makeSvgElement("text", {
            class: "org-brain-node__role",
            "text-anchor": "middle",
            y: node.radius + 27
          })
        : null;
      if (roleLabel) roleLabel.textContent = node.roleLabel;

      group.append(title, halo, detailRing, activityMarker, core, short, label);
      if (roleLabel) group.appendChild(roleLabel);
      nodeLayer.appendChild(group);
      nodeElements.set(node.id, group);
    });

    graphMarkCurrentFactory = (roleId) => {
      const currentFactoryNodeId = roleId ? `factory:${roleId}` : null;
      const currentFactoryEdgeId = roleId ? `edge:analistas-${roleId}` : null;

      nodeElements.forEach((element, nodeId) => {
        element.classList.toggle("is-current-factory", nodeId === currentFactoryNodeId);
      });

      edgeElements.forEach((element, edgeId) => {
        element.classList.toggle("is-current-factory-edge", edgeId === currentFactoryEdgeId);
      });
    };

    if (analysts[activeFactoryIndex]) {
      graphMarkCurrentFactory(analysts[activeFactoryIndex].id);
    }

    const viewState = { x: 0, y: 0, scale: 1 };
    let simulationFrame = null;
    let simulationAlpha = 0.24;
    let dragState = null;
    let dragRenderRaf = null;
    let panState = null;
    let selectedGraphNodeId = null;
    let lastGraphActivation = { nodeId: null, at: 0 };

    const applyViewportTransform = () => {
      viewport.setAttribute("transform", `translate(${viewState.x} ${viewState.y}) scale(${viewState.scale})`);
    };

    let graphFitRaf = null;

    const fitGraphToViewport = (padding = 32) => {
      const visibleNodes = graphNodes;
      const bounds = visibleNodes.reduce((acc, node) => {
        const sideAllowance = node.kind === "person" ? 34 : 58;
        const topAllowance = node.kind === "person" ? 20 : 28;
        const bottomAllowance = node.kind === "person" ? 38 : 54;

        acc.minX = Math.min(acc.minX, node.x - node.radius - sideAllowance);
        acc.maxX = Math.max(acc.maxX, node.x + node.radius + sideAllowance);
        acc.minY = Math.min(acc.minY, node.y - node.radius - topAllowance);
        acc.maxY = Math.max(acc.maxY, node.y + node.radius + bottomAllowance);
        return acc;
      }, {
        minX: Number.POSITIVE_INFINITY,
        maxX: Number.NEGATIVE_INFINITY,
        minY: Number.POSITIVE_INFINITY,
        maxY: Number.NEGATIVE_INFINITY
      });

      if (!Number.isFinite(bounds.minX)) return;

      const width = Math.max(1, bounds.maxX - bounds.minX);
      const height = Math.max(1, bounds.maxY - bounds.minY);
      const maxScale = coarsePointer ? 1.10 : 1.18;
      const nextScale = clamp(
        Math.min(
          (VIEWBOX_WIDTH - (padding * 2)) / width,
          (VIEWBOX_HEIGHT - (padding * 2)) / height
        ),
        0.82,
        maxScale
      );

      viewState.scale = nextScale;
      viewState.x = ((VIEWBOX_WIDTH - (width * nextScale)) / 2) - (bounds.minX * nextScale);
      viewState.y = ((VIEWBOX_HEIGHT - (height * nextScale)) / 2) - (bounds.minY * nextScale);
      applyViewportTransform();
    };

    const scheduleGraphFit = () => {
      if (graphFitRaf) cancelAnimationFrame(graphFitRaf);
      graphFitRaf = requestAnimationFrame(() => {
        graphFitRaf = null;
        if (!dragState) fitGraphToViewport(coarsePointer ? 40 : 34);
      });
    };

    const renderGraph = () => {
      graphEdges.forEach((edge) => {
        const source = nodeById.get(edge.source);
        const target = nodeById.get(edge.target);
        const line = edgeElements.get(edge.id);
        if (!source || !target || !line) return;
        line.setAttribute("x1", source.x.toFixed(2));
        line.setAttribute("y1", source.y.toFixed(2));
        line.setAttribute("x2", target.x.toFixed(2));
        line.setAttribute("y2", target.y.toFixed(2));
      });

      graphNodes.forEach((node) => {
        const group = nodeElements.get(node.id);
        if (group) group.setAttribute("transform", `translate(${node.x.toFixed(2)} ${node.y.toFixed(2)})`);
      });
    };

    const graphNodeCount = graphNodes.length;
    const graphNodeIndex = new Map(graphNodes.map((node, index) => [node.id, index]));
    const simulationForceX = new Float32Array(graphNodeCount);
    const simulationForceY = new Float32Array(graphNodeCount);
    const simulationEdges = graphEdges.map((edge) => ({
      edge,
      sourceIndex: graphNodeIndex.get(edge.source),
      targetIndex: graphNodeIndex.get(edge.target)
    })).filter((item) => Number.isInteger(item.sourceIndex) && Number.isInteger(item.targetIndex));

    let graphVisible = !("IntersectionObserver" in window);
    const runSimulation = () => {
      if (simulationFrame) cancelAnimationFrame(simulationFrame);
      simulationAlpha = Math.max(simulationAlpha, 0.24);
      let previousTime = performance.now();
      let frameCount = 0;
      const maxFrames = 78;

      const tick = (currentTime) => {
        if (document.hidden || !graphVisible) {
          simulationFrame = null;
          return;
        }

        if (document.documentElement.classList.contains("is-scrolling") && !dragState) {
          previousTime = currentTime;
          simulationFrame = requestAnimationFrame(tick);
          return;
        }

        const frameDelta = Math.min(1.28, Math.max(0.65, (currentTime - previousTime) / 16.667));
        previousTime = currentTime;
        frameCount += 1;

        simulationForceX.fill(0);
        simulationForceY.fill(0);

        for (let i = 0; i < graphNodeCount; i += 1) {
          const a = graphNodes[i];
          for (let j = i + 1; j < graphNodeCount; j += 1) {
            const b = graphNodes[j];
            let dx = b.x - a.x;
            let dy = b.y - a.y;
            let distanceSq = dx * dx + dy * dy;

            const bothPeople = a.kind === "person" && b.kind === "person";
            const onePerson = a.kind === "person" || b.kind === "person";
            const interactionLimit = bothPeople ? 230 : (onePerson ? 360 : 620);
            if (distanceSq > interactionLimit * interactionLimit) continue;

            if (distanceSq < 64) distanceSq = 64;
            const distance = Math.sqrt(distanceSq);
            dx /= distance;
            dy /= distance;

            const repulsionBase = onePerson
              ? (bothPeople ? 185 : 315)
              : ((a.kind === "role" || b.kind === "role") ? 1080 : 820);
            const repulsion = repulsionBase / distanceSq;

            simulationForceX[i] -= dx * repulsion;
            simulationForceY[i] -= dy * repulsion;
            simulationForceX[j] += dx * repulsion;
            simulationForceY[j] += dy * repulsion;
          }
        }

        simulationEdges.forEach(({ edge, sourceIndex, targetIndex }) => {
          const source = graphNodes[sourceIndex];
          const target = graphNodes[targetIndex];
          let dx = target.x - source.x;
          let dy = target.y - source.y;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const stretch = distance - edge.length;
          const spring = stretch * 0.00265;
          dx /= distance;
          dy /= distance;

          simulationForceX[sourceIndex] += dx * spring;
          simulationForceY[sourceIndex] += dy * spring;
          simulationForceX[targetIndex] -= dx * spring;
          simulationForceY[targetIndex] -= dy * spring;
        });

        let maxVelocity = 0;

        graphNodes.forEach((node, index) => {
          const anchorStrength = node.kind === "role"
            ? 0.032
            : (node.kind === "person" ? 0.026 : 0.023);

          simulationForceX[index] += (node.tx - node.x) * anchorStrength;
          simulationForceY[index] += (node.ty - node.y) * anchorStrength;

          if (!node.fixed) {
            const damping = Math.pow(0.895, frameDelta);
            node.vx = (node.vx + simulationForceX[index] * simulationAlpha * frameDelta) * damping;
            node.vy = (node.vy + simulationForceY[index] * simulationAlpha * frameDelta) * damping;
            node.x += node.vx * frameDelta;
            node.y += node.vy * frameDelta;
            maxVelocity = Math.max(maxVelocity, Math.abs(node.vx) + Math.abs(node.vy));
          }

          const margin = node.radius + 28;
          node.x = Math.max(margin, Math.min(VIEWBOX_WIDTH - margin, node.x));
          node.y = Math.max(margin, Math.min(VIEWBOX_HEIGHT - margin - 18, node.y));
        });

        renderGraph();
        simulationAlpha *= Math.pow(0.965, frameDelta);

        const shouldContinue = simulationAlpha > 0.028 && frameCount < maxFrames && maxVelocity > 0.0025;
        simulationFrame = shouldContinue ? requestAnimationFrame(tick) : null;
      };

      simulationFrame = requestAnimationFrame(tick);
    };

    const resetGraphClasses = () => {
      nodeElements.forEach((element) => element.classList.remove("is-selected", "is-related", "is-dimmed"));
      edgeElements.forEach((element) => element.classList.remove("is-active", "is-dimmed"));
    };

    let expansionTimer = null;
    let hoveredExpansionParentId = null;

    const showAllPeopleConnections = () => {
      nodeElements.forEach((element, id) => {
        const node = nodeById.get(id);
        if (node?.kind === "person") {
          element.classList.add("is-expanded");
          element.setAttribute("tabindex", "0");
          element.setAttribute("aria-hidden", "false");
        }
      });

      graphEdges.forEach((edge) => {
        if (edge.kind === "person") edgeElements.get(edge.id)?.classList.add("is-expanded");
      });
    };

    const clearPeopleExpansion = () => {
      showAllPeopleConnections();
    };

    const expandPeopleForParent = () => {
      showAllPeopleConnections();
    };

    const selectedExpansionParentId = () => {
      const selected = nodeById.get(selectedGraphNodeId);
      return selected?.parentNodeId || selected?.id || null;
    };

    const restorePeopleExpansion = () => {
      if (expansionTimer) window.clearTimeout(expansionTimer);
      expansionTimer = window.setTimeout(() => {
        hoveredExpansionParentId = null;
        showAllPeopleConnections();
        expansionTimer = null;
      }, 120);
    };

    const selectGraphNode = (nodeId, options = {}) => {
      const { syncLeft = true } = options;
      const selectedNode = nodeById.get(nodeId);
      if (!selectedNode) return;

      selectedGraphNodeId = nodeId;
      const related = new Set([nodeId]);
      graphEdges.forEach((edge) => {
        if (edge.source === nodeId) related.add(edge.target);
        if (edge.target === nodeId) related.add(edge.source);
      });

      nodeElements.forEach((element, id) => {
        element.classList.toggle("is-selected", id === nodeId);
        element.classList.toggle("is-related", id !== nodeId && related.has(id));
        element.classList.toggle("is-dimmed", !related.has(id));
      });

      graphEdges.forEach((edge) => {
        const element = edgeElements.get(edge.id);
        if (!element) return;
        const active = edge.source === nodeId || edge.target === nodeId;
        element.classList.toggle("is-active", active);
        element.classList.toggle("is-dimmed", !active);
      });

      if (selectedNode.kind === "factory") {
        expandPeopleForParent(selectedNode.id);
        if (syncLeft) updateFactoryStack(selectedNode.factoryIndex, true, "graph");
        highlightLeftRole(selectedNode.roleId);
        return;
      }

      if (selectedNode.kind === "person") {
        expandPeopleForParent(selectedNode.parentNodeId);
        if (selectedNode.parentFactoryId) {
          if (syncLeft) updateFactoryStack(selectedNode.factoryIndex, true, "graph");
          highlightLeftRole(selectedNode.roleId);
        } else if (selectedNode.parentRoleId) {
          highlightLeftRole(selectedNode.parentRoleId);
        }
        return;
      }

      if (selectedNode.kind === "role") {
        if (graphNodes.some((node) => node.kind === "person" && node.parentNodeId === selectedNode.id)) {
          expandPeopleForParent(selectedNode.id);
        } else {
          clearPeopleExpansion();
        }
        highlightLeftRole(selectedNode.roleId);
      }
    };

    graphSelectById = selectGraphNode;

    const openGraphNodeDetails = (nodeId) => {
      const selectedNode = nodeById.get(nodeId);
      if (!selectedNode) return;

      if (selectedNode.kind === "person") {
        openPersonDialog(selectedNode.roleId, selectedNode.occupantIndex);
        return;
      }

      if (selectedNode.kind === "factory") {
        openRoleDialog(selectedNode.roleId);
        return;
      }

      if (selectedNode.kind === "role") {
        if (selectedNode.roleId === "analistas") {
          const activeRole = analysts[activeFactoryIndex];
          if (activeRole) openRoleDialog(activeRole.id);
          return;
        }
        openRoleDialog(selectedNode.roleId);
      }
    };

    const captureGraphHomeState = () => {
      graphHomeState = {
        nodes: new Map(graphNodes.map((node) => [node.id, {
          x: node.x,
          y: node.y,
          tx: node.tx,
          ty: node.ty
        }])),
        viewport: {
          x: viewState.x,
          y: viewState.y,
          scale: viewState.scale
        }
      };
    };

    const resetGraph = () => {
      selectedGraphNodeId = null;
      resetGraphClasses();

      if (simulationFrame) {
        cancelAnimationFrame(simulationFrame);
        simulationFrame = null;
      }

      if (graphMarkCurrentFactory && analysts[activeFactoryIndex]) {
        graphMarkCurrentFactory(analysts[activeFactoryIndex].id);
      }

      const homePositions = graphHomeState?.nodes || initialGraphPositions;

      graphNodes.forEach((node) => {
        const initial = homePositions.get(node.id);
        if (!initial) return;
        node.x = initial.x;
        node.y = initial.y;
        node.tx = initial.tx;
        node.ty = initial.ty;
        node.vx = 0;
        node.vy = 0;
        node.fixed = false;
      });

      showAllPeopleConnections();
      $$(".role-node", els.organizationChart).forEach((card) => card.classList.remove("is-graph-focus"));
      els.organizationChart.querySelectorAll(".org-hierarchy-v32__branch").forEach((branch) => branch.classList.remove("is-graph-focus"));

      if (graphHomeState?.viewport) {
        viewState.x = graphHomeState.viewport.x;
        viewState.y = graphHomeState.viewport.y;
        viewState.scale = graphHomeState.viewport.scale;
        applyViewportTransform();
      } else {
        fitGraphToViewport(coarsePointer ? 40 : 34);
      }

      renderGraph();
    };

    const graphRecenterButton = $("#organizationBrainRecenter");
    if (graphRecenterButton) {
      graphRecenterButton.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        resetGraph();
      });
    }

    const pointFromEvent = (event) => {
      const rect = brainSvg.getBoundingClientRect();
      const svgX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * VIEWBOX_WIDTH;
      const svgY = ((event.clientY - rect.top) / Math.max(1, rect.height)) * VIEWBOX_HEIGHT;
      return {
        svgX,
        svgY,
        graphX: (svgX - viewState.x) / viewState.scale,
        graphY: (svgY - viewState.y) / viewState.scale
      };
    };

    nodeElements.forEach((group, nodeId) => {
      group.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();

        const node = nodeById.get(nodeId);
        if (!node) return;

        const point = pointFromEvent(event);
        node.fixed = true;
        group.classList.add("is-dragging");
        dragState = {
          pointerId: event.pointerId,
          node,
          startClientX: event.clientX,
          startClientY: event.clientY,
          moved: false,
          offsetX: point.graphX - node.x,
          offsetY: point.graphY - node.y
        };
        brainSvg.setPointerCapture(event.pointerId);
      });

      const node = nodeById.get(nodeId);
      const canExpandNode = node && (
        node.kind === "factory" ||
        (node.kind === "role" && graphNodes.some((candidate) => candidate.kind === "person" && candidate.parentNodeId === node.id))
      );

      if (canExpandNode) {
        group.addEventListener("pointerenter", () => {
          if (expansionTimer) {
            window.clearTimeout(expansionTimer);
            expansionTimer = null;
          }
          hoveredExpansionParentId = node.id;
          expandPeopleForParent(node.id);
        });
        group.addEventListener("pointerleave", restorePeopleExpansion);
      }

      if (node?.kind === "person") {
        group.addEventListener("pointerenter", () => {
          if (expansionTimer) {
            window.clearTimeout(expansionTimer);
            expansionTimer = null;
          }
          hoveredExpansionParentId = node.parentNodeId;
          expandPeopleForParent(node.parentNodeId);
        });
        group.addEventListener("pointerleave", restorePeopleExpansion);
      }

      group.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        selectGraphNode(nodeId);
      });

    });

    brainSvg.addEventListener("pointermove", (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;

      const point = pointFromEvent(event);
      dragState.node.x = point.graphX - dragState.offsetX;
      dragState.node.y = point.graphY - dragState.offsetY;
      dragState.node.tx = dragState.node.x;
      dragState.node.ty = dragState.node.y;

      const movedDistance = Math.hypot(event.clientX - dragState.startClientX, event.clientY - dragState.startClientY);
      if (movedDistance > 5) dragState.moved = true;

      if (!dragRenderRaf) {
        dragRenderRaf = window.requestAnimationFrame(() => {
          dragRenderRaf = null;
          renderGraph();
        });
      }
    });

    const finishPointerInteraction = (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;

      const { node, moved } = dragState;
      node.fixed = false;
      nodeElements.get(node.id)?.classList.remove("is-dragging");
      dragState = null;

      if (dragRenderRaf) {
        window.cancelAnimationFrame(dragRenderRaf);
        dragRenderRaf = null;
      }
      renderGraph();

      try { brainSvg.releasePointerCapture(event.pointerId); } catch (_) { /* noop */ }

      if (!moved) {
        const now = performance.now();
        const isDoubleActivation = lastGraphActivation.nodeId === node.id && (now - lastGraphActivation.at) <= 360;

        selectGraphNode(node.id);

        if (isDoubleActivation) {
          openGraphNodeDetails(node.id);
          lastGraphActivation = { nodeId: null, at: 0 };
        } else {
          lastGraphActivation = { nodeId: node.id, at: now };
        }
      }

      simulationAlpha = 0.30;
      runSimulation();
    };

    brainSvg.addEventListener("pointerup", finishPointerInteraction);
    brainSvg.addEventListener("pointercancel", finishPointerInteraction);


    if ("IntersectionObserver" in window) {
      const graphObserver = new IntersectionObserver(entries => {
        graphVisible = entries.some(entry => entry.isIntersecting);
        if (graphVisible && !simulationFrame && simulationAlpha > .028) runSimulation();
      }, {rootMargin:"180px"});
      graphObserver.observe(brainSvg);
    }
    showAllPeopleConnections();
    renderGraph();
    scheduleGraphFit();
    runSimulation();

    window.setTimeout(scheduleGraphFit, 220);
    window.setTimeout(scheduleGraphFit, 560);
    window.setTimeout(captureGraphHomeState, 3200);
    window.addEventListener("resize", () => {
      scheduleGraphFit();
      window.setTimeout(captureGraphHomeState, 180);
    }, { passive: true });
    window.addEventListener("orientationchange", () => {
      scheduleGraphFit();
      window.setTimeout(captureGraphHomeState, 220);
    }, { passive: true });
  };

  const openPersonDialog = (roleId, occupantIndex) => {
    const role = getRoleById(roleId);
    const occupant = role && Array.isArray(role.occupants) ? role.occupants[occupantIndex] : null;
    if (!role || !occupant || !els.personDialog) return;

    els.personDialogTitle.textContent = occupant.name;
    els.personDialogRole.textContent = `${role.title} · ${occupant.label || role.group}`;
    els.personDialogEmail.textContent = occupant.email || "Não informado";
    els.personDialogPhone.textContent = occupant.phone || "Não informado";
    els.personDialogLocation.textContent = occupant.location || "Não informado";
    els.personDialogFocus.textContent = occupant.focus || role.summary || "Não informado";

    if (typeof els.personDialog.showModal === "function") {
      els.personDialog.showModal();
    } else {
      els.personDialog.setAttribute("open", "");
    }
  };

  const openResponsibilityDialog = (responsibilityId) => {
    const item = responsibilities.find((entry) => entry.id === responsibilityId);
    if (!item || !els.responsibilityDialog) return;

    els.responsibilityDialogTitle.textContent = item.title;
    els.responsibilityDialogSummary.textContent = item.text;
    const details = Array.isArray(item.details) && item.details.length ? item.details : [item.text];
    els.responsibilityDialogDetails.innerHTML = details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("");

    if (typeof els.responsibilityDialog.showModal === "function") {
      els.responsibilityDialog.showModal();
    } else {
      els.responsibilityDialog.setAttribute("open", "");
    }
  };

  const renderResponsibilities = () => {
    if (!els.responsibilityGrid) return;
    els.responsibilityGrid.innerHTML = responsibilities.map((item) => `
      <button class="responsibility-card reveal" type="button" data-responsibility-id="${escapeHtml(item.id)}">
        <span class="resp-aura" aria-hidden="true"></span>
        <span class="resp-grid" aria-hidden="true"></span>
        <span class="resp-corner corner-top" aria-hidden="true"></span>
        <span class="resp-corner corner-bottom" aria-hidden="true"></span>
        <span class="resp-index">${escapeHtml(item.index)}</span>
        <div class="resp-icon">${responsibilityIconMap[item.icon] || responsibilityIconMap.spark}</div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.text)}</p>
        <div class="resp-action">Ver mais detalhes <b aria-hidden="true">+</b></div>
      </button>
    `).join("");

    $$(".responsibility-card", els.responsibilityGrid).forEach((card) => {
      card.addEventListener("click", () => openResponsibilityDialog(card.dataset.responsibilityId));
    });
  };

  const getSystemByReference = (reference) => systems.find((system) => system.id === reference || system.name === reference);

  const getStepSystems = (step) => (step.systems || [])
    .map((reference) => getSystemByReference(reference))
    .filter(Boolean);

  const processSystemsMarkup = (step) => {
    const linkedSystems = getStepSystems(step);
    if (!linkedSystems.length) {
      return '<p class="process-system-empty">Nenhum sistema da Central de Aplicações foi vinculado a esta etapa.</p>';
    }

    return `<div class="process-system-grid">${linkedSystems.map((system) => {
      const icon = systemIconMap[system.icon] || systemIconMap.monitor;
      const canOpen = system.status === "active" && Boolean(String(system.url || "").trim());
      return `
        <button class="process-system-card tone-${escapeHtml(system.tone || "red")}${canOpen ? " is-openable" : ""}" type="button" data-process-system-id="${escapeHtml(system.id)}">
          <span class="process-system-icon">${icon}</span>
          <span class="process-system-copy">
            <strong>${escapeHtml(system.name)}</strong>
            <small>${escapeHtml(system.category)}</small>
          </span>
          <span class="process-system-status status-${escapeHtml(system.status)}">${escapeHtml(system.statusLabel || "Disponível")}</span>
        </button>`;
    }).join("")}</div>`;
  };

  const PROCESS_SEARCH_STOP_WORDS = new Set([
    "a", "as", "o", "os", "de", "da", "das", "do", "dos", "e", "em", "na", "nas", "no", "nos",
    "para", "por", "com", "um", "uma", "uns", "umas", "ao", "aos"
  ]);

  const processSearchFields = (step) => {
    const linkedSystems = getStepSystems(step);
    return [
      { label: "Etapa", weight: 10, values: [step.phase, step.title, step.summary] },
      { label: "Objetivo", weight: 9, values: [step.objective] },
      { label: "Entradas", weight: 7, values: step.inputs || [] },
      { label: "Atividades", weight: 9, values: step.activities || [] },
      { label: "Saídas", weight: 7, values: step.outputs || [] },
      { label: "Responsáveis", weight: 8, values: step.roles || [] },
      {
        label: "Sistemas",
        weight: 6,
        values: linkedSystems.flatMap((system) => [
          system.name,
          system.category,
          system.description,
          ...(Array.isArray(system.details) ? system.details : [])
        ])
      }
    ];
  };

  const processSearchTokens = (value) => {
    const rawTokens = normalizeText(value).match(/[a-z0-9]+/g) || [];
    const meaningful = rawTokens.filter((token) => token.length > 1 && !PROCESS_SEARCH_STOP_WORDS.has(token));
    return meaningful.length ? meaningful : rawTokens.filter((token) => token.length > 1);
  };

  const processTokenMatches = (token, text) => {
    if (!token || !text) return false;
    if (text.includes(token)) return true;
    return text.split(/\s+/).some((word) => word.startsWith(token));
  };

  const getProcessSearchMatch = (step, rawQuery) => {
    const query = normalizeText(rawQuery);
    const tokens = processSearchTokens(rawQuery);
    if (!query || !tokens.length) return { hit: false, score: 0, labels: [], coverage: 0 };

    let score = 0;
    const matchedTokens = new Set();
    const matchedLabels = new Set();
    const fields = processSearchFields(step);

    fields.forEach((field) => {
      const text = normalizeText((field.values || []).filter(Boolean).join(" "));
      if (!text) return;

      if (text.includes(query)) {
        score += field.weight * 2;
        matchedLabels.add(field.label);
      }

      tokens.forEach((token) => {
        if (!processTokenMatches(token, text)) return;
        matchedTokens.add(token);
        matchedLabels.add(field.label);
        score += field.weight;
      });
    });

    const coverage = matchedTokens.size / tokens.length;
    if (coverage === 1) score += 14;
    else score += Math.round(coverage * 6);

    return {
      hit: matchedTokens.size > 0,
      score,
      labels: Array.from(matchedLabels),
      coverage
    };
  };

  const renderProcessMap = () => {
    if (!els.processMap) return;
    const selectedIndex = processSteps.findIndex((step) => step.id === state.selectedProcessId);
    const search = normalizeText(state.processSearch);
    const matches = processSteps.map((step) => ({ step, match: getProcessSearchMatch(step, state.processSearch) }));
    const bestScore = search ? Math.max(0, ...matches.map((item) => item.match.score)) : 0;
    els.processMap.innerHTML = "";

    matches.forEach(({ step, match }, index) => {
      const wrap = document.createElement("div");
      wrap.className = "process-step-wrap";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "process-node";
      button.dataset.processId = step.id;

      if (selectedIndex >= 0) {
        button.classList.toggle("is-selected", index === selectedIndex);
        button.classList.toggle("is-past", index < selectedIndex);
        button.classList.toggle("is-future", index > selectedIndex);
      }

      if (search) {
        button.classList.toggle("is-search-hit", match.hit);
        button.classList.toggle("is-search-best", match.hit && match.score === bestScore && bestScore > 0);
        button.classList.toggle("is-search-miss", !match.hit);
        if (match.hit && match.labels.length) {
          button.title = `Relacionado por: ${match.labels.join(", ")}`;
        }
      }

      button.innerHTML = `
        <span class="process-number">${escapeHtml(step.number)}</span>
        <span class="process-phase">${escapeHtml(step.phase)}</span>
        <strong>${escapeHtml(step.title)}</strong>
        <p>${escapeHtml(step.summary)}</p>
        <span class="process-more">Explorar etapa +</span>
      `;

      button.addEventListener("click", () => selectProcess(step.id, true));
      wrap.appendChild(button);

      if (index < processSteps.length - 1) {
        const connector = document.createElement("span");
        connector.className = `process-connector${selectedIndex > index ? " is-active" : ""}`;
        connector.setAttribute("aria-hidden", "true");
        wrap.appendChild(connector);
      }

      els.processMap.appendChild(wrap);
    });

  };

  const listMarkup = (items) => `<ul>${(items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;

  const renderProcessDetail = () => {
    if (!els.processDetail) return;
    const step = processSteps.find((item) => item.id === state.selectedProcessId);

    if (!step) {
      els.processDetail.innerHTML = '<div class="process-detail-empty"><div><strong>Selecione uma etapa do fluxo.</strong><br>Os detalhes serão apresentados aqui sem tirar o usuário do contexto do processo.</div></div>';
      return;
    }

    const roleChips = (step.roles || []).map((role) => `<span class="process-role-chip">${escapeHtml(role)}</span>`).join("");

    els.processDetail.innerHTML = `
      <div class="process-detail-grid">
        <div class="process-detail-intro">
          <span>ETAPA ${escapeHtml(step.number)} · ${escapeHtml(step.phase)}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.objective)}</p>
        </div>
        <div class="process-detail-content">
          <section class="detail-block"><h4>Entradas</h4>${listMarkup(step.inputs)}</section>
          <section class="detail-block"><h4>Atividades</h4>${listMarkup(step.activities)}</section>
          <section class="detail-block"><h4>Saídas</h4>${listMarkup(step.outputs)}</section>
          <section class="detail-block detail-block--resources">
            <div class="process-resource-group">
              <h4>Responsáveis</h4>
              <div class="process-role-list">${roleChips || '<span class="process-role-chip">Não informado</span>'}</div>
            </div>
            <div class="process-resource-group process-resource-group--systems">
              <h4>Sistemas vinculados</h4>
              ${processSystemsMarkup(step)}
            </div>
          </section>
        </div>
      </div>
    `;

    $$(".process-system-card", els.processDetail).forEach((button) => {
      button.addEventListener("click", () => {
        const system = getSystemByReference(button.dataset.processSystemId);
        if (system) openSystem(system);
      });
    });
  };

  const selectProcess = (id, scrollDetail = false) => {
    if (state.selectedProcessId !== id) trackPortalMetric("processViews");
    state.selectedProcessId = id;
    renderProcessMap();
    renderProcessDetail();

    if (scrollDetail && els.processDetail) {
      const node = $(`.process-node[data-process-id="${CSS.escape(id)}"]`, els.processMap);
      if (node) node.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
      window.setTimeout(() => {
        els.processDetail.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }, reduceMotion ? 0 : 180);
    }
  };

  const renderProcess = () => {
    renderProcessMap();
    renderProcessDetail();
  };

  const trainingSessionFiles = new Map();
  for(const material of window.PORTAL_TRAINING_FILES || []) {
    const entries=trainingSessionFiles.get(material.topic)||[];
    entries.push({file:{name:material.name,size:material.size},url:material.path.split('/').map(encodeURIComponent).join('/'),persisted:true,blocks:material.blocks});
    trainingSessionFiles.set(material.topic,entries);
  }
  const trainingAccept = ".doc,.docx,.ppt,.pptx,.pdf,.xls,.xlsx,.csv,.txt,.md,.mp4,.mov,.avi,.mkv,.webm,.mp3,.wav,.ogg,.png,.jpg,.jpeg,.webp,.gif";

  const formatTrainingFileSize = (bytes) => {
    const value = Number(bytes || 0);
    if (value < 1024) return `${value} B`;
    if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
    if (value < 1024 * 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)} MB`;
    return `${(value / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  };

  const trainingExtension = (name) => {
    const parts = String(name || "").split(".");
    return parts.length > 1 ? parts.pop().toUpperCase() : "ARQ";
  };

  const trainingFileKind = (file) => {
    const extension = trainingExtension(file?.name);
    const type = String(file?.type || "").toLowerCase();

    if (type === "application/pdf" || extension === "PDF") return "pdf";
    if (type.startsWith("image/") || ["PNG", "JPG", "JPEG", "WEBP", "GIF"].includes(extension)) return "image";
    if (type.startsWith("video/") || ["MP4", "MOV", "AVI", "MKV", "WEBM"].includes(extension)) return "video";
    if (type.startsWith("audio/") || ["MP3", "WAV", "OGG"].includes(extension)) return "audio";
    if (type.startsWith("text/") || ["TXT", "MD", "CSV"].includes(extension)) return "text";
    if (["DOC", "DOCX", "PPT", "PPTX", "XLS", "XLSX"].includes(extension)) return "office";
    return "other";
  };

  const trainingPreviewLabel = (kind) => ({
    pdf: "PDF",
    image: "Imagem",
    video: "Vídeo",
    audio: "Áudio",
    text: "Texto",
    office: "Documento Office",
    other: "Arquivo"
  }[kind] || "Arquivo");

  const renderTrainingPreview = async (topicId, entryIndex, container) => {
    if (!container) return;
    const entries = trainingSessionFiles.get(topicId) || [];
    const entry = entries[entryIndex];

    if (!entry) {
      container.innerHTML = `
        <div class="training-preview-empty">
          <span class="training-preview-empty__icon" aria-hidden="true">▣</span>
          <strong>Visualização prévia</strong>
          <p>Selecione <b>Abrir</b> em um material para visualizar o conteúdo aqui sem iniciar o download.</p>
        </div>
      `;
      return;
    }

    const kind = trainingFileKind(entry.file);
    const safeName = escapeHtml(entry.file.name);
    const safeUrl = escapeHtml(entry.url);

    container.innerHTML = `
      <div class="training-preview-header">
        <div>
          <span>${escapeHtml(trainingPreviewLabel(kind))}</span>
          <strong title="${safeName}">${safeName}</strong>
        </div>
        <div class="training-preview-header-actions">
          <small>${escapeHtml(formatTrainingFileSize(entry.file.size))}</small>
          ${container.dataset.trainingModal === "true" ? "" : `
            <button class="training-preview-expand" type="button" data-training-preview-expand aria-label="Ampliar visualização" title="Ampliar visualização">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"></path></svg>
            </button>
          `}
        </div>
      </div>
      <div class="training-preview-content" data-training-preview-content></div>
    `;

    const content = $("[data-training-preview-content]", container);
    const expandButton = $("[data-training-preview-expand]", container);
    expandButton?.addEventListener("click", () => openTrainingViewer(topicId, entryIndex));
    if (!content) return;

    if (kind === "pdf") {
      content.innerHTML = `<iframe class="training-preview-frame" src="${safeUrl}#toolbar=1&navpanes=0" title="Visualização de ${safeName}"></iframe>`;
      return;
    }

    if (kind === "image") {
      content.innerHTML = `<img class="training-preview-image" src="${safeUrl}" alt="Pré-visualização de ${safeName}">`;
      return;
    }

    if (kind === "video") {
      content.innerHTML = `<video class="training-preview-video" src="${safeUrl}" controls preload="metadata">Seu navegador não suporta a reprodução deste vídeo.</video>`;
      return;
    }

    if (kind === "audio") {
      content.innerHTML = `<div class="training-preview-media"><audio src="${safeUrl}" controls preload="metadata">Seu navegador não suporta a reprodução deste áudio.</audio></div>`;
      return;
    }

    if (kind === "text") {
      content.innerHTML = '<div class="training-preview-loading">Preparando visualização...</div>';
      try {
        const value = await entry.file.text();
        content.innerHTML = `<pre class="training-preview-text">${escapeHtml(value.slice(0, 120000))}</pre>`;
      } catch {
        content.innerHTML = '<div class="training-preview-unavailable"><strong>Não foi possível ler este arquivo.</strong><p>Use a opção Baixar se precisar acessar o conteúdo localmente.</p></div>';
      }
      return;
    }

    if (kind === "office" && entry.blocks?.length) {
      content.innerHTML='<div class="training-extracted"><p>Texto do material. Consulte o documento original para imagens e formatação.</p>'+entry.blocks.map(b=>`<p><small>${escapeHtml(b.location)}</small><br>${escapeHtml(b.text)}</p>`).join('')+'</div>';return;
    }
    if (kind === "office") {
      content.innerHTML = `
        <div class="training-preview-unavailable training-preview-unavailable--office">
          <span>${escapeHtml(trainingExtension(entry.file.name))}</span>
          <strong>Pré-visualização web não disponível nesta versão estática.</strong>
          <p>O portal não possui um renderizador de documentos Office. O arquivo não será baixado automaticamente. Use <b>Baixar</b> somente quando quiser salvar ou abrir o material no aplicativo correspondente.</p>
        </div>
      `;
      return;
    }

    content.innerHTML = `
      <div class="training-preview-unavailable">
        <strong>Este formato não possui pré-visualização nativa no navegador.</strong>
        <p>O material permanece anexado nesta sessão. Use Baixar somente quando quiser acessar o arquivo externamente.</p>
      </div>
    `;
  };

  const openTrainingViewer = (topicId, entryIndex) => {
    if (!els.trainingViewerDialog || !els.trainingViewerBody) return;
    const entries = trainingSessionFiles.get(topicId) || [];
    const entry = entries[entryIndex];
    if (!entry) return;

    if (els.trainingViewerTitle) els.trainingViewerTitle.textContent = entry.file?.name || "Material de apoio";
    renderTrainingPreview(topicId, entryIndex, els.trainingViewerBody);

    if (typeof els.trainingViewerDialog.showModal === "function") els.trainingViewerDialog.showModal();
    else els.trainingViewerDialog.setAttribute("open", "");
  };

  const closeTrainingViewer = () => {
    if (!els.trainingViewerDialog) return;
    if (typeof els.trainingViewerDialog.close === "function") els.trainingViewerDialog.close();
    else els.trainingViewerDialog.removeAttribute("open");
  };

  const renderTrainingFileList = (topicId, container, previewContainer) => {
    if (!container) return;
    const entries = trainingSessionFiles.get(topicId) || [];

    if (!entries.length) {
      container.innerHTML = `
        <div class="training-files-empty">
          <strong>Nenhum material anexado nesta sessão.</strong>
          <span>Adicione documentos, apresentações, vídeos ou arquivos de apoio para este treinamento.</span>
        </div>
      `;
      renderTrainingPreview(topicId, -1, previewContainer);
      return;
    }

    container.innerHTML = entries.map((entry, index) => `
      <div class="training-file-row">
        <span class="training-file-type">${escapeHtml(trainingExtension(entry.file.name))}</span>
        <span class="training-file-copy">
          <strong title="${escapeHtml(entry.file.name)}">${escapeHtml(entry.file.name)}</strong>
          <small>${escapeHtml(formatTrainingFileSize(entry.file.size))} · ${escapeHtml(trainingPreviewLabel(trainingFileKind(entry.file)))}</small>
        </span>
        <span class="training-file-actions">
          <button class="training-file-open" type="button" data-training-file-open="${index}">Abrir</button>
          <a class="training-file-download" href="${escapeHtml(entry.url)}" download="${escapeHtml(entry.file.name)}">Baixar</a>
        </span>
      </div>
    `).join("");

    $$('[data-training-file-open]', container).forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.trainingFileOpen);
        renderTrainingPreview(topicId, index, previewContainer);
        if (window.innerWidth < 980) previewContainer?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      });
    });


  };

  const attachTrainingFiles = (topicId, files, container, previewContainer) => {
    const selected = Array.from(files || []);
    if (!selected.length) return;

    const current = trainingSessionFiles.get(topicId) || [];
    const firstNewIndex = current.length;
    selected.forEach((file) => {
      current.push({ file, url: URL.createObjectURL(file) });
    });
    trainingSessionFiles.set(topicId, current);
    renderTrainingFileList(topicId, container, previewContainer);
    renderTrainingPreview(topicId, firstNewIndex, previewContainer);
    showToast(`${selected.length} ${selected.length === 1 ? "material anexado" : "materiais anexados"} nesta sessão.`);
  };

  const filteredTrainingTopics = () => {
    const query = normalizeText(state.trainingSearch);
    if (!query) return trainingTopics;
    const tokens = query.split(/\s+/).filter(Boolean);
    return trainingTopics.filter((topic) => {
      const haystack = normalizeText([topic.index, topic.title, topic.description, topic.orientation].join(" "));
      return tokens.every((token) => haystack.includes(token));
    });
  };

  const renderTrainingDetail = (topicId) => {
    if (!els.trainingDetailPanel) return;
    const topic = trainingTopics.find((item) => item.id === topicId) || trainingTopics[0];
    if (!topic) {
      els.trainingDetailPanel.innerHTML = '<div class="training-detail-empty">Nenhum treinamento cadastrado.</div>';
      return;
    }

    state.selectedTrainingId = topic.id;
    const currentIndex = trainingTopics.findIndex((item) => item.id === topic.id);
    const previous = trainingTopics[(currentIndex - 1 + trainingTopics.length) % trainingTopics.length];
    const next = trainingTopics[(currentIndex + 1) % trainingTopics.length];
    const fileCount = (trainingSessionFiles.get(topic.id) || []).length;

    els.trainingDetailPanel.innerHTML = `
      <div class="training-detail-topline">
        <div class="training-detail-identity">
          <span class="training-detail-index">${escapeHtml(topic.index)}</span>
          <div>
            <small>TREINAMENTO SAP · ENGENHARIA DE PROCESSOS</small>
            <h3>${escapeHtml(topic.title)}</h3>
          </div>
        </div>
        <div class="training-detail-navigation" aria-label="Alternar treinamento">
          <button type="button" data-training-prev title="${escapeHtml(previous.title)}" aria-label="Treinamento anterior">←</button>
          <span>${String(currentIndex + 1).padStart(2, "0")} / ${String(trainingTopics.length).padStart(2, "0")}</span>
          <button type="button" data-training-next title="${escapeHtml(next.title)}" aria-label="Próximo treinamento">→</button>
        </div>
      </div>

      <div class="training-detail-scroll" tabindex="0" role="region" aria-label="Materiais e visualização do treinamento">
      <div class="training-detail-intro">
        <span>VISÃO GERAL</span>
        <p>${escapeHtml(topic.description)}</p>
      </div>

      <div class="training-guidance-panel">
        <div class="training-guidance-icon" aria-hidden="true">01</div>
        <div>
          <span>O QUE SERÁ APRESENTADO</span>
          <p>${escapeHtml(topic.orientation)}</p>
        </div>
      </div>

      <div class="training-material-workspace" data-training-dropzone>
        <section class="training-resource-panel">
          <div class="training-resource-heading">
            <div>
              <span>MATERIAIS DE APOIO</span>
              <strong>${fileCount} ${fileCount === 1 ? "material disponível" : "materiais disponíveis"}</strong>
            </div>
            <button class="training-attach-button" type="button" data-training-attach>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
              Anexar material
            </button>
            <input class="training-file-input" type="file" multiple accept="${trainingAccept}" hidden>
          </div>
          <div class="training-drop-hint">Arraste arquivos para esta área ou use <strong>Anexar material</strong>.</div>
          <div class="training-file-list" data-training-file-list></div>
        </section>

        <section class="training-preview-panel" data-training-preview aria-label="Visualização prévia do material"></section>
      </div>
      </div>
    `;


    const fileList = $("[data-training-file-list]", els.trainingDetailPanel);
    const preview = $("[data-training-preview]", els.trainingDetailPanel);
    const input = $(".training-file-input", els.trainingDetailPanel);
    const attachButton = $("[data-training-attach]", els.trainingDetailPanel);
    const dropzone = $("[data-training-dropzone]", els.trainingDetailPanel);

    renderTrainingFileList(topic.id, fileList, preview);
    renderTrainingPreview(topic.id, -1, preview);
    els.trainingDetailPanel.querySelector(".training-detail-scroll").scrollTop = 0;

    attachButton?.addEventListener("click", () => input?.click());
    input?.addEventListener("change", () => {
      attachTrainingFiles(topic.id, input.files, fileList, preview);
      input.value = "";
      renderTrainingCatalog();
    });

    dropzone?.addEventListener("dragover", (event) => {
      event.preventDefault();
      dropzone.classList.add("is-dragging-file");
    });
    dropzone?.addEventListener("dragleave", () => dropzone.classList.remove("is-dragging-file"));
    dropzone?.addEventListener("drop", (event) => {
      event.preventDefault();
      dropzone.classList.remove("is-dragging-file");
      attachTrainingFiles(topic.id, event.dataTransfer?.files, fileList, preview);
      renderTrainingCatalog();
    });

    $("[data-training-prev]", els.trainingDetailPanel)?.addEventListener("click", () => selectTrainingTopic(previous.id));
    $("[data-training-next]", els.trainingDetailPanel)?.addEventListener("click", () => selectTrainingTopic(next.id));
  };

  const renderTrainingCatalog = () => {
    if (!els.trainingCatalog) return;
    const list = filteredTrainingTopics();

    if (els.trainingResultCount) {
      els.trainingResultCount.textContent = `${String(list.length).padStart(2, "0")} ${list.length === 1 ? "tópico disponível" : "tópicos disponíveis"}`;
    }
    if (els.trainingClearSearch) els.trainingClearSearch.hidden = !state.trainingSearch;

    if (!list.length) {
      els.trainingCatalog.innerHTML = `
        <div class="training-catalog-empty">
          <strong>Nenhum treinamento encontrado.</strong>
          <span>Altere o termo pesquisado para visualizar outros tópicos.</span>
        </div>
      `;
      return;
    }

    els.trainingCatalog.innerHTML = list.map((topic) => {
      const fileCount = (trainingSessionFiles.get(topic.id) || []).length;
      const selected = topic.id === state.selectedTrainingId;
      return `
        <button class="training-topic-button${selected ? " is-active" : ""}" type="button" data-training-id="${escapeHtml(topic.id)}" aria-pressed="${selected}">
          <span class="training-topic-index">${escapeHtml(topic.index)}</span>
          <span class="training-topic-copy">
            <strong>${escapeHtml(topic.title)}</strong>
            <small>${fileCount ? `${fileCount} ${fileCount === 1 ? "material" : "materiais"}` : "Sem material anexado"}</small>
          </span>
          <span class="training-topic-arrow" aria-hidden="true">→</span>
        </button>
      `;
    }).join("");

    $$("[data-training-id]", els.trainingCatalog).forEach((button) => {
      button.addEventListener("click", () => selectTrainingTopic(button.dataset.trainingId));
    });
  };

  function selectTrainingTopic(topicId, options = {}) {
    const topic = trainingTopics.find((item) => item.id === topicId);
    if (!topic) return;
    state.selectedTrainingId = topic.id;
    renderTrainingCatalog();
    renderTrainingDetail(topic.id);
    if (options.scroll === true) {
      els.trainingDetailPanel?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }
  }

  const renderTrainings = () => {
    if (!els.trainingCatalog || !els.trainingDetailPanel) return;
    if (!state.selectedTrainingId && trainingTopics.length) state.selectedTrainingId = trainingTopics[0].id;

    if (els.closeTrainingViewer && !els.closeTrainingViewer.dataset.bound) {
      els.closeTrainingViewer.dataset.bound = "true";
      els.closeTrainingViewer.addEventListener("click", closeTrainingViewer);
    }

    if (els.trainingViewerDialog && !els.trainingViewerDialog.dataset.bound) {
      els.trainingViewerDialog.dataset.bound = "true";
      els.trainingViewerDialog.addEventListener("click", (event) => {
        if (event.target === els.trainingViewerDialog) closeTrainingViewer();
      });
    }

    renderTrainingCatalog();
    renderTrainingDetail(state.selectedTrainingId);

    if (els.trainingSearch && !els.trainingSearch.dataset.bound) {
      els.trainingSearch.dataset.bound = "true";
      els.trainingSearch.addEventListener("input", () => {
        state.trainingSearch = els.trainingSearch.value;
        const list = filteredTrainingTopics();
        if (list.length && !list.some((topic) => topic.id === state.selectedTrainingId)) {
          state.selectedTrainingId = list[0].id;
          renderTrainingDetail(state.selectedTrainingId);
        }
        renderTrainingCatalog();
      });
    }

    if (els.trainingClearSearch && !els.trainingClearSearch.dataset.bound) {
      els.trainingClearSearch.dataset.bound = "true";
      els.trainingClearSearch.addEventListener("click", () => {
        state.trainingSearch = "";
        if (els.trainingSearch) {
          els.trainingSearch.value = "";
          els.trainingSearch.focus();
        }
        renderTrainingCatalog();
      });
    }
  };

  window.addEventListener("pagehide", () => {
    trainingSessionFiles.forEach((entries) => {
      entries.forEach((entry) => {
        if (entry.url?.startsWith("blob:")) URL.revokeObjectURL(entry.url);
      });
    });
  });

  const openSapDetailDialog = (nodeId) => {
    const detail = sapFlowDetails[nodeId];
    if (!detail || !els.sapDetailDialog) return;

    trackPortalMetric("sapViews");
    if (els.sapDetailOwner) els.sapDetailOwner.textContent = detail.owner || "Fluxo SAP";
    if (els.sapDetailTitle) els.sapDetailTitle.textContent = detail.title || "Etapa do fluxo";
    if (els.sapDetailSummary) els.sapDetailSummary.textContent = detail.summary || "";
    if (els.sapDetailContext) els.sapDetailContext.textContent = detail.context || "";
    if (els.sapDetailNext) els.sapDetailNext.textContent = detail.next || "";

    const hasCritical = Boolean(detail.critical);
    if (els.sapDetailCritical) {
      els.sapDetailCritical.hidden = !hasCritical;
      els.sapDetailCritical.textContent = hasCritical ? `Ponto crítico ${detail.critical}` : "";
    }
    if (els.sapMicroflowPanel) els.sapMicroflowPanel.hidden = !hasCritical;
    if (els.sapMicroflowNumber) els.sapMicroflowNumber.textContent = hasCritical ? detail.critical : "";

    $$("[data-sap-node]").forEach((node) => node.classList.toggle("is-selected", node.dataset.sapNode === nodeId));

    if (typeof els.sapDetailDialog.showModal === "function") {
      els.sapDetailDialog.showModal();
    } else {
      els.sapDetailDialog.setAttribute("open", "");
    }
  };

  const resizeSapFlowCanvas = () => {
    const viewport = document.getElementById("sapSwimlaneViewport");
    const stage = viewport ? $(".sap-swimlane-stage", viewport) : null;
    const canvas = document.getElementById("sapSwimlaneCanvas");
    if (!viewport || !stage || !canvas) return;

    const baseWidth = 1320;
    const baseHeight = 740;
    const styles = window.getComputedStyle(viewport);
    const paddingX = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
    const paddingY = (parseFloat(styles.paddingTop) || 0) + (parseFloat(styles.paddingBottom) || 0);
    const availableWidth = Math.max(viewport.clientWidth - paddingX, 280);
    const widthScale = availableWidth / baseWidth;
    const scale = Math.min(widthScale, 1.16);
    const scaledWidth = Math.floor(baseWidth * scale);
    const scaledHeight = Math.floor(baseHeight * scale);

    canvas.style.transform = `scale(${scale})`;
    stage.style.width = `${scaledWidth}px`;
    stage.style.maxWidth = "100%";
    stage.style.height = `${scaledHeight}px`;
    viewport.style.height = `${Math.ceil(scaledHeight + paddingY)}px`;
    viewport.style.setProperty("--sap-flow-scale", scale.toFixed(4));
  };

  const initSapFlowInteractions = () => {
    $$("[data-sap-node]").forEach((node) => {
      const open = () => openSapDetailDialog(node.dataset.sapNode);
      node.addEventListener("click", open);
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });
  };

  let stopSectionNavigation = () => {};
  const setActiveNavigation = (sectionId) => {
    $$(".nav-link").forEach(link => {
      const selected = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("is-active", selected);
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  const scrollToSection = (hash) => {
    const target = document.querySelector(hash);
    if (!target) return;
    stopSectionNavigation();

    // Off-screen sections otherwise occupy a 900px placeholder. Resolve all
    // preceding deferred sections before calculating the actual destination.
    $$(".portal-deferred-section").forEach(section => {
      if (section === target || (section.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        section.classList.add("portal-navigation-measured");
      }
    });
    const heading = target.querySelector(".section-heading, .sap-flow-heading") || target;
    heading.classList.add("is-visible", "portal-nav-heading");
    const destination = () => {
      const headerBottom = Math.max(0, $(".topbar")?.getBoundingClientRect().bottom || 0);
      const top = window.scrollY + heading.getBoundingClientRect().top - headerBottom - 24;
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      return Math.max(0, Math.min(max, top));
    };

    let settleTimer = 0, limitTimer = 0, observer = null, stopped = false;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      clearTimeout(settleTimer); clearTimeout(limitTimer);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("scrollend", settle);
      ["wheel", "touchstart", "pointerdown", "keydown"].forEach(type => window.removeEventListener(type, stop, true));
    };
    const settle = () => {
      if (stopped) return;
      const top = destination();
      // Correct font/layout changes once motion settles, without restarting it.
      if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" });
      setActiveNavigation(target.id);
    };
    const schedule = () => {
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 160);
    };
    stopSectionNavigation = stop;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scrollend", settle);
    // A manual gesture always takes precedence over automatic alignment.
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach(type => window.addEventListener(type, stop, { capture: true, passive: true }));
    if (window.ResizeObserver) {
      observer = new ResizeObserver(schedule);
      observer.observe(document.body);
    }
    limitTimer = window.setTimeout(stop, 2500);
    window.scrollTo({ top: destination(), behavior: reduceMotion ? "instant" : "smooth" });
    schedule();
  };

  const highlightElement = (element, className = "is-global-target", duration = 2600) => {
    if (!element) return;
    element.classList.add(className);
    window.setTimeout(() => element.classList.remove(className), duration);
  };

  const globalSearchIndex = () => {
    const items = [];
    const add = (entry) => items.push({ ...entry, normalizedLabel: normalizeText(entry.label), haystack: normalizeText(entry.haystack || entry.label) });

    [
      ["inicio", "Início do Portal", "engenharia processos tecnologia operação portal"],
      ["sistemas", "Central de Aplicações", "sistemas aplicações soluções digitais acesso"],
      ["estrutura", "Estrutura da Área", "estrutura gerente supervisor analistas organograma pessoas"],
      ["responsabilidades", "Responsabilidades", "responsabilidades métodos tempos industrialização capacidade desempenho melhoria padronização dados suporte"],
      ["processos", "Mapa de Processos", "processos demanda diagnóstico estudo validação implantação desempenho padronização"],
      ["mes", "MES · Máquinas e unidades", "mes teep máquinas postos centros trabalho tablets unidades setores tipos apontamento mapa brasil"],
      ["fluxo-sap", "Fluxo SAP", "sap pedidos fabricação macrofluxo programação mrp listas técnicas"],
      ["treinamentos", "Treinamentos da Engenharia de Processos", "treinamentos sap passo a passo centro de trabalho roteiro versão produção materiais documentos variante pedidos vendas listas técnicas anexos"],
      ["sobre-portal", "Sobre o Portal", "menos caminhos contexto decidir executar evolução engenharia de processos"]
    ].forEach(([section, label, keywords]) => {
      const sectionText = document.getElementById(section)?.innerText || "";
      add({ type: "section", typeLabel: "Seção", label, context: "Navegação do portal", section, haystack: `${label} ${keywords} ${sectionText}` });
    });

    systems.forEach((system) => add({
      type: "system", typeLabel: "Aplicação", label: system.name, context: system.category, id: system.id, section: "sistemas",
      haystack: [system.name, system.category, system.description, ...(system.details || [])].join(" ")
    }));

    organization.roles.forEach((role) => {
      add({ type: "role", typeLabel: "Cargo", label: role.title, context: role.group, id: role.id, section: "estrutura", haystack: [role.title, role.group, role.summary, ...(role.responsibilities || [])].join(" ") });
      (role.occupants || []).forEach((occupant, occupantIndex) => add({
        type: "person", typeLabel: "Colaborador", label: occupant.name, context: `${role.title} · ${occupant.label || role.group}`, roleId: role.id, occupantIndex, section: "estrutura",
        haystack: [occupant.name, occupant.label, occupant.focus, occupant.location, occupant.email, role.title, role.group].join(" ")
      }));
    });

    responsibilities.forEach((item) => add({
      type: "responsibility", typeLabel: "Responsabilidade", label: item.title, context: item.text, id: item.id, section: "responsabilidades",
      haystack: [item.title, item.text, ...(item.details || [])].join(" ")
    }));

    processSteps.forEach((step) => add({
      type: "process", typeLabel: `Processo ${step.number}`, label: step.title, context: `${step.phase} · ${step.summary}`, id: step.id, section: "processos",
      haystack: [step.number, step.phase, step.title, step.summary, step.objective, ...(step.inputs || []), ...(step.activities || []), ...(step.outputs || []), ...(step.roles || []), ...(step.systems || [])].join(" ")
    }));

    Object.entries(sapFlowDetails).forEach(([id, detail]) => add({
      type: "sap", typeLabel: detail.critical ? `SAP · Ponto ${detail.critical}` : "Fluxo SAP", label: detail.title, context: detail.owner || "Fluxo SAP", id, section: "fluxo-sap",
      haystack: [detail.title, detail.owner, detail.summary, detail.context, detail.next, detail.critical].join(" ")
    }));

    trainingTopics.forEach((topic) => add({
      type: "training",
      typeLabel: `Treinamento ${topic.index}`,
      label: topic.title,
      context: "Treinamentos da Engenharia de Processos",
      id: topic.id,
      section: "treinamentos",
      haystack: [topic.index, topic.title, topic.description, topic.orientation, "sap treinamento anexo material apoio"].join(" ")
    }));

    return items;
  };

  const searchPortal = (query) => {
    const normalized = normalizeText(query);
    if (!normalized) return [];
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return globalSearchIndex().map((item) => {
      if (!tokens.every((token) => item.haystack.includes(token))) return null;
      let score = 40;
      if (item.normalizedLabel === normalized) score = 100;
      else if (item.normalizedLabel.startsWith(normalized)) score = 82;
      else if (item.normalizedLabel.includes(normalized)) score = 68;
      else if (tokens.every((token) => item.normalizedLabel.includes(token))) score = 58;
      return { ...item, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score || a.label.localeCompare(b.label, "pt-BR")).slice(0, 12);
  };

  const positionGlobalSearchResults = () => {
    if (!els.globalSearchResults || !els.globalSearchControl) return;
    const rect = els.globalSearchControl.getBoundingClientRect();
    const width = Math.min(760, Math.max(280, window.innerWidth - 24));
    const left = clamp(rect.right - width, 12, Math.max(12, window.innerWidth - width - 12));
    els.globalSearchResults.style.left = `${Math.round(left)}px`;
    els.globalSearchResults.style.right = "auto";
    els.globalSearchResults.style.top = `${Math.round(rect.bottom + 10)}px`;
    els.globalSearchResults.style.width = `${Math.round(width)}px`;
    els.globalSearchResults.style.maxHeight = `${Math.max(180, Math.min(570, window.innerHeight - rect.bottom - 26))}px`;
  };

  const closeGlobalSearchResults = () => {
    if (!els.globalSearchResults || !els.globalSearchInput) return;
    els.globalSearchResults.hidden = true;
    els.globalSearchInput.setAttribute("aria-expanded", "false");
    state.activeSearchResult = -1;
  };

  const activateGlobalSearchResult = (result) => {
    if (!result) return;
    trackPortalMetric("searches");
    closeGlobalSearchResults();
    if (els.globalSearchInput) els.globalSearchInput.blur();

    const sectionHash = `#${result.section}`;
    scrollToSection(sectionHash);
    if (window.location.hash !== sectionHash) history.pushState(null, "", sectionHash);

    const delay = reduceMotion ? 0 : 360;
    window.setTimeout(() => {
      if (result.type === "system") {
        const card = $(`.system-card[data-system-id="${CSS.escape(result.id)}"]`, els.grid);
        if (card) {
          card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center", inline: "nearest" });
          highlightElement(card);
        }
      }
      if (result.type === "role") openRoleDialog(result.id);
      if (result.type === "person") openPersonDialog(result.roleId, result.occupantIndex);
      if (result.type === "responsibility") openResponsibilityDialog(result.id);
      if (result.type === "process") selectProcess(result.id, true);
      if (result.type === "sap") {
        const node = $(`[data-sap-node="${CSS.escape(result.id)}"]`);
        if (node) highlightElement(node);
        openSapDetailDialog(result.id);
      }
      if (result.type === "training") {
        selectTrainingTopic(result.id, { scroll: true });
        if (els.trainingDetailPanel) highlightElement(els.trainingDetailPanel);
      }
    }, delay);
  };

  const renderGlobalSearchResults = (query, { autoOpenExact = false } = {}) => {
    if (!els.globalSearchResults || !els.globalSearchInput) return;
    const results = searchPortal(query);
    state.activeSearchResult = -1;
    if (!normalizeText(query)) {
      closeGlobalSearchResults();
      return;
    }

    if (autoOpenExact && results.length && results[0].score === 100 && results.filter((item) => item.score === 100).length === 1) {
      activateGlobalSearchResult(results[0]);
      return;
    }

    els.globalSearchResults.innerHTML = results.length
      ? results.map((result, index) => `<button class="global-search-result" type="button" role="option" data-global-result-index="${index}"><span class="global-search-result-type">${escapeHtml(result.typeLabel)}</span><span class="global-search-result-copy"><strong>${escapeHtml(result.label)}</strong><small>${escapeHtml(result.context || "")}</small></span><span class="global-search-result-arrow" aria-hidden="true">→</span></button>`).join("")
      : `<div class="global-search-empty"><strong>Nenhum resultado encontrado</strong><span>Tente outra palavra, cargo, sistema, processo ou etapa SAP.</span></div>`;
    positionGlobalSearchResults();
    els.globalSearchResults.hidden = false;
    els.globalSearchInput.setAttribute("aria-expanded", "true");

    $$('[data-global-result-index]', els.globalSearchResults).forEach((button) => button.addEventListener("click", () => activateGlobalSearchResult(results[Number(button.dataset.globalResultIndex)])));
  };

  const setActiveSearchResult = (index) => {
    if (!els.globalSearchResults || els.globalSearchResults.hidden) return;
    const buttons = $$(".global-search-result", els.globalSearchResults);
    if (!buttons.length) return;
    state.activeSearchResult = (index + buttons.length) % buttons.length;
    buttons.forEach((button, buttonIndex) => button.classList.toggle("is-active", buttonIndex === state.activeSearchResult));
    // Scroll only the result list, never the outer document when using arrow keys.
    const item = buttons[state.activeSearchResult];
    const panelBounds = els.globalSearchResults.getBoundingClientRect();
    const itemBounds = item.getBoundingClientRect();
    if (itemBounds.top < panelBounds.top) els.globalSearchResults.scrollTop -= panelBounds.top - itemBounds.top;
    else if (itemBounds.bottom > panelBounds.bottom) els.globalSearchResults.scrollTop += itemBounds.bottom - panelBounds.bottom;
  };

  const initVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    const bindVoiceInput = ({ button, input, defaultPlaceholder, listeningMessage, resultHandler }) => {
      if (!button || !input) return;

      if (!SpeechRecognition) {
        button.classList.add("is-unavailable");
        button.title = "Pesquisa por voz não suportada neste navegador";
        button.addEventListener("click", () => showToast("Este navegador não disponibiliza reconhecimento de voz. Use o campo de pesquisa."));
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = "pt-BR";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.addEventListener("start", () => {
        if (state.voiceRecognition && state.voiceRecognition !== recognition) {
          try { state.voiceRecognition.stop(); } catch (_) { /* noop */ }
        }
        state.voiceRecognition = recognition;
        button.classList.add("is-listening");
        input.placeholder = "Ouvindo...";
        showToast(listeningMessage);
      });

      recognition.addEventListener("result", (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() || "";
        if (!transcript) return;
        input.value = transcript;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        resultHandler?.(transcript);
      });

      recognition.addEventListener("error", (event) => {
        const denied = event.error === "not-allowed" || event.error === "service-not-allowed";
        showToast(denied
          ? "Permissão de microfone não concedida para a pesquisa por voz."
          : "Não foi possível reconhecer o comando de voz. Tente novamente.");
      });

      recognition.addEventListener("end", () => {
        button.classList.remove("is-listening");
        input.placeholder = defaultPlaceholder;
        if (state.voiceRecognition === recognition) state.voiceRecognition = null;
      });

      button.addEventListener("click", () => {
        try {
          if (button.classList.contains("is-listening")) recognition.stop();
          else recognition.start();
        } catch {
          showToast("A pesquisa por voz já está em processamento.");
        }
      });
    };

    bindVoiceInput({
      button: els.voiceSearchButton,
      input: els.globalSearchInput,
      defaultPlaceholder: "Pesquisar no portal...",
      listeningMessage: "Ouvindo... diga o que deseja localizar no portal.",
      resultHandler: (transcript) => renderGlobalSearchResults(transcript, { autoOpenExact: true })
    });

    bindVoiceInput({
      button: els.processVoiceSearchButton,
      input: els.processSearch,
      defaultPlaceholder: "Buscar em objetivos, atividades, entradas, saídas, responsáveis...",
      listeningMessage: "Ouvindo... diga o processo, atividade, responsável ou informação que deseja localizar."
    });

    bindVoiceInput({
      button: els.trainingVoiceSearchButton,
      input: els.trainingSearch,
      defaultPlaceholder: "Buscar treinamento...",
      listeningMessage: "Ouvindo... diga o treinamento SAP que deseja localizar."
    });
  };

  const updateFullscreenButton = () => {
    if (!els.fullscreenToggle) return;
    const active = Boolean(document.fullscreenElement);
    els.fullscreenToggle.setAttribute("aria-pressed", String(active));
    els.fullscreenToggle.setAttribute("aria-label", active ? "Sair da tela cheia" : "Ativar tela cheia");
    const label = $("span", els.fullscreenToggle);
    if (label) label.textContent = active ? "Sair" : "Fullscreen";
    els.fullscreenToggle.classList.toggle("is-active", active);
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenEnabled && !document.fullscreenElement) {
      showToast("O modo Fullscreen não está disponível neste navegador.");
      return;
    }
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        trackPortalMetric("fullscreenStarts");
      }
    } catch {
      showToast("O navegador bloqueou a ativação do modo Fullscreen.");
    }
  };

  const initGlobalSearch = () => {
    if (!els.globalSearchInput) return;
    // Chromium scrolls the document at each keystroke when an input inside a
    // sticky header has focus. Fix the header in place only during editing.
    const searchHeader = els.globalSearchControl?.closest('.topbar');
    let searchSpacer = null;
    const lockHeader = () => {
      if (!searchHeader || searchSpacer) return;
      searchSpacer = document.createElement('div');
      searchSpacer.className = 'topbar-search-spacer';
      searchSpacer.setAttribute('aria-hidden', 'true');
      searchSpacer.style.height = `${searchHeader.getBoundingClientRect().height}px`;
      searchHeader.after(searchSpacer);
      searchHeader.classList.add('is-search-fixed');
    };
    const unlockHeader = () => {
      if (!searchHeader || !searchSpacer) return;
      searchHeader.classList.remove('is-search-fixed');
      searchSpacer.remove();
      searchSpacer = null;
    };
    els.globalSearchInput.addEventListener('focus', lockHeader);
    els.globalSearchInput.addEventListener('blur', unlockHeader);
    window.addEventListener('resize', () => {
      if (searchSpacer && searchHeader) searchSpacer.style.height = `${searchHeader.getBoundingClientRect().height}px`;
    }, {passive: true});
    if (els.globalSearchResults) {
      els.globalSearchResults.addEventListener('wheel', event => {
        if (event.ctrlKey) return;
        const box = els.globalSearchResults;
        const atTop = box.scrollTop <= 1;
        const atBottom = box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
        if ((event.deltaY < 0 && atTop) || (event.deltaY > 0 && atBottom)) event.preventDefault();
      }, {passive:false});
    }
    els.globalSearchInput.addEventListener("input", () => renderGlobalSearchResults(els.globalSearchInput.value));
    els.globalSearchInput.addEventListener("focus", () => {
      if (normalizeText(els.globalSearchInput.value)) renderGlobalSearchResults(els.globalSearchInput.value);
    });
    els.globalSearchInput.addEventListener("keydown", (event) => {
      const buttons = els.globalSearchResults && !els.globalSearchResults.hidden ? $$(".global-search-result", els.globalSearchResults) : [];
      if (event.key === "ArrowDown" && buttons.length) {
        event.preventDefault();
        setActiveSearchResult(state.activeSearchResult + 1);
      } else if (event.key === "ArrowUp" && buttons.length) {
        event.preventDefault();
        setActiveSearchResult(state.activeSearchResult <= 0 ? buttons.length - 1 : state.activeSearchResult - 1);
      } else if (event.key === "Enter" && buttons.length) {
        event.preventDefault();
        const index = state.activeSearchResult >= 0 ? state.activeSearchResult : 0;
        buttons[index].click();
      } else if (event.key === "Escape") {
        closeGlobalSearchResults();
        els.globalSearchInput.blur();
      }
    });
    document.addEventListener("pointerdown", (event) => {
      if (els.globalSearchControl && !els.globalSearchControl.contains(event.target) && els.globalSearchResults && !els.globalSearchResults.contains(event.target)) closeGlobalSearchResults();
    });
    window.addEventListener("resize", () => {
      if (els.globalSearchResults && !els.globalSearchResults.hidden) positionGlobalSearchResults();
    });
    initVoiceSearch();
  };

  const initSectionNavigation = () => {
    const navigationLinks = [
      ...$$(".topbar-nav .nav-link"),
      els.heroExplorePortal,
      els.heroProcessFlow
    ].filter(Boolean);

    navigationLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const hash = link.getAttribute("href");
        if (!hash || !hash.startsWith("#") || !document.querySelector(hash)) return;
        event.preventDefault();
        if (window.location.hash !== hash) history.pushState(null, "", hash);
        scrollToSection(hash);
      });
    });
  };

  const initReveal = () => {
    const nodes = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.11 });

    nodes.forEach((node) => observer.observe(node));
  };

  const initScrollProgress = () => {
    if (!els.progress) return;

    let raf = null;
    let maxScroll = 1;

    const measure = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const update = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const pct = clamp((top / maxScroll) * 100, 0, 100);
      els.progress.style.transform = `scaleX(${pct / 100})`;
      raf = null;
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const remeasure = () => {
      measure();
      queue();
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("orientationchange", remeasure, { passive: true });

    if ("ResizeObserver" in window && document.body) {
      const resizeObserver = new ResizeObserver(remeasure);
      resizeObserver.observe(document.body);
      window.addEventListener("pagehide", () => resizeObserver.disconnect(), { once: true });
    }

    measure();
    update();
  };

  const initScrollPerformance = () => {
    let raf = null;
    let settleTimer = null;
    let scrolling = false;

    const settle = () => {
      scrolling = false;
      document.documentElement.classList.remove("is-scrolling");
    };

    const markScrolling = () => {
      if (!scrolling) {
        scrolling = true;
        document.documentElement.classList.add("is-scrolling");
      }

      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 110);
      raf = null;
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(markScrolling);
    };

    window.addEventListener("scroll", queue, { passive: true });

    if ("onscrollend" in window) {
      window.addEventListener("scrollend", settle, { passive: true });
    }

    document.addEventListener("visibilitychange", () => {
      document.documentElement.classList.toggle("is-page-hidden", document.hidden);
      if (document.hidden) settle();
    });

    window.addEventListener("pagehide", () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      settle();
    }, { once: true });
  };

  const initBrandHome = () => {
    if (!els.brandHome) return;
    els.brandHome.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      els.brandHome.classList.remove("brand-pulse");
      void els.brandHome.offsetWidth;
      els.brandHome.classList.add("brand-pulse");
    });
  };

  const initHero3D = () => {
    if (!els.heroVisual || !els.heroMonolith || reduceMotion) return;

    const frame = $(".hero-command-card", els.heroVisual);
    if (!frame) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let raf = 0;
    let visible = true;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const damping = 0.36;
    const settleThreshold = 0.0012;

    const render = () => {
      raf = 0;
      if (!visible || document.hidden) return;

      currentX += (targetX - currentX) * damping;
      currentY += (targetY - currentY) * damping;

      /*
       * A imagem geometrica inteira se desloca como uma unica peca.
       * Nenhum anel recebe translacao individual por JavaScript.
       */
      const shiftX = currentX * 34;
      const shiftY = currentY * 24;
      const tiltX = -currentY * 9.2;
      const tiltY = currentX * 12.8;

      frame.style.setProperty("--hero-shift-x", `${shiftX.toFixed(2)}px`);
      frame.style.setProperty("--hero-shift-y", `${shiftY.toFixed(2)}px`);
      frame.style.setProperty("--hero-tilt-x", `${tiltX.toFixed(2)}deg`);
      frame.style.setProperty("--hero-tilt-y", `${tiltY.toFixed(2)}deg`);

      const moving =
        Math.abs(targetX - currentX) > settleThreshold ||
        Math.abs(targetY - currentY) > settleThreshold;

      if (moving) raf = requestAnimationFrame(render);
    };

    const queueRender = () => {
      if (visible && !raf) raf = requestAnimationFrame(render);
    };

    const updatePointerTarget = (event) => {
      if (!visible || document.hidden) return;
      const width = Math.max(window.innerWidth, 1);
      const height = Math.max(window.innerHeight, 1);

      /*
       * Normalizacao do sensor para [-1, 1], seguida de ganho 1.16.
       * O ganho maior e o damping de 0.36 tornam a resposta mais ampla e
       * imediata sem executar alteracoes individuais em cada circulo.
       */
      targetX = clamp(((event.clientX / width) - 0.5) * 2 * 1.16, -1.16, 1.16);
      targetY = clamp(((event.clientY / height) - 0.5) * 2 * 1.16, -1.16, 1.16);

      frame.classList.add("is-hero-interacting");
      queueRender();
    };

    const resetInteraction = () => {
      targetX = 0;
      targetY = 0;
      frame.classList.remove("is-hero-interacting");
      queueRender();
    };

    const visibilityObserver = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
          if (!visible && raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          } else if (visible) {
            queueRender();
          }
        }, { rootMargin: "180px 0px 180px 0px", threshold: 0 })
      : null;

    visibilityObserver?.observe(els.heroVisual);

    /* A viewport inteira atua como sensor enquanto o Hero estiver proximo. */
    window.addEventListener("pointermove", updatePointerTarget, { passive: true });
    window.addEventListener("blur", resetInteraction, { passive: true });
    document.documentElement.addEventListener("mouseleave", resetInteraction, { passive: true });

    window.addEventListener("pagehide", () => {
      if (raf) cancelAnimationFrame(raf);
      visibilityObserver?.disconnect();
    }, { once: true });
  };

  const initStory3D = () => {
    if (!els.storyTrack || !els.digitalObject || reduceMotion || window.matchMedia("(max-width: 960px)").matches) return;

    let raf = null;
    let trackTop = 0;
    let trackHeight = 1;
    let viewportHeight = Math.max(window.innerHeight || 1, 1);
    let isNearViewport = true;
    let lastStage = -1;

    const captions = [
      ["01", "SISTEMAS", "Centralização de acesso"],
      ["02", "PROCESSOS", "Fluxo e responsabilidades"],
      ["03", "DESEMPENHO", "Dados para evolução contínua"]
    ];

    const measure = () => {
      const rect = els.storyTrack.getBoundingClientRect();
      trackTop = window.scrollY + rect.top;
      trackHeight = Math.max(1, rect.height);
      viewportHeight = Math.max(window.innerHeight || 1, 1);
    };

    const update = () => {
      const available = Math.max(1, trackHeight - viewportHeight);
      const progress = clamp((window.scrollY - trackTop) / available, 0, 1);

      const wave = Math.sin(progress * Math.PI);
      const rotateY = progress < .5
        ? lerp(-24, 13, progress * 2)
        : lerp(13, -10, (progress - .5) * 2);
      const rotateX = lerp(13, -5, progress);
      const scale = .86 + wave * .10;
      const lift = lerp(24, -16, progress);

      els.digitalObject.style.setProperty("--story-rx", `${rotateX.toFixed(2)}deg`);
      els.digitalObject.style.setProperty("--story-ry", `${rotateY.toFixed(2)}deg`);
      els.digitalObject.style.setProperty("--story-scale", scale.toFixed(3));
      els.digitalObject.style.setProperty("--lift", `${lift.toFixed(1)}px`);

      const stage = progress < .335 ? 0 : progress < .67 ? 1 : 2;
      els.digitalObject.dataset.storyStage = String(stage);
      els.storySteps.forEach((step, index) => step.classList.toggle("is-active", index === stage));

      if (els.objectCaption && stage !== lastStage) {
        lastStage = stage;
        const [number, title, text] = captions[stage];
        els.objectCaption.innerHTML = `<span>${number}</span><strong>${title}</strong><small>${text}</small>`;
      }

      raf = null;
    };

    const queue = () => {
      if (!isNearViewport || raf) return;
      raf = requestAnimationFrame(update);
    };

    const remeasure = () => {
      measure();
      queue();
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isNearViewport = entry.isIntersecting;
          if (isNearViewport) queue();
        });
      }, { rootMargin: "120% 0px 120% 0px", threshold: 0 });
      observer.observe(els.storyTrack);
      window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
    }

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("orientationchange", remeasure, { passive: true });

    measure();
    update();
  };

  const initAmbientBackground = () => {
    if (!els.ambientBackdrop) return;

    const hero = document.getElementById("hero");
    const digital = document.getElementById("visao-digital");
    if (!hero || !digital) return;

    let raf = null;
    let digitalDocumentTop = 0;
    let viewportHeight = Math.max(window.innerHeight || 1, 1);
    let lastBucket = "";

    const measure = () => {
      const rect = digital.getBoundingClientRect();
      digitalDocumentTop = window.scrollY + rect.top;
      viewportHeight = Math.max(window.innerHeight || 1, 1);
    };

    const update = () => {
      const digitalTop = digitalDocumentTop - window.scrollY;
      const darkStart = viewportHeight * 0.92;
      const darkEnd = viewportHeight * 0.18;
      const progress = clamp(
        (darkStart - digitalTop) / Math.max(1, darkStart - darkEnd),
        0,
        1
      );

      const bucket = progress <= 0 ? "hero" : progress >= 1 ? "digital" : `transition-${Math.round(progress * 100)}`;
      if (bucket !== lastBucket) {
        els.ambientBackdrop.style.setProperty("--ambient-dark-opacity", progress.toFixed(3));
        const section = progress < 0.5 ? "hero" : "visao-digital";
        els.ambientBackdrop.dataset.section = section;
        document.documentElement.dataset.ambientSection = section;
        lastBucket = bucket;
      }

      raf = null;
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const remeasure = () => {
      measure();
      queue();
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("orientationchange", remeasure, { passive: true });

    measure();
    update();
  };

  const initSapMobileFlow = () => {
    const viewport = document.getElementById("sapSwimlaneViewport");
    if (!viewport || document.querySelector(".sap-mobile-flow")) return;

    const mobileFlow = document.createElement("div");
    mobileFlow.className = "sap-mobile-flow";
    mobileFlow.setAttribute("aria-label", "Fluxo SAP em formato otimizado para celular e tablet");

    const nodes = $$('[data-sap-node]', viewport);
    nodes.forEach((node, index) => {
      const nodeId = node.dataset.sapNode;
      const detail = sapFlowDetails[nodeId] || {};
      const critical = node.querySelector(".sap-critical-marker")?.textContent?.trim() || "";
      const title = detail.title || node.innerText.replace(critical, "").trim() || `Etapa ${index + 1}`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sap-mobile-flow-card";
      button.dataset.sapMobileNode = nodeId;
      button.innerHTML = `
        <span class="sap-mobile-flow-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="sap-mobile-flow-owner">${escapeHtml(detail.owner || "Fluxo SAP")}</span>
        <strong>${escapeHtml(title)}</strong>
        <small>${escapeHtml(detail.summary || "Toque para consultar os detalhes desta etapa.")}</small>
        ${critical ? `<em>Ponto crítico ${escapeHtml(critical)}</em>` : ""}
        <b aria-hidden="true">→</b>
      `;
      button.addEventListener("click", () => openSapDetailDialog(nodeId));
      mobileFlow.appendChild(button);
    });

    viewport.insertAdjacentElement("afterend", mobileFlow);
  };

  const initNavSpy = () => {
    const links = $$(".nav-link");
    const sections = links.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    let pending = false;
    const update = () => {
      pending = false;
      const probe = (document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0) + 64;
      let active = null;
      sections.forEach(section => { if(section.getBoundingClientRect().top <= probe) active = section; });
      links.forEach(link => {
        const selected = !!active && link.getAttribute('href') === '#' + active.id;
        link.classList.toggle('is-active', selected);
        if(selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    };
    const schedule = () => { if(!pending){ pending = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule, {passive:true});
    if(window.ResizeObserver){const observer = new ResizeObserver(schedule); sections.forEach(s => observer.observe(s));}
    schedule();
  };

  const bindEvents = () => {
    if (els.search) {
      els.search.addEventListener("input", (event) => {
        state.search = event.target.value;
        renderSystems();
      });
    }

    if (els.clear) els.clear.addEventListener("click", clearFilters);
    if (els.checkSystemsHealth) els.checkSystemsHealth.addEventListener("click", () => checkAllSystemsHealth());
    if (els.checkSystemsHealthPanel) els.checkSystemsHealthPanel.addEventListener("click", () => checkAllSystemsHealth());
    if (els.openGovernancePanelFooter) els.openGovernancePanelFooter.addEventListener("click", openGovernanceDialog);
    if (els.resetPortalAnalytics) els.resetPortalAnalytics.addEventListener("click", resetPortalAnalytics);
    if (els.fullscreenToggle) els.fullscreenToggle.addEventListener("click", toggleFullscreen);

    if (els.processSearch) {
      els.processSearch.addEventListener("input", (event) => {
        state.processSearch = event.target.value;
        renderProcessMap();
      });
    }

    if (els.resetProcess) {
      els.resetProcess.addEventListener("click", () => {
        state.selectedProcessId = null;
        state.processSearch = "";
        if (els.processSearch) els.processSearch.value = "";
        renderProcessMap();
        renderProcessDetail();
      });
    }

    if (els.closeRoleDialog && els.roleDialog) {
      els.closeRoleDialog.addEventListener("click", () => els.roleDialog.close());
      els.roleDialog.addEventListener("click", (event) => {
        if (event.target === els.roleDialog) els.roleDialog.close();
      });
      els.roleDialog.addEventListener("close", () => {
        $$(".role-node", els.organizationChart).forEach((button) => button.classList.remove("is-selected", "is-dimmed"));
      });
    }

    if (els.closeResponsibilityDialog && els.responsibilityDialog) {
      els.closeResponsibilityDialog.addEventListener("click", () => els.responsibilityDialog.close());
      els.responsibilityDialog.addEventListener("click", (event) => {
        if (event.target === els.responsibilityDialog) els.responsibilityDialog.close();
      });
    }

    if (els.closePersonDialog && els.personDialog) {
      els.closePersonDialog.addEventListener("click", () => els.personDialog.close());
      els.personDialog.addEventListener("click", (event) => {
        if (event.target === els.personDialog) els.personDialog.close();
      });
    }

    if (els.closeSapDetailDialog && els.sapDetailDialog) {
      els.closeSapDetailDialog.addEventListener("click", () => els.sapDetailDialog.close());
      els.sapDetailDialog.addEventListener("click", (event) => {
        if (event.target === els.sapDetailDialog) els.sapDetailDialog.close();
      });
      els.sapDetailDialog.addEventListener("close", () => {
        $$("[data-sap-node]").forEach((node) => node.classList.remove("is-selected"));
      });
    }

    if (els.closeGovernanceDialog && els.governanceDialog) {
      els.closeGovernanceDialog.addEventListener("click", () => els.governanceDialog.close());
      els.governanceDialog.addEventListener("click", (event) => {
        if (event.target === els.governanceDialog) els.governanceDialog.close();
      });
    }

    document.addEventListener("fullscreenchange", updateFullscreenButton);

    let sapResizeRaf = null;
    const queueSapFlowResize = () => {
      if (sapResizeRaf) return;
      sapResizeRaf = requestAnimationFrame(() => {
        resizeSapFlowCanvas();
        sapResizeRaf = null;
      });
    };
    window.addEventListener("resize", queueSapFlowResize, { passive: true });
    window.addEventListener("orientationchange", queueSapFlowResize, { passive: true });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && document.activeElement === els.search) {
        els.search.value = "";
        state.search = "";
        renderSystems();
        els.search.blur();
      }
    });
  };

  const initAiAssistant = () => {
    const trigger = $("#aiAssistantTrigger");
    const triggerStatus = $("#aiAssistantTriggerStatus");
    const panel = $("#aiAssistantPanel");
    const closeButton = $("#aiAssistantClose");
    const clearButton = $("#aiAssistantClear");
    const status = $("#aiAssistantStatus");
    const modelLabel = $("#aiAssistantModel");
    const messages = $("#aiAssistantMessages");
    const suggestions = $("#aiAssistantSuggestions");
    const form = $("#aiAssistantForm");
    const input = $("#aiAssistantInput");
    const sendButton = $("#aiAssistantSend");
    const voiceButton = $("#aiAssistantVoice");

    if (!trigger || !panel || !form || !input || !messages) return;

    const storageKey = "facchini.engprocessos.ai.history.v986";
    const maxHistoryEntries = 20;
    const preferredDirectModel = "Pesquisa contextual local";
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const defaultAssistantPlaceholder = input.getAttribute("placeholder") || "Digite ou fale sua pergunta...";

    let busy = false;
    let history = [];
    let connectionMode = "local";
    let activeModel = preferredDirectModel;
    let voiceRecognition = null;
    let voiceListening = false;

    const normalizeHistory = (value) => Array.isArray(value)
      ? value
        .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
        .slice(-maxHistoryEntries)
      : [];

    try {
      history = normalizeHistory(JSON.parse(localStorage.getItem(storageKey) || "[]"));
    } catch (_) {
      history = [];
    }

    const saveHistory = () => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(history.slice(-maxHistoryEntries)));
      } catch (_) {
        /* armazenamento local indisponível */
      }
    };

    const setPanelOpen = (open) => {
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", open ? "false" : "true");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("ai-assistant-open", open);

      if (!open && voiceRecognition && voiceListening) {
        try { voiceRecognition.stop(); } catch (_) { /* noop */ }
      }

      if (open) {
        const resetSuggestionScroll = () => {
          if (!suggestions) return;
          suggestions.scrollLeft = 0;
          suggestions.scrollTo?.({ left: 0, top: 0, behavior: "instant" });
        };
        resetSuggestionScroll();
        window.requestAnimationFrame(resetSuggestionScroll);
        window.setTimeout(() => {
          resetSuggestionScroll();
          input.focus({ preventScroll: true });
        }, 160);
      }
    };

    const setStatus = (state, label, model = "") => {
      if (status) {
        status.dataset.state = state;
        const textNode = Array.from(status.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
        if (textNode) textNode.textContent = label;
        else status.append(document.createTextNode(label));
      }
      if (triggerStatus) triggerStatus.dataset.state = state;
      if (modelLabel) modelLabel.textContent = model || "Conteúdo do portal";
    };

    const scrollMessages = () => {
      messages.scrollTop = messages.scrollHeight;
    };

    const resizeInput = () => {
      input.style.height = "auto";
      input.style.height = `${Math.min(132, Math.max(46, input.scrollHeight))}px`;
    };

    const createMessage = (role, content, transient = false, sources = []) => {
      const article = document.createElement("article");
      article.className = `ai-message ai-message--${role}${transient ? " is-transient" : ""}`;

      const meta = document.createElement("span");
      meta.className = "ai-message__meta";
      meta.textContent = role === "user" ? "Você" : "Assistente IA";

      const body = document.createElement("div");
      body.className = "ai-message__body";
      body.textContent = content;

      article.append(meta, body);
      if (sources.length) {
        const links = document.createElement("div");
        links.className = "ai-source-links";
        const activateReference = (source) => {
          const action = source?.action || {};
          const smooth = reduceMotion ? "auto" : "smooth";
          const sectionForAction = {
            system: "sistemas",
            responsibility: "responsabilidades",
            process: "processos",
            sap: "fluxo-sap",
            role: "estrutura",
            "role-summary": "estrutura",
            mes: "mes"
          }[action.type] || action.section || (source.href?.startsWith("#") ? source.href.slice(1) : "");
          const prepareSection = (sectionId) => {
            const section = sectionId ? document.getElementById(sectionId) : null;
            if (!section) return;
            $$(".portal-deferred-section").forEach(item => {
              if (item === section || (item.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING)) {
                item.classList.add("portal-navigation-measured");
              }
            });
          };
          const reveal = (element, activate) => {
            if (!element) return false;
            stopSectionNavigation();
            prepareSection(sectionForAction);
            if (sectionForAction) {
              const hash = `#${sectionForAction}`;
              if (window.location.hash !== hash) window.history.pushState(null, "", hash);
            }
            const headerBottom = Math.max(0, $(".topbar")?.getBoundingClientRect().bottom || 0);
            const top = Math.max(0, window.scrollY + element.getBoundingClientRect().top - headerBottom - 24);
            window.scrollTo({ top, behavior: smooth });
            window.setTimeout(() => setActiveNavigation(sectionForAction), reduceMotion ? 0 : 900);
            element.classList.add("ai-reference-target");
            window.setTimeout(() => element.classList.remove("ai-reference-target"), 1800);
            if (activate) window.setTimeout(activate, reduceMotion ? 0 : 360);
            return true;
          };
          if (action.type === "mes" && typeof window.MES_PORTAL_NAVIGATE === "function") {
            stopSectionNavigation();
            prepareSection("mes");
            if (window.location.hash !== "#mes") window.history.pushState(null, "", "#mes");
            window.MES_PORTAL_NAVIGATE(action);
            window.setTimeout(() => setActiveNavigation("mes"), reduceMotion ? 0 : 900);
            return;
          }
          if (action.type === "system") return void reveal(document.querySelector(`.system-card[data-system-id="${CSS.escape(action.id || "")}"]`));
          if (action.type === "target") {
            const element = document.getElementById(action.id || "");
            if (element) reveal(element);
            else if (sectionForAction) {
              const hash = `#${sectionForAction}`;
              if (window.location.hash !== hash) window.history.pushState(null, "", hash);
              scrollToSection(hash);
            }
            return;
          }
          if (action.type === "responsibility") {
            const element = document.querySelector(`.responsibility-card[data-responsibility-id="${CSS.escape(action.id || "")}"]`);
            return void reveal(element, () => openResponsibilityDialog(action.id));
          }
          if (action.type === "process") {
            const element = document.querySelector(`.process-node[data-process-id="${CSS.escape(action.id || "")}"]`);
            return void reveal(element, () => selectProcess(action.id, false));
          }
          if (action.type === "sap") {
            const element = document.querySelector(`[data-sap-node="${CSS.escape(action.id || "")}"]`);
            return void reveal(element, () => openSapDetailDialog(action.id));
          }
          if (action.type === "role") {
            scrollToSection("#estrutura");
            window.setTimeout(() => openPersonDialog(action.id, Number(action.occupantIndex || 0)), reduceMotion ? 0 : 360);
            return;
          }
          if (action.type === "role-summary") {
            const element = document.querySelector(`.role-node[data-role-id="${CSS.escape(action.id || "")}"]`);
            return void reveal(element, () => openRoleDialog(action.id));
          }
          if (sectionForAction) {
            const hash = `#${sectionForAction}`;
            if (window.location.hash !== hash) window.history.pushState(null, "", hash);
            scrollToSection(hash);
          }
        };
        for (const source of sources) {
          if (!source?.label) continue;
          if (source.action) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "ai-source-reference";
            button.textContent = source.label;
            button.addEventListener("click", () => activateReference(source));
            links.append(button);
            continue;
          }
          if (!source.href?.startsWith("#") && !source.href?.toLowerCase().startsWith("treinamentos/")) continue;
          const a = document.createElement("a");
          a.textContent = source.label;
          a.href = source.href;
          if (source.href.toLowerCase().startsWith("treinamentos/")) { a.target = "_blank"; a.rel = "noopener"; }
          links.append(a);
        }
        if (links.childElementCount) article.append(links);
      }
      messages.appendChild(article);
      scrollMessages();
      return article;
    };

    const renderHistory = () => {
      messages.innerHTML = "";
      if (!history.length) {
        createMessage(
          "assistant",
          "Consulte o MES, o fluxo SAP, os processos, a estrutura e os textos dos treinamentos. A pesquisa utiliza o conteúdo publicado e apresenta as fontes para conferência."
        );
        return;
      }
      history.forEach((item) => createMessage(item.role, item.content, false, item.sources || []));
    };

    const checkStatus = async () => {setStatus("local", "Pronto", "Pesquisa local · fontes do Portal");return true;};

    const setBusy = (value) => {
      busy = value;
      input.disabled = value;
      if (sendButton) sendButton.disabled = value;
      if (voiceButton) voiceButton.disabled = value || !SpeechRecognition;
      panel.classList.toggle("is-busy", value);
    };

    const sendMessage = async (rawMessage) => {
      const message = String(rawMessage || "").trim();
      if (!message || busy) return;

      history.push({ role: "user", content: message });
      history = history.slice(-maxHistoryEntries);
      saveHistory();
      renderHistory();
      input.value = "";
      resizeInput();
      setBusy(true);

      const typing = createMessage(
        "assistant",
        connectionMode === "local" ? "Pesquisando no portal..." : "Analisando...",
        true
      );

      try {
        await new Promise(resolve=>setTimeout(resolve,0));
        const result = window.PORTAL_ASSISTANT.ask(message);
        typing.remove();
        const answer = result.answer || "Não encontrei conteúdo para responder.";
        history.push({ role: "assistant", content: answer, sources: result.sources });
        history = history.slice(-maxHistoryEntries);
        saveHistory();
        renderHistory();
        if (connectionMode !== "local") setStatus("online", "Online", result.model || activeModel);
      } catch (error) {
        typing.remove();
        createMessage("assistant", "Não foi possível concluir a consulta. Reformule a pergunta ou consulte a seção correspondente.");
      } finally {
        document.querySelectorAll(".ai-message.is-transient").forEach((item) => item.remove());
        setBusy(false);
        scrollMessages();
      }
    };

    const setVoiceState = (listening) => {
      voiceListening = listening;
      voiceButton?.classList.toggle("is-listening", listening);
      voiceButton?.setAttribute("aria-pressed", listening ? "true" : "false");
      if (voiceButton) {
        voiceButton.title = listening
          ? "Microfone ativo — clique para parar"
          : "Falar pergunta";
      }
      input.placeholder = defaultAssistantPlaceholder;
    };

    if (voiceButton) {
      if (!SpeechRecognition) {
        voiceButton.disabled = true;
        voiceButton.classList.add("is-unavailable");
        voiceButton.title = "Reconhecimento de voz não suportado neste navegador";
      } else {
        voiceRecognition = new SpeechRecognition();
        voiceRecognition.lang = "pt-BR";
        voiceRecognition.interimResults = true;
        voiceRecognition.continuous = false;

        voiceRecognition.addEventListener("start", () => {
          setVoiceState(true);
        });

        voiceRecognition.addEventListener("result", (event) => {
          let transcript = "";
          for (let index = 0; index < event.results.length; index += 1) {
            transcript += event.results[index][0]?.transcript || "";
          }

          const recognizedText = transcript.trim();
          if (recognizedText) input.value = recognizedText;
          resizeInput();
        });

        voiceRecognition.addEventListener("end", () => {
          setVoiceState(false);
          input.focus();
        });

        voiceRecognition.addEventListener("error", () => {
          setVoiceState(false);
          showToast("Não foi possível reconhecer a voz. Tente novamente.");
        });

        voiceButton.addEventListener("click", () => {
          if (busy) return;
          try {
            if (voiceListening) voiceRecognition.stop();
            else voiceRecognition.start();
          } catch (_) {
            setVoiceState(false);
          }
        });
      }
    }

    trigger.addEventListener("click", () => {
      const open = !panel.classList.contains("is-open");
      setPanelOpen(open);
      if (open) checkStatus();
    });

    closeButton?.addEventListener("click", () => setPanelOpen(false));
    clearButton?.addEventListener("click", () => {
      history = [];
      saveHistory();
      renderHistory();
      input.focus();
    });

    suggestions?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ai-prompt]");
      if (!button) return;
      sendMessage(button.dataset.aiPrompt);
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      sendMessage(input.value);
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        form.requestSubmit();
      }
    });

    input.addEventListener("input", resizeInput);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && panel.classList.contains("is-open")) setPanelOpen(false);
    });

    resizeInput();
    renderHistory();
    checkStatus();
  };

  const initAdaptivePerformanceProfile = () => {
    const prefersReducedMotion = Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    );
    const hardwareConcurrency = Number(navigator.hardwareConcurrency || 0);
    const deviceMemory = Number(navigator.deviceMemory || 0);
    const limitedCpu = hardwareConcurrency > 0 && hardwareConcurrency <= 4;
    const limitedMemory = deviceMemory > 0 && deviceMemory <= 4;
    const tier = prefersReducedMotion
      ? "reduced"
      : ((limitedCpu || limitedMemory) ? "lite" : "full");

    document.documentElement.dataset.performanceTier = tier;
  };

  const initSectionMotionExperience = () => {
    const sections = [
      $("#sistemas"),
      $("#estrutura"),
      $("#responsabilidades"),
      $("#processos"),
      $("#mes"),
      $("#fluxo-sap"),
      $("#treinamentos")
    ].filter(Boolean);

    sections.forEach((section, index) => {
      const heading = section.querySelector(".section-heading, .sap-flow-heading");
      if (!heading || heading.nextElementSibling?.classList.contains("portal-section-flow")) return;

      heading.classList.add("portal-section-heading--flow");

      const flow = document.createElement("div");
      flow.className = "portal-section-flow";
      flow.setAttribute("aria-hidden", "true");
      flow.style.setProperty("--portal-flow-delay", `${index * -0.72}s`);
      flow.innerHTML = `
        <span class="portal-section-flow__rail"></span>
        <span class="portal-section-flow__node portal-section-flow__node--start"></span>
        <span class="portal-section-flow__packet"></span>
        <span class="portal-section-flow__chevrons"></span>
        <span class="portal-section-flow__node portal-section-flow__node--end"></span>
      `;
      heading.insertAdjacentElement("afterend", flow);
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-section-active"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-section-active", entry.isIntersecting);
      });
    }, {
      rootMargin: "-12% 0px -18% 0px",
      threshold: [0.08, 0.22]
    });

    sections.forEach((section) => observer.observe(section));
  };

  const initPerformanceOptimizations = () => {
    if ("IntersectionObserver" in window) {
      const decorObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("portal-motion-paused", !entry.isIntersecting));
      }, {rootMargin:"180px"});
      [els.heroVisual, els.digitalObject].filter(Boolean).forEach(node => decorObserver.observe(node));
    }
    const deferredSections = [
      $("#responsabilidades"),
      $("#processos"),
      $("#mes"),
      $("#fluxo-sap"),
      $("#treinamentos")
    ].filter(Boolean);

    deferredSections.forEach((section) => section.classList.add("portal-deferred-section"));

    const brainGraph = $("#organizationBrainGraph");
    if (brainGraph && "IntersectionObserver" in window) {
      const motionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          brainGraph.dataset.motionActive = entry.isIntersecting ? "true" : "false";
        });
      }, { rootMargin: "180px 0px 180px 0px", threshold: 0.01 });
      motionObserver.observe(brainGraph);
    } else if (brainGraph) {
      brainGraph.dataset.motionActive = "true";
    }
  };

  // Ordered startup in separate tasks: no single monolithic render during the opening.
  window.PORTAL_INITIALIZED = (async () => {
    const stage = async (name, work) => {
      performance.mark(`portal:${name}:start`);
      work();
      performance.mark(`portal:${name}:end`);
      performance.measure(`portal:${name}`, `portal:${name}:start`, `portal:${name}:end`);
      await new Promise(resolve => setTimeout(resolve, 0));
    };
    if (els.currentYear) els.currentYear.textContent = String(new Date().getFullYear());
    trackPortalMetric("pageViews");
    initAdaptivePerformanceProfile();
    initPerformanceOptimizations();
    await stage("systems", () => { renderMetrics(); renderCategories(); renderSystems(); });
    await stage("organization", renderOrganization);
    await stage("processes", () => { renderResponsibilities(); renderProcess(); });
    await stage("trainings", renderTrainings);
    await stage("navigation", () => {
      bindEvents(); initReveal(); initScrollProgress(); initScrollPerformance();
      initBrandHome(); initSectionNavigation(); initGlobalSearch(); updateFullscreenButton(); initNavSpy();
    });
    await stage("sap", () => { initSapFlowInteractions(); initSapMobileFlow(); resizeSapFlowCanvas(); });
    await stage("motion", () => { initHero3D(); initStory3D(); initAmbientBackground(); initSectionMotionExperience(); });
    await stage("assistant", initAiAssistant);
    if (config.healthChecks?.auto !== false && portalBackendAvailable()) window.setTimeout(() => checkAllSystemsHealth({ silent: true }), 900);
  })();
})();
