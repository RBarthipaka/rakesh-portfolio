export const profile = {
  initials: 'RB',
  name: 'Rakesh Barthipaka',
  role: 'Agentic AI Engineer',
  roleSubtitle: 'AI Agents • MCP • RAG • Python • Production AI Systems',
  experienceSummary: '3+ Years Experience',
  location: 'Hyderabad, India',
  availability: 'Available for Agentic AI & Senior AI/Full-Stack Engineering Roles',
  email: 'rakeshbarthipaka@gmail.com',
  phone: '+91 9515869091',
  phoneHref: 'tel:+919515869091',
  linkedin: 'https://www.linkedin.com/in/rakesh-barthipaka-847119239/',
  languages: 'English (Fluent), Telugu (Native), Hindi (Fluent)',
  headlineTop: 'Building Production',
  headlineAccent: 'Agentic AI & RAG Systems.',
  summary:
    'Agentic AI Engineer with 3+ years of experience at Covalense Global taking AI agents from problem definition to production systems business users depend on. Hands-on with LangGraph supervisor graphs, FastMCP tool servers, hybrid Qdrant/BM25 RAG, self-healing text-to-SQL, DeepEval benchmarks, and Langfuse observability—shipped on FastAPI, React, Docker, and Jenkins CI/CD.',
  highlights: [
    {
      label: 'Text-to-SQL Reliability',
      value: '95%+',
      detail: 'Query accuracy via schema validation & 3-retry reflection loop',
    },
    {
      label: 'Production Throughput',
      value: '10,000+ /day',
      detail: 'FastAPI REST & WebSocket/SSE services at sub-200ms latency',
    },
    {
      label: 'Enterprise Data Scope',
      value: '40+ Tables',
      detail: 'Governed PostgreSQL & SQL Server conversational BI & RAG',
    },
    {
      label: 'Engineering Tenure',
      value: '3+ Years',
      detail: 'Covalense Global • Oct 2023 – Present',
    },
  ],
};

export const architectureLayers = [
  {
    index: '01',
    layer: 'Supervisor & Tool Discovery',
    stack: ['LangGraph', 'LangChain', 'FastMCP', 'BM25 + Vector Tool Search', 'Redis Cache'],
    description:
      'Multi-agent supervisor graphs coordinating specialized SQL, analyst, document-parser, and scraper agents.',
  },
  {
    index: '02',
    layer: 'Hybrid RAG & Self-Healing SQL',
    stack: ['Azure OpenAI GPT-4o', 'Google Gemini', 'Qdrant', 'pgvector', '3-Retry Reflection'],
    description:
      'Hybrid dense + BM25 retrieval and schema-validated text-to-SQL reaching 95%+ execution accuracy.',
  },
  {
    index: '03',
    layer: 'Eval, Tracing & Guardrails',
    stack: ['DeepEval (G-Eval)', 'Langfuse Async SDK', 'Multi-Tenant RBAC', 'Rotating JWT', 'OAuth 2.0'],
    description:
      'Automated hallucination/toxicity regression benchmarks, token-cost tracing, audit logs, and output sanitization.',
  },
  {
    index: '04',
    layer: 'Serving, UI & CI/CD',
    stack: ['Python', 'FastAPI asyncio', 'WebSocket / SSE', 'React', 'Docker', 'Nginx', 'Jenkins'],
    description:
      'Sub-200ms APIs serving 10,000+ daily requests with real-time streaming frontends and automated deploys.',
  },
];

export const productionRigorPillars = [
  {
    id: 'self-healing',
    metric: '95%+ Accuracy',
    title: 'Self-Healing Agent Loops',
    description:
      'Schema validation paired with bounded retry-reflection loops (capped at 3 retries) prevents syntax errors, empty-result dead ends, and runaway agent loops.',
  },
  {
    id: 'eval-observability',
    metric: 'Zero Blind Deploys',
    title: 'DeepEval & Langfuse Telemetry',
    description:
      'Automated DeepEval benchmarks (G-Eval, hallucination, toxicity) across agent versions plus a custom async Langfuse SDK tracking latency, token cost, and prompt drift.',
  },
  {
    id: 'security-guardrails',
    metric: 'Enterprise-Safe',
    title: 'Multi-Tenant RBAC & Sanitization',
    description:
      'Governed data lookups backed by multi-tenant RBAC, OAuth 2.0, rotating JWT refresh tokens, audit logging, and strict output sanitization to protect schemas and credentials.',
  },
  {
    id: 'scale-latency',
    metric: '10k+ req/day • <200ms',
    title: 'Async Serving & Hybrid Retrieval',
    description:
      'Python asyncio FastAPI REST and WebSocket/SSE services integrated with Redis response caching, Qdrant, pgvector, and BM25 hybrid retrieval.',
  },
];

export const capabilityPillars = [
  {
    id: 'agents-mcp',
    tag: '01 / AGENTS & MCP ORCHESTRATION',
    title: 'Multi-Agent Systems & FastMCP Tool Servers',
    description:
      'Design end-to-end agent architectures from stakeholder scoping to governed execution—defining typed tools, memory, supervisor graphs, and failure recovery.',
    deliverables: [
      'LangGraph multi-agent supervisor graphs coordinating specialized domain agents',
      'Model Context Protocol (FastMCP) tool servers with response caching & BM25 + vector tool discovery',
      'Self-healing agent workflows with retry-reflection loops and deterministic loop caps',
    ],
  },
  {
    id: 'llms-rag',
    tag: '02 / LLMS, RAG & TEXT-TO-SQL',
    title: 'Hybrid Retrieval & Grounded Generation',
    description:
      'Build high-precision RAG and conversational analytics pipelines over structured enterprise warehouses and unstructured document stores.',
    deliverables: [
      'Hybrid dense vector + BM25 retrieval pipelines on Qdrant and pgvector',
      'Self-healing text-to-SQL over 40+ PostgreSQL and SQL Server tables (95%+ accuracy)',
      'Production LLM integration across Azure OpenAI (GPT-4o) and Google Gemini API',
    ],
  },
  {
    id: 'eval-monitoring',
    tag: '03 / AI TESTING & OBSERVABILITY',
    title: 'Automated Evaluation & Drift Monitoring',
    description:
      'Eliminate guesswork in LLM releases with versioned regression gates and real-time production telemetry across every agent trace.',
    deliverables: [
      'DeepEval automated test suites (G-Eval, hallucination, toxicity) across agent versions',
      'Langfuse tracing via custom async SDK monitoring latency, token cost & hallucination rates',
      'Early detection of prompt drift, stuck agents, and model-upgrade regressions',
    ],
  },
  {
    id: 'backend-security',
    tag: '04 / BACKEND, SECURITY & CI/CD',
    title: 'High-Throughput APIs, Guardrails & DevOps',
    description:
      'Connect agents securely to enterprise systems, streaming UIs, and automated deployment pipelines built for production reliability.',
    deliverables: [
      'FastAPI asyncio REST & WebSocket/SSE services handling 10,000+ req/day (<200ms latency)',
      'Multi-tenant RBAC, rotating JWT refresh tokens, OAuth 2.0, audit logging & output sanitization',
      'Docker, Docker Compose, Nginx, Jenkins CI/CD, Azure & AWS (SSM) production deployments',
    ],
  },
];

export const techStackGroups = [
  {
    category: 'Agents & MCP',
    items: [
      'AI Agents',
      'LangGraph (Supervisor Graphs)',
      'LangChain',
      'FastMCP Servers',
      'Agent Orchestration',
      'Self-Healing Workflows',
      'Retry-Reflection Loops',
    ],
  },
  {
    category: 'LLMs & RAG',
    items: [
      'Azure OpenAI (GPT-4o)',
      'Google Gemini API',
      'Hybrid Vector + BM25',
      'Qdrant',
      'pgvector',
      'Embeddings',
      'Text-to-SQL',
      'Retrieval-Grounded Generation',
    ],
  },
  {
    category: 'AI Eval & Observability',
    items: [
      'DeepEval (G-Eval, Hallucination, Toxicity)',
      'Regression Benchmarking',
      'LLM-as-a-Judge',
      'Langfuse Tracing (Async SDK)',
      'Latency & Token-Cost Monitoring',
    ],
  },
  {
    category: 'Backend, Frontend & Data',
    items: [
      'Python',
      'FastAPI',
      'asyncio',
      'WebSocket / SSE',
      'React',
      'TypeScript',
      'PostgreSQL',
      'SQL Server',
      'Redis',
      'Chart.js',
    ],
  },
  {
    category: 'Security & Guardrails',
    items: [
      'Multi-Tenant RBAC',
      'Rotating JWT',
      'OAuth 2.0',
      'Schema Validation',
      'Output Sanitization',
      'Audit Logging',
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      'Docker',
      'Docker Compose',
      'Jenkins CI/CD',
      'Nginx',
      'Azure',
      'AWS (SSM)',
      'Linux',
      'Git',
    ],
  },
];

export const projects = [
  {
    id: 'fmcg-copilot',
    title: 'Enterprise FMCG Copilot and Agentic Analytics Platform',
    categories: ['Multi-Agent & MCP', 'RAG & Conversational BI'],
    domain: 'Enterprise Copilot & Agentic BI',
    company: 'Covalense Global',
    impactMetric: '95%+ SQL Accuracy • Rotating JWT RBAC',
    summary:
      'Production multi-agent copilot combining a self-healing text-to-SQL pipeline, FastMCP tool server with response caching and BM25 + vector tool discovery, automated visual exports, and enterprise multi-tenant RBAC.',
    highlights: [
      'Built a self-healing text-to-SQL pipeline with schema validation and a 3-retry reflection loop reaching 95%+ query execution accuracy.',
      'Engineered an MCP tool server (FastMCP) featuring Redis response caching and hybrid BM25 + vector tool discovery.',
      'Automated interactive charts and Excel exports behind multi-tenant RBAC with rotating JWT refresh tokens, DeepEval gates, and Langfuse tracing.',
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'FastMCP', 'Azure OpenAI (GPT-4o)', 'DeepEval', 'Langfuse', 'BM25', 'Qdrant', 'PostgreSQL', 'Redis', 'Docker', 'Jenkins'],
    architecture: {
      scope: 'Deliver a governed enterprise copilot for FMCG business users that turns natural-language analytical questions into validated queries, charts, and Excel reports without exposing schemas or credentials.',
      flow: 'Client UI (JWT RBAC) -> FastAPI Gateway -> BM25 + Vector Tool Discovery -> FastMCP Server (Redis Cache) -> Self-Healing SQL Agent (<=3 Retries) -> PostgreSQL -> Chart / Excel Export -> Langfuse & DeepEval',
      decisions: [
        'Combined BM25 lexical search with Qdrant vector similarity for tool discovery so the agent selects accurate tools without blowing up prompt token budgets.',
        'Capped retry-reflection loops at 3 iterations with deterministic schema validation to eliminate stuck agents and syntax failures.',
        'Enforced multi-tenant RBAC with rotating JWT refresh tokens and output sanitization at the MCP execution boundary.',
      ],
    },
  },
  {
    id: 'ianalyst',
    title: 'iAnalyst — Multi-Agent Enterprise Data & Analytics Assistant',
    categories: ['Multi-Agent & MCP', 'RAG & Conversational BI'],
    domain: 'Multi-Agent Supervisor System',
    company: 'Covalense Global',
    impactMetric: '4 Specialized Agents • Governed MCP Execution',
    summary:
      'LangGraph supervisor architecture coordinating SQL, analyst, document-parser, and web-scraper agents with FastMCP governed query execution, sanitized outputs, and Qdrant RAG ingestion pipelines.',
    highlights: [
      'Designed a LangGraph multi-agent supervisor graph routing complex tasks across SQL, analyst, document-parser, and web-scraper agents.',
      'Exposed governed database execution and output sanitization through FastMCP tools to prevent schema or sensitive data leakage.',
      'Built Qdrant RAG ingestion pipelines and real-time WebSocket streaming deployed with Docker, Nginx, and Jenkins CI/CD.',
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'MCP', 'Azure OpenAI', 'Google Gemini API', 'PostgreSQL', 'Qdrant', 'WebSockets', 'Docker', 'Nginx', 'Jenkins'],
    architecture: {
      scope: 'Enable enterprise analysts to combine internal database metrics, parsed documents, and external web context inside one governed conversational workflow.',
      flow: 'WebSocket Client -> FastAPI -> LangGraph Supervisor -> [SQL Agent | Analyst Agent | Doc Parser | Web Scraper] -> FastMCP Governed Tools + Qdrant RAG -> Sanitized Stream',
      decisions: [
        'Used a LangGraph supervisor state machine to isolate agent responsibilities and avoid single-prompt overload across heterogeneous tasks.',
        'Routed both Azure OpenAI and Google Gemini models behind unified MCP tool contracts with strict output sanitization.',
      ],
    },
  },
  {
    id: 'conversational-bi',
    title: 'Conversational BI Analytics Platform',
    categories: ['RAG & Conversational BI'],
    domain: 'Enterprise Financial & Sales BI',
    company: 'Covalense Global',
    impactMetric: '40+ Enterprise Tables • Sub-200ms APIs',
    summary:
      'RAG-grounded conversational BI agent empowering business stakeholders to query 40+ financial and sales tables in natural language with dynamic Chart.js visualizations.',
    highlights: [
      'Grounded natural-language analytics across 40+ PostgreSQL financial and sales tables using schema/metric retrieval in a Vector DB.',
      'Orchestrated LangGraph and MCP workflows with Azure OpenAI to generate accurate aggregations and interactive Chart.js visuals.',
      'Delivered low-latency FastAPI endpoints enabling non-technical teams to explore KPIs without writing SQL.',
    ],
    tech: ['Python', 'FastAPI', 'Azure OpenAI', 'PostgreSQL', 'LangGraph', 'MCP', 'Vector DB', 'RAG', 'Chart.js'],
    architecture: {
      scope: 'Give finance and sales leadership self-serve conversational access to 40+ relational tables while keeping metric definitions consistent.',
      flow: 'BI Frontend (Chart.js) -> FastAPI -> LangGraph + Vector DB Schema Retrieval -> MCP SQL Execution -> PostgreSQL (40+ Tables) -> Structured Chart Payload',
      decisions: [
        'Retrieved only relevant table schemas and business-term definitions via Vector DB RAG before SQL generation, boosting accuracy across 40+ tables.',
        'Returned structured chart series alongside tabular summaries for instant Chart.js rendering.',
      ],
    },
  },
  {
    id: 'sku-harmonization',
    title: 'AI-Based SKU Mapping and Harmonization Engine',
    categories: ['NLP & Matching', 'RAG & Conversational BI'],
    domain: 'Retail & Catalog Intelligence',
    company: 'Covalense Global',
    impactMetric: 'Explainable Scoring • Hybrid Qdrant + BM25',
    summary:
      'Automated SKU matching pipeline combining hybrid Qdrant + BM25 retrieval and LLM-based scoring to replace manual product harmonization with explainable, auditable decisions.',
    highlights: [
      'Replaced manual SKU mapping workflows with a hybrid retrieval pipeline combining dense embeddings (Qdrant) and BM25 lexical matching.',
      'Implemented LLM-based candidate scoring that produces explainable, auditable match rationales for QC teams.',
      'Integrated with SQL Server data stores and deployed via Docker, Jenkins, and AWS.',
    ],
    tech: ['Python', 'FastAPI', 'LLMs', 'Embeddings', 'Qdrant', 'BM25', 'SQL Server', 'Docker', 'Jenkins', 'AWS'],
    architecture: {
      scope: 'Automate competitor-to-catalog SKU harmonization at scale while giving analysts full auditability into why each match was scored.',
      flow: 'Catalog & Competitor SKUs -> Embedding + BM25 Hybrid Retrieval (Qdrant) -> LLM Scoring & Rationale Generator -> SQL Server Audit Store -> FastAPI Review API',
      decisions: [
        'Paired BM25 exact token signals (weights, pack sizes, SKUs) with Qdrant semantic embeddings to capture both exact specs and functional equivalence.',
        'Persisted structured LLM scoring rationales in SQL Server so every automated mapping decision remains human-auditable.',
      ],
    },
  },
  {
    id: 'banking-chatbot',
    title: 'AI-Based Discourse Chatbot for Banking Industry',
    categories: ['NLP & Matching'],
    domain: 'Banking & Conversational NLP',
    company: 'Covalense Global',
    impactMetric: 'Multi-Intent NLP • Dialogue Flows',
    summary:
      'Production conversational banking assistant built with Python, IBM Watson Assistant, intent-entity NLP models, and structured REST dialogue flows.',
    highlights: [
      'Designed intent-entity NLP models and multi-turn dialogue flows covering account services, loan inquiries, and customer FAQs.',
      'Integrated Python REST APIs with Watson Assistant to validate customer requests and trigger backend banking workflows reliably.',
      'Reduced repetitive tier-1 support queries through deterministic fallback and guided escalation paths.',
    ],
    tech: ['Python', 'IBM Watson Assistant', 'NLP', 'REST APIs', 'Dialogue Flow Design'],
    architecture: {
      scope: 'Automate high-volume banking customer guidance for account onboarding, loan eligibility, and net banking FAQs with predictable intent routing.',
      flow: 'Customer Channel -> REST API Layer -> IBM Watson Assistant (Intent/Entity NLP) -> Structured Dialogue Manager -> Banking Service Endpoints',
      decisions: [
        'Separated deterministic compliance-sensitive banking intents from open FAQ flows using structured dialogue state machines.',
      ],
    },
  },
];

export const experience = [
  {
    company: 'Covalense Global',
    role: 'Software Engineer (AI Agents and LLM Applications)',
    period: 'October 2023 – Present',
    location: 'Hyderabad, India',
    current: true,
    summary:
      'Owned end-to-end builds of production AI agent systems—scoping problems with stakeholders, designing agents, tools, and guardrails in Python, validating with DeepEval & Langfuse, and shipping on FastAPI, Docker, and Jenkins CI/CD.',
    achievements: [
      'Owned end-to-end builds of production AI agent systems for business users, including a multi-agent enterprise copilot and a conversational analytics assistant spanning 40+ tables.',
      'Designed agent internals: typed tool definitions, a FastMCP tool server, LangGraph supervisor graphs coordinating specialized agents, governed lookups in PostgreSQL & SQL Server, and RBAC/schema guardrails.',
      'Built a self-healing text-to-SQL agent with schema validation and retry-reflection loops capped at 3 retries, reaching 95%+ query execution accuracy without getting stuck on syntax or empty-result errors.',
      'Built automated AI evaluation and observability: DeepEval benchmarks (G-Eval, hallucination, toxicity), cross-version regression tests, and Langfuse tracing via a custom async SDK monitoring latency, token cost, and hallucination rates.',
      'Connected agents to backend systems through FastAPI REST and WebSocket/SSE services handling 10,000+ requests/day at sub-200ms latency, alongside Qdrant and pgvector RAG pipelines.',
      'Authored technical design docs and runbooks for engineering teams and shipped continuously with Git, Docker, and Jenkins CI/CD in Agile/Scrum sprints.',
    ],
  },
  {
    company: 'Cloud Plinth Pvt Ltd',
    role: 'UI/UX Design Intern',
    period: '2023',
    location: 'Remote',
    current: false,
    summary:
      'Collaborated with the product team on enterprise ERP interface design and visual asset systems.',
    achievements: [
      'Designed UI components and visual assets in Figma for an enterprise ERP application alongside the core product team.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Jawaharlal Nehru Technological University Hyderabad (JNTUH)',
    period: '2019 – 2023',
    location: 'Hyderabad, India',
  },
];
