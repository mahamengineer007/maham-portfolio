export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: 'AI Agents' | 'LLM Infrastructure' | 'React Platform' | 'Distributed Systems';
  year: string;
  role: string;
  tagline: string;
  summary: string;
  metrics: { label: string; value: string }[];
  architecture: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  impact: string;
  highlights: string[];
  stack: string[];
}

export const PROFILE = {
  name: 'Maham',
  title: 'Principal AI & Full-Stack Architect',
  experienceYears: '15+ Years',
  location: 'Remote / Global',
  email: 'maham@architect.dev',
  availability: 'Available for Principal / Advisory & AI Architecture',
  headline: 'Architecting production AI systems & high-craft React platforms.',
  subheadline:
    'With 15+ years of engineering leadership, I design resilient distributed backends, autonomous LLM workflows, and sub-50ms React interfaces that scale to millions.',
  avatar: '/images/maham.jpg',
};

export const IMPACT_METRICS = [
  { value: '15+', label: 'Years Engineering', detail: 'Production web, cloud & AI' },
  { value: '40+', label: 'Systems Shipped', detail: 'Enterprise & startup scale' },
  { value: '99.98%', label: 'Platform Uptime', detail: 'Multi-region resilience' },
  { value: '10M+', label: 'Daily AI Requests', detail: 'Low-latency inference' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2022 — Present',
    role: 'Principal AI & Systems Architect',
    company: 'NexusAI Labs',
    location: 'San Francisco (Remote)',
    impact: 'Led architecture for a multi-agent orchestration platform serving 10M+ daily inferences.',
    highlights: [
      'Designed hybrid RAG + tool-calling pipelines with deterministic guardrails and sub-400ms streaming TTFT.',
      'Architected a React 19 + TypeScript real-time observability studio with WebSocket token streaming.',
      'Reduced LLM inference spend by 42% via semantic caching, model routing, and quantized fallback.',
    ],
    stack: ['React', 'TypeScript', 'Python', 'LangGraph', 'PostgreSQL', 'Kubernetes'],
  },
  {
    period: '2018 — 2022',
    role: 'Staff Frontend & Platform Engineer',
    company: 'Vanguard Cloud',
    location: 'London / Remote',
    impact: 'Scaled design system and micro-frontend platform across 18 product squads.',
    highlights: [
      'Built a zero-runtime-overhead React component library adopted by 120+ engineers.',
      'Cut Core Web Vitals LCP from 3.4s to 0.9s using edge caching, code-splitting, and streaming SSR.',
      'Mentored 25+ senior engineers on state machines, accessibility, and performance profiling.',
    ],
    stack: ['React', 'Next.js', 'GraphQL', 'Tailwind CSS', 'Vite', 'Playwright'],
  },
  {
    period: '2014 — 2018',
    role: 'Senior Full-Stack Lead',
    company: 'FinScale Systems',
    location: 'Dubai / Hybrid',
    impact: 'Engineered high-throughput payment & analytics dashboards processing $2B+ annual volume.',
    highlights: [
      'Designed event-driven microservices with idempotent ledger reconciliation.',
      'Delivered real-time fraud visualization UIs handling 5,000+ live events/sec.',
    ],
    stack: ['TypeScript', 'Node.js', 'React', 'Redis', 'Kafka', 'AWS'],
  },
  {
    period: '2011 — 2014',
    role: 'Software Engineer',
    company: 'CoreWeb Studio',
    location: 'Lahore',
    impact: 'Built foundational web applications, REST APIs, and responsive UI systems.',
    highlights: [
      'Transitioned legacy monoliths to modular SPA architectures and automated CI/CD.',
    ],
    stack: ['JavaScript', 'HTML5/CSS3', 'PHP', 'MySQL', 'Docker'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'axon-orchestrator',
    title: 'Axon Multi-Agent Orchestrator',
    category: 'AI Agents',
    year: '2026',
    role: 'Principal Architect',
    tagline: 'Deterministic multi-agent runtime with live execution graph & human-in-the-loop.',
    summary:
      'An enterprise AI orchestration engine that coordinates specialized planning, retrieval, and code-execution agents with full trace replay and cost telemetry.',
    metrics: [
      { label: 'TTFT Latency', value: '310ms' },
      { label: 'Cost Reduction', value: '-42%' },
      { label: 'Eval Accuracy', value: '96.4%' },
    ],
    architecture: [
      'DAG-based state machine with checkpointed memory in PostgreSQL + pgvector',
      'Semantic router dispatching queries across frontier and fine-tuned open-weights models',
      'React Flow + WebSocket canvas for real-time node inspection and trace Replay',
    ],
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'pgvector', 'Redis'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'pulse-inference-gateway',
    title: 'Pulse LLM Inference Gateway',
    category: 'LLM Infrastructure',
    year: '2025',
    role: 'Lead Systems Architect',
    tagline: 'Unified multi-provider AI gateway with semantic caching & automatic failover.',
    summary:
      'High-throughput edge gateway sitting in front of OpenAI, Anthropic, and self-hosted vLLM clusters with sub-10ms routing overhead and token-level rate limiting.',
    metrics: [
      { label: 'Throughput', value: '12k req/s' },
      { label: 'Cache Hit Rate', value: '38%' },
      { label: 'Uptime', value: '99.99%' },
    ],
    architecture: [
      'Edge-deployed Rust/TypeScript proxy with circuit breakers and health-scored upstreams',
      'Vector similarity cache for recurring enterprise prompts',
      'Real-time React telemetry dashboard for token burn, p99 latency, and error budgets',
    ],
    stack: ['TypeScript', 'React', 'vLLM', 'Redis', 'ClickHouse', 'Docker'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'prism-design-platform',
    title: 'Prism React Design System',
    category: 'React Platform',
    year: '2024',
    role: 'Staff Frontend Architect',
    tagline: 'Accessible, token-driven UI architecture powering 18+ enterprise web apps.',
    summary:
      'A strict TypeScript component system with automated visual regression, WCAG AAA compliance, and sub-15KB core bundle footprint.',
    metrics: [
      { label: 'Adoption', value: '18 Teams' },
      { label: 'Bundle Size', value: '14.2 KB' },
      { label: 'Lighthouse', value: '100/100' },
    ],
    architecture: [
      'Headless primitives with Radix-inspired keyboard navigation and focus management',
      'Automated Figma-to-CSS-variable token pipeline via GitHub Actions',
      'Interactive Storybook & playground with live accessibility auditing',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Playwright'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'sentinel-stream-analytics',
    title: 'Sentinel Real-Time Stream UI',
    category: 'Distributed Systems',
    year: '2023',
    role: 'Principal Frontend Lead',
    tagline: 'Zero-jank 60fps observability console for high-frequency financial & AI events.',
    summary:
      'Virtualised data grid and canvas-accelerated time-series engine capable of rendering 50,000+ streaming rows without dropping frames.',
    metrics: [
      { label: 'Frame Rate', value: '60 FPS' },
      { label: 'Event Rate', value: '5k/sec' },
      { label: 'Memory Cap', value: '< 120MB' },
    ],
    architecture: [
      'Web Worker ring-buffer ingestion keeping the main React thread completely unblocked',
      'Virtualized row rendering with binary-search scroll indexing',
      'Keyboard-first command palette and instant regex filtering',
    ],
    stack: ['React', 'Web Workers', 'TypeScript', 'Kafka', 'WebSockets'],
    liveUrl: '#',
    repoUrl: '#',
  },
];

export const TECH_STACK = [
  {
    group: 'AI & LLM Systems',
    items: ['LangGraph', 'RAG & pgvector', 'Multi-Agent Systems', 'vLLM / Inference', 'Eval Pipelines', 'Prompt Engineering'],
  },
  {
    group: 'Frontend & React',
    items: ['React 19', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Web Workers'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Python / FastAPI', 'PostgreSQL', 'Redis', 'GraphQL', 'Kafka'],
  },
  {
    group: 'Cloud & Architecture',
    items: ['AWS / GCP', 'Kubernetes', 'Docker', 'CI/CD', 'Edge Computing', 'Observability'],
  },
];
