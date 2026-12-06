export const profile = {
  initials: 'RB',
  name: 'Rakesh Barthipaka',
  role: 'Full-Stack & AI Systems Engineer',
  experienceSummary: '3+ Years Experience',
  location: 'Hyderabad, India',
  availability: 'Open to Senior Full-Stack & AI Engineering Roles',
  email: 'rakeshbarthipaka@gmail.com',
  phone: '+91 9515869091',
  phoneHref: 'tel:+919515869091',
  linkedin: 'https://www.linkedin.com/in/rakesh-barthipaka-847119239/',
  headlineTop: 'Architecting Production',
  headlineAccent: 'GenAI & Full-Stack Systems.',
  summary:
    'Full-Stack & AI Systems Engineer at Covalese Global with 3+ years of experience designing enterprise conversational BI copilots, multi-agent LLM orchestrators, and scalable React + FastAPI platforms across cloud, data pipelines, and CI/CD.',
  highlights: [
    { label: 'Experience', value: '3+ Years', detail: '2023 – Present • Enterprise Delivery' },
    { label: 'Systems Shipped', value: '6+ Platforms', detail: 'Copilots, RAG, SKU AI & BI' },
    { label: 'Core Ownership', value: 'End-to-End', detail: 'React UI -> Agents -> SQL & Ops' },
    { label: 'Education', value: 'B.Tech CS', detail: 'JNTUH, Hyderabad (2019–2023)' },
  ],
};

export const architectureLayers = [
  {
    index: '01',
    layer: 'Interface & Streaming Layer',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'WebSockets', 'Dynamic KPI Charts'],
    description: 'Bi-directional chat streaming, interactive disambiguation chips, and executive analytics UIs.',
  },
  {
    index: '02',
    layer: 'Agent & RAG Orchestration',
    stack: ['LangGraph', 'MCP Orchestrator', 'Azure OpenAI', 'Document & DB RAG', 'Embeddings'],
    description: 'Dynamic tool routing, invalid-dimension query recovery, and semantic entity matching.',
  },
  {
    index: '03',
    layer: 'Backend & Data Engineering',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Azure SQL', 'MySQL Stored Procs', 'Pandas ETL'],
    description: 'Low-latency APIs, auth middleware, optimized SQL procedures, and automated reporting.',
  },
  {
    index: '04',
    layer: 'Deployment & Reliability',
    stack: ['Docker Compose', 'Jenkins CI/CD', 'Azure Logging', 'Linux', 'Excel / PDF / DOCX'],
    description: 'Containerized multi-service deployments, pipeline automation, and production diagnostics.',
  },
];

export const capabilityPillars = [
  {
    id: 'agentic-ai',
    tag: '01 / AGENTIC AI & RAG',
    title: 'Multi-Agent Orchestration & Retrieval',
    description:
      'Design production LLM orchestrators using MCP and LangGraph with adaptive tool switching, Enterprise Document & Database RAG, and embedding pipelines for high-accuracy semantic matching.',
    deliverables: [
      'Invalid-dimension query resolution across company, category & fiscal year',
      'Material Master & product attribute enrichment for SKU harmonization',
      'Prompt optimization for reliable text-to-SQL and chart synthesis',
    ],
  },
  {
    id: 'frontend-systems',
    tag: '02 / REAL-TIME FRONTEND',
    title: 'Interactive React & Streaming Interfaces',
    description:
      'Build resilient, branded enterprise React & TypeScript interfaces backed by Redux Toolkit and real-time WebSockets for conversational analytics and multi-step user workflows.',
    deliverables: [
      'Interactive WebSocket needs_input prompts, Help Mode & follow-up flows',
      'Persistent chat session history, question catalogs & dynamic filter controls',
      'Centralized multilingual Text-to-Speech routing and responsive layouts',
    ],
  },
  {
    id: 'backend-data',
    tag: '03 / BACKEND & DATA',
    title: 'FastAPI Services, SQL Tuning & Reporting',
    description:
      'Engineer FastAPI backends, role-aware authentication middleware, Pandas data ingestion pipelines, and stored procedure optimizations across PostgreSQL, Azure SQL, and MySQL.',
    deliverables: [
      'CSV/Excel ingestion workflows with duplicate prevention and schema sync',
      'Azure SQL & MySQL stored procedure tuning for KPI and channel analytics',
      'Automated Excel, PDF, and DOCX generation with live business charts',
    ],
  },
  {
    id: 'devops-cloud',
    tag: '04 / CLOUD & DELIVERY',
    title: 'Containerized CI/CD & Production Ops',
    description:
      'Own build-to-server release pipelines with Docker Compose and Jenkins, configure Azure OpenAI and database environments, and troubleshoot Linux and Azure application logs.',
    deliverables: [
      'Multi-container Docker Compose orchestration for UI, engine & DB services',
      'Jenkinsfile pipeline updates for reproducible staging and server deploys',
      'Environment configuration, audit logging & Azure diagnostic troubleshooting',
    ],
  },
];

export const techStackGroups = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  },
  {
    category: 'AI & Orchestration',
    items: ['LangGraph', 'MCP Orchestrator', 'Azure OpenAI', 'Document RAG', 'DB RAG', 'Embeddings', 'Chainlit', 'IBM Watson Assistant'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Redux Toolkit', 'WebSocket Client', 'Streamlit', 'Chart.js / Recharts', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend & Databases',
    items: ['FastAPI', 'REST APIs', 'WebSockets', 'PostgreSQL', 'Azure SQL', 'MySQL', 'SQLite', 'Pandas', 'Stored Procedures'],
  },
  {
    category: 'Cloud, DevOps & Reporting',
    items: ['Docker', 'Docker Compose', 'Jenkins', 'Azure', 'Linux', 'Git', 'Firebase', 'Automated Excel / PDF / DOCX'],
  },
];

export const projects = [
  {
    id: 'wipro-copilot',
    title: 'Wipro Copilot — Enterprise Conversational BI',
    categories: ['Conversational BI', 'Agentic AI & RAG'],
    domain: 'Enterprise Intelligence',
    company: 'Covalese Global (Client: Wipro)',
    summary:
      'Production conversational BI copilot enabling natural-language exploration of enterprise datasets with guided disambiguation, live charts, and automated Excel reporting.',
    highlights: [
      'Implemented multi-dimension invalid query recovery (company, business term, category, sub-category, year) returning corrected valid options.',
      'Integrated WebSocket needs_input interactive tags, Help Mode, follow-up questions, and dynamic chart scrollbars on the React frontend.',
      'Optimized Azure SQL query performance, automated Excel report exports, and shipped containerized updates via Docker & Jenkins CI/CD.',
    ],
    tech: ['Python', 'FastAPI', 'React', 'WebSocket', 'Azure OpenAI', 'Azure SQL', 'Docker', 'Jenkins'],
    architecture: {
      scope: 'Enable business stakeholders to query multi-dimensional enterprise data reliably in natural language without SQL knowledge.',
      flow: 'React WebSocket UI -> FastAPI Gateway -> LLM Orchestrator -> Dimension Validator & SQL Generator -> Azure SQL -> Chart / Excel Export',
      decisions: [
        'Handled multi-type invalid dimension queries gracefully in a single turn by surfacing clickable valid entity chips via WebSocket needs_input events.',
        'Tuned Azure SQL execution paths and added Linux/Azure log diagnostics for predictable response times under concurrent usage.',
      ],
    },
  },
  {
    id: 'mcx-insights',
    title: 'MCX Insights Agent & KPI Analytics Platform',
    categories: ['Conversational BI', 'Data & Reporting'],
    domain: 'Financial & Commodity Analytics',
    company: 'Covalese Global (Client: MCX)',
    summary:
      'End-to-end Insights Agent UI, FastAPI backend, and PostgreSQL data pipeline powering dynamic KPI filtering and containerized server deployments.',
    highlights: [
      'Designed and implemented the Insights Agent UI and FastAPI backend services backed by PostgreSQL.',
      'Engineered Pandas CSV-to-PostgreSQL data ingestion workflows and synchronized dynamic KPI filter dropdowns with backend API schema changes.',
      'Configured Docker Compose multi-service local/server environments and updated Jenkinsfile deployment pipelines.',
    ],
    tech: ['React', 'FastAPI', 'PostgreSQL', 'Pandas', 'Docker Compose', 'Jenkins'],
    architecture: {
      scope: 'Deliver a self-contained KPI insights assistant with reliable local-to-server parity via Docker Compose.',
      flow: 'CSV Data Sources -> Pandas ETL -> PostgreSQL -> FastAPI KPI & Agent APIs -> React Insights UI',
      decisions: [
        'Replaced hardcoded KPI filter options with dynamic API-driven filter hydration to stay resilient to backend schema updates.',
        'Standardized Docker Compose service definitions and Jenkinsfile deployment hooks for repeatable rollouts.',
      ],
    },
  },
  {
    id: 'himalaya-sku',
    title: 'Himalaya SKU Harmonization & MCP Platform',
    categories: ['Agentic AI & RAG', 'Data & Reporting'],
    domain: 'Consumer Goods / Retail AI',
    company: 'Covalese Global (Client: Himalaya)',
    summary:
      'Embeddings-driven competitor SKU harmonization system, MCP integration, and multi-API analytics portal backed by enriched Material Master attributes.',
    highlights: [
      'Enriched Material Master records with Ingredients and Benefits metadata and refactored the search embeddings flow to improve SKU match scoring.',
      'Integrated Himalaya SKU, Digital Store, and Reports APIs alongside MCP server tooling and MySQL/SQL stored procedure optimization.',
      'Built interactive right-side detail drawers in React and Streamlit with CLI batch filtering and audit log diagnostics.',
    ],
    tech: ['Python', 'Embeddings', 'MCP', 'MySQL', 'Stored Procedures', 'React', 'Streamlit'],
    architecture: {
      scope: 'Increase competitor-to-internal SKU harmonization accuracy and expose QC scoring workflows to analysts.',
      flow: 'Excel / Store APIs -> MySQL & Enriched Material Master -> Embedding Search Pipeline -> MCP / Reports API -> React & Streamlit Drawers',
      decisions: [
        'Identified during QC that enriching Material Master records with Ingredients and Benefits significantly sharpens embedding similarity scores.',
        'Optimized stored procedures for channel review and rejected product logs while supporting optional CLI filter arguments.',
      ],
    },
  },
  {
    id: 'dodla-bi',
    title: 'Dodla Dairy Conversational BI Platform',
    categories: ['Conversational BI'],
    domain: 'FMCG / Enterprise BI',
    company: 'Covalese Global (Client: Dodla Dairy)',
    summary:
      'Full-stack migration and modernization of an enterprise conversational BI platform featuring domain question catalogs, financial/sales analytics, and multilingual voice output.',
    highlights: [
      'Led frontend migration to React with custom Dodla brand theming, authentication middleware, and overlapping-layout fixes.',
      'Implemented persistent WebSocket session history, Question Catalog accordions (Financial, Sales, Customer Data), and PLTable revenue views.',
      'Centralized multilingual Text-to-Speech audio handling and fixed German voice selection fidelity.',
    ],
    tech: ['React', 'Azure OpenAI', 'WebSocket', 'Auth Middleware', 'Text-to-Speech', 'REST APIs'],
    architecture: {
      scope: 'Modernize a legacy conversational BI interface into a cohesive, authenticated React application tailored to FMCG finance and sales teams.',
      flow: 'React Branded UI + TTS Engine -> Auth Middleware -> WebSocket & Orchestrator APIs -> Azure OpenAI -> Financial / Sales / Customer Data',
      decisions: [
        'Centralized audio playback and voice-locale selection into a single handler to ensure accurate pronunciation across English and German voices.',
        'Structured sidebar question catalogs by business domain so clicking any question pre-populates or triggers analysis cleanly.',
      ],
    },
  },
  {
    id: 'koko-rag-suite',
    title: 'Koko LangGraph Bot & Enterprise RAG Suite',
    categories: ['Agentic AI & RAG'],
    domain: 'Agentic AI & Knowledge Retrieval',
    company: 'Covalese Global',
    summary:
      'LangGraph-powered conversational agent integration alongside dedicated enterprise React applications for Document RAG and Database RAG workflows.',
    highlights: [
      'Authored Python integration plans and resolved LangGraph SDK dependency conflicts for the Koko chatbot workflow.',
      'Architected enterprise-grade React frontend applications for both Document RAG and Database RAG chatbots.',
      'Integrated feature/new-websocket real-time streaming branches for responsive token-by-token and structured agent delivery.',
    ],
    tech: ['LangGraph', 'Python', 'React', 'WebSocket', 'Document RAG', 'DB RAG'],
    architecture: {
      scope: 'Establish reusable, enterprise-ready frontends and stateful Python agent graphs for unstructured document Q&A and structured DB querying.',
      flow: 'Enterprise React RAG UI -> WebSocket Stream -> LangGraph State Machine -> Vector Store (Doc RAG) / SQL Engine (DB RAG)',
      decisions: [
        'Pinned compatible LangGraph SDK dependencies to ensure stable stateful execution across graph nodes.',
        'Separated Document RAG citation views from Database RAG tabular/chart views while keeping a unified enterprise React shell.',
      ],
    },
  },
  {
    id: 'banking-reporting',
    title: 'AI Banking Chatbot & Automated Report Engine',
    categories: ['Agentic AI & RAG', 'Data & Reporting'],
    domain: 'Banking & Business Reporting',
    company: 'Covalese Global',
    summary:
      'Real-time banking assistant built with IBM Watson Assistant and FastAPI paired with an automated PDF/DOCX document generation engine.',
    highlights: [
      'Developed multi-intent banking workflows covering account onboarding, loan inquiries, and net banking support over WebSockets.',
      'Built reusable React + Redux Toolkit components synchronized with backend APIs.',
      'Automated template-driven PDF and DOCX report generation embedding dynamic business metrics and visualizations.',
    ],
    tech: ['Python', 'IBM Watson Assistant', 'FastAPI', 'React', 'Redux Toolkit', 'PDF / DOCX'],
    architecture: {
      scope: 'Streamline customer banking assistance and eliminate manual preparation of recurring business intelligence documents.',
      flow: 'React + Redux UI -> FastAPI + WebSocket -> Watson Assistant / Report Engine -> Dynamic PDF & DOCX Exports',
      decisions: [
        'Decoupled report templates from data aggregation pipelines so business stakeholders receive consistent chart-embedded exports.',
      ],
    },
  },
];

export const experience = [
  {
    company: 'Covalese Global',
    role: 'Full-Stack & AI Systems Engineer',
    period: '2023 – Present',
    location: 'Hyderabad, India',
    current: true,
    summary:
      'Lead full-stack and GenAI implementation across enterprise client engagements (Wipro, MCX, Himalaya, Dodla Dairy), owning architecture from React/WebSocket interfaces through FastAPI/LangGraph backends, SQL tuning, and CI/CD.',
    achievements: [
      'Architected enterprise Conversational BI and Copilot systems (Wipro Copilot, MCX Insights, Dodla Dairy BI) integrating Azure OpenAI, MCP orchestrators, and bi-directional WebSocket streaming.',
      'Engineered LangGraph multi-agent workflows (Koko) and enterprise-grade React applications for Document RAG and Database RAG chatbots.',
      'Improved SKU harmonization accuracy on Himalaya pipelines by enriching Material Master records with Ingredients & Benefits and refactoring search embedding flows.',
      'Built FastAPI backends, authentication middleware, Pandas CSV/Excel ingestion pipelines, and optimized stored procedures across PostgreSQL, Azure SQL, and MySQL.',
      'Automated Excel, PDF, and DOCX reporting with dynamic visualizations and standardized deployments using Docker Compose, Jenkins CI/CD, and Azure/Linux diagnostics.',
    ],
  },
  {
    company: 'Cloud Plinth PVT',
    role: 'UI/UX Designer (Intern)',
    period: '2023',
    location: 'Remote',
    current: false,
    summary:
      'Focused on enterprise ERP usability and web visual design in collaboration with product and engineering teams.',
    achievements: [
      'Redesigned core ERP interface workflows with user-centric layouts, contributing to a 15% expansion in customer base.',
      'Produced visual assets and UI specifications for company web properties and product presentations.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Jawaharlal Nehru Technological University Hyderabad (JNTUH)',
    period: '2019 – 2023',
    location: 'Hyderabad, India',
  },
];
