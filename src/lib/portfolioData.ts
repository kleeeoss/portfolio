import {
  CertificationItem,
  FlagshipSystem,
  SideProject,
  SkillGroup,
} from './types';

export const PERSONAL_INFO = {
  name: 'Garv Vaidya',
  handle: '@kleeeoss',
  role: 'Systems, Cloud & Applied AI',
  status: 'Available for 2027 SWE / AI Infra roles',
  philosophy:
    'Designing deterministic execution sandboxes, low-latency storage engines, and fault-tolerant orchestration planes. Focused on predictable tail latency, isolation boundaries, and measurable reliability.',
  location: 'Jabalpur, India',
  email: 'garvvaidya24@outlook.com',
  phone: '+91 7067769237',
  githubUrl: 'https://github.com/kleeeoss',
  linkedinUrl: 'https://www.linkedin.com/in/garvaidya/',
  resumePdfUrl: '/resume.pdf',
  education: {
    institution: 'Hitkarini College of Engineering and Technology',
    degree: 'B.Tech in Computer Science & Engineering (RGPV, Bhopal)',
    location: 'Jabalpur, MP',
    period: '2023 — 2027',
  },
};

export const FLAGSHIP_SYSTEMS: FlagshipSystem[] = [
  {
    id: 'lucid-ci',
    index: '01',
    name: 'Lucid-CI',
    subtitle: 'AI-Native DevSecOps Platform & Dynamic Sandbox',
    shortSummary:
      'Ephemeral gVisor sandbox + Go Tree-sitter AST taint engine + Vertex AI remediation with cryptographic nonce fencing.',
    stripMetrics: ['0.0% ASR (20 vectors)', '512MB cgroups · --net none', 'AWS EC2 · gVisor'],
    architectureSummary:
      'Lucid-CI intercepts untrusted pull requests through an asynchronous FastAPI + SQS pipeline, runs static taint traversal via a Go Tree-sitter engine, executes unverified code inside ephemeral Google gVisor (runsc) sandboxes, and generates Pydantic V2-validated remediation patches guarded by 128-bit dynamic XML nonce boundaries.',
    designDecisions: [
      'Enforces user-space kernel syscall interception via Google gVisor (runsc) with strict cgroups (512MB RAM, 100 PIDs) and --net none isolation to eliminate host container escapes.',
      'Generates a fresh 128-bit cryptographic XML boundary nonce per LLM remediation request, neutralizing indirect prompt injection across 20 adversarial attack vectors (0.0% ASR).',
      'Combines fast pure-Go Tree-sitter AST sink tracing (<21 ms) with contract-first Pydantic V2 patch verification, automatic model failover, and modular Terraform AWS SQS/VPC provisioning.',
    ],
    benchmarks: [
      {
        metric: 'Prompt Injection ASR',
        value: '0.0% (0/20)',
        methodology: '128-bit cryptographic XML nonce fencing via Vertex AI (gemini-3.5-flash-lite)',
      },
      {
        metric: 'Container Escape Isolation',
        value: '0 Escapes',
        methodology: 'Google gVisor (runsc) guest kernel · 512MB RAM · 100 PIDs · --net none',
      },
      {
        metric: 'AST Taint Traversal',
        value: '< 21 ms',
        methodology: 'Pure-Go Tree-sitter source-to-sink analysis across Go/Python PR diffs',
      },
      {
        metric: 'Patch Schema Gate',
        value: 'Pydantic V2',
        methodology: 'Contract-first structured remediation with automated Gemini Flash failover',
      },
    ],
    techStack: [
      'Go',
      'Python',
      'FastAPI',
      'Google gVisor (runsc)',
      'Docker',
      'Terraform',
      'AWS EC2 & SQS',
      'Vertex AI',
    ],
    githubUrl: 'https://github.com/kleeeoss/project-lucid',
    deploymentScope: 'AWS EC2 · gVisor · Terraform',
  },
  {
    id: 'ares',
    index: '02',
    name: 'Ares',
    subtitle: 'Distributed Hybrid Vector Search Engine',
    shortSummary:
      'Distributed gRPC/Protobuf vector search engine with CRC32 WAL, HNSW ANN, Int8 quantization, Cross-Encoder reranking & Adaptive HyDE.',
    stripMetrics: ['0.147ms p50 (15.24×)', '0.7003 BEIR NDCG@10', '3.96× Int8 Compression'],
    architectureSummary:
      'Ares decouples a stateless FastAPI Query Coordinator from stateful Protobuf/gRPC shards using SHA-256 consistent hashing (128 vnodes/shard) and non-blocking CoreDNS headless discovery. Each shard pairs a crash-safe CRC32 append-only WAL with hnswlib cosine ANN, Symmetric Int8 scalar quantization, and BM25Okapi lexical search, fused globally via Reciprocal Rank Fusion and a local Cross-Encoder.',
    designDecisions: [
      'Replaced JSON HTTP float arrays with single-pass Coordinator query encoding over binary Protobuf/gRPC with local subchannel pools for instant pod-restart failover.',
      'Built crash-safe shard durability via length-prefixed CRC32 WAL frames + fsync + atomic snapshot compaction (os.replace), surviving torn-tail SIGKILL corruption cleanly.',
      'Gated Vertex AI HyDE query expansion behind dense confidence/margin thresholds so high-confidence queries skip the LLM completely (67% of calls eliminated).',
    ],
    benchmarks: [
      {
        metric: 'BEIR SciFact NDCG@10',
        value: '0.7003 (+5.32)',
        methodology: '5,183 abstracts · 300 queries: Dense 0.6471 → Hybrid RRF 0.6883 → +Cross-Encoder 0.7003 (0.8362 Recall@10)',
      },
      {
        metric: '50k Vector HNSW Latency',
        value: '0.147 ms p50',
        methodology: '50,000 × 384-d vectors (15.24× speedup over 2.233 ms exact scan at 1.000 Recall@10)',
      },
      {
        metric: 'Int8 Scalar Quantization',
        value: '3.96× RAM',
        methodology: '18.50 MB vs 73.24 MB float32 at 0.983 Recall@10 across 50,000 vectors',
      },
      {
        metric: 'WAL SIGKILL Recovery',
        value: '38.09 ms',
        methodology: '1,000/1,000 docs restored after torn-tail corruption (22 corrupt bytes truncated)',
      },
      {
        metric: 'Adaptive HyDE Gating',
        value: '67% Skipped',
        methodology: 'Live Vertex AI ADC (gemini-3.5-flash-lite) skipped 10/15 confident queries',
      },
    ],
    techStack: [
      'Python 3.12',
      'gRPC / Protobuf',
      'FastAPI',
      'hnswlib (HNSW)',
      'PyTorch',
      'BM25Okapi',
      'Kubernetes StatefulSets',
      'Vertex AI',
    ],
    githubUrl: 'https://github.com/kleeeoss/project-ares',
    deploymentScope: 'Kubernetes StatefulSet · PVCs · HPA',
  },
  {
    id: 'leviathan',
    index: '03',
    name: 'Leviathan',
    subtitle: 'Durable Multi-Agent DAG Workflow Orchestrator',
    shortSummary:
      'Event-sourced DAG orchestrator with 2-tier FinOps routing, Redis SHA-256 step cache, HITL approval gates & SQS DLQ isolation.',
    stripMetrics: ['2.81s SIGKILL recovery', '3.93× cache speedup', 'K8s HPA · SQS DLQ'],
    architectureSummary:
      'Leviathan separates a durable PostgreSQL 16 event-sourced FastAPI Control Plane from horizontally scalable SQS worker pods. Submitted JSON workflows pass Kahn’s O(V+E) topological/schema validation before dispatching frontier nodes over AWS SQS with visibility-timeout heartbeats, RedrivePolicy DLQ isolation, deterministic Redis step caching, and 2-tier Fast→Strong FinOps escalation.',
    designDecisions: [
      'Persists every workflow transition in PostgreSQL (workflow_runs, task_states, append-only workflow_events) before SQS dispatch so SIGKILL restarts resume with zero duplicate LLM spend.',
      'Enforces strict queue semantics: transient/poison payloads remain undeleted until SQS RedrivePolicy moves them to the Dead-Letter Queue (/dlq & /dlq/redrive); terminal results ACK cleanly.',
      'Tracks cumulative token & USD spend across every Pydantic V2 validation retry and tier escalation, triggering a BFS BUDGET_HALTED cascade if max_budget_usd is breached.',
    ],
    benchmarks: [
      {
        metric: 'Live Docker SIGKILL Recovery',
        value: '2.81 s',
        methodology: 'Orchestrator SIGKILL mid-DAG → PostgreSQL event-log replay → 3/3 tasks completed with 0 duplicate spend',
      },
      {
        metric: 'Redis SHA-256 Step Cache',
        value: '3.93× faster',
        methodology: '4-task DAG cold 1127.4 ms ($0.001995) → warm 286.9 ms ($0.00, 4/4 cache hits, 100% LLM savings)',
      },
      {
        metric: 'FinOps Hard-Budget Breaker',
        value: 'BFS Cascade',
        methodology: '$0.05 cap breached at $0.325 → downstream nodes halted (BUDGET_HALTED) before SQS dispatch',
      },
      {
        metric: 'Automated Verification',
        value: '11/11 Passed',
        methodology: 'Live Postgres crash-resume, HITL/branching, LocalStack SQS poison DLQ redrive & live Vertex AI ADC check',
      },
    ],
    techStack: [
      'Python 3.12',
      'FastAPI',
      'PostgreSQL 16',
      'Redis 7',
      'AWS SQS / LocalStack',
      'Terraform',
      'Kubernetes HPA',
      'Pydantic V2',
    ],
    githubUrl: 'https://github.com/kleeeoss/project-leviathan',
    deploymentScope: 'Kubernetes HPA · Terraform SQS',
  },
  {
    id: 'syncnote',
    index: '04',
    name: 'SyncNote',
    subtitle: 'Real-Time Distributed Sync & AI Knowledge Engine',
    shortSummary:
      'Multi-replica FastAPI sync backend with PostgreSQL 16 Force RLS, If-Match OCC, Redis Pub/Sub WebSockets & Outbox pgvector search.',
    stripMetrics: ['455.9 req/s reads', '7.09ms cross-replica WS', 'FORCE RLS · 115/115 Outbox'],
    architectureSummary:
      'SyncNote runs stateless async FastAPI replicas behind NGINX over bounded asyncpg pools and PostgreSQL 16 + pgvector. Every request enforces database-engine Row-Level Security (FORCE RLS via SET LOCAL app.current_user_id), optimistic concurrency (If-Match / 409 Conflict), cross-replica WebSocket fan-out over Redis Pub/Sub, and a Transactional Outbox → Redis Streams worker generating semantic backlinks and Vertex AI diff summaries.',
    designDecisions: [
      'Moved tenant isolation from application WHERE clauses into PostgreSQL’s query planner using a dedicated non-superuser role (syncnote_app) and FORCE ROW LEVEL SECURITY.',
      'Eliminated dual-write drift by writing note mutations and outbox_events in one ACID transaction; relays claim batches via FOR UPDATE SKIP LOCKED and XACK strictly post-commit.',
      'Warmed all-MiniLM-L6-v2 inside FastAPI lifespan (plus Kubernetes startupProbe), dropping hybrid pgvector + tsvector RRF search p95 from 8063 ms cold to 18.86 ms steady-state.',
    ],
    benchmarks: [
      {
        metric: 'Multi-Replica REST Throughput',
        value: '455.9 req/s',
        methodology: 'Reads p50 21.10 ms / p95 29.66 ms · Writes p50 28.65 ms (230.0 req/s) across 7-container Compose stack',
      },
      {
        metric: 'Cross-Replica WS Fan-Out',
        value: '7.09 ms p50',
        methodology: 'p95 8.24 ms across 15 trials mutating api-1 and receiving live event on api-2 via Redis Pub/Sub',
      },
      {
        metric: 'Hybrid pgvector + tsvector RRF',
        value: '16.99 ms p50',
        methodology: 'p95 18.86 ms across 20 tenant-isolated queries combining HNSW cosine + full-text RRF (k=60)',
      },
      {
        metric: 'OCC & Outbox Reliability',
        value: '1×200 / 9×409',
        methodology: '10 concurrent stale writers on v1; 115/115 live notes enriched asynchronously in 9.81 s; 16/16 pytest passed',
      },
    ],
    techStack: [
      'Python 3.12',
      'FastAPI',
      'PostgreSQL 16 (RLS)',
      'pgvector',
      'Redis Pub/Sub & Streams',
      'NGINX',
      'Kubernetes',
      'Vertex AI',
    ],
    githubUrl: 'https://github.com/kleeeoss/syncnote-api',
    deploymentScope: 'Kubernetes · NGINX · pgvector',
  },
];

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: 'kestrel',
    name: 'Kestrel',
    category: 'Quantitative Energy Risk & Forecasting',
    description:
      'UK wholesale Day-Ahead electricity procurement and wind forecast uncertainty terminal built on authentic Elexon BMRS settlement data (FUELHH/WINDFOR) with strict zero-lookahead causality and non-parametric P50–P95 shortfall VaR.',
    techStack: ['Python', 'FastAPI', 'React 18', 'TypeScript', 'Recharts', 'Playwright', 'Docker'],
    githubUrl: 'https://github.com/kleeeoss/kestrel',
    liveUrl: 'https://kestrel-kleos6.vercel.app',
    highlight: '47 deterministic offline tests · Live on Vercel',
  },
  {
    id: 'job-harvester',
    name: 'Job Harvester',
    category: 'Distributed Ingestion & ATS Intelligence',
    description:
      'Stateful asynchronous job & internship harvester querying 11 public ATS JSON/XML APIs (Ashby, Greenhouse, Lever, Workday, Rippling, Workable, Gem, Personio) and 4 live remote feeds with SQLite WAL tracking and 0–100 stack scoring.',
    techStack: ['Python', 'AsyncIO', 'httpx', 'SQLite (WAL)', 'Multi-ATS APIs', 'Pytest'],
    githubUrl: 'https://github.com/kleeeoss/job-harvester',
    highlight: '112+ automated unit tests · Net-new diff reports',
  },
  {
    id: 'aura-productivity-suite',
    name: 'Aura Productivity Suite',
    category: 'Desktop Runtimes & Audio Synthesis',
    description:
      'Cross-platform focus workspace built with React 19, Tauri v2, and Rust. Implements Web Worker drift-immune timers decoupled from main-thread throttling alongside synthesized Web Audio pink-noise soundscapes.',
    techStack: ['React 19', 'Tauri v2', 'Rust', 'TypeScript', 'Web Audio API'],
    githubUrl: 'https://github.com/kleeeoss/aura-productivity-suite',
  },
  {
    id: 'oblivion',
    name: 'Oblivion',
    category: 'Systems Hardening & Storage Sanitization',
    description:
      'Asset sanitization utility implementing NIST SP 800-88 and multi-pass pseudorandom overwrite routines with signed SHA-256 verification certificates.',
    techStack: ['Python', 'C++', 'POSIX Storage', 'Cryptography'],
    githubUrl: 'https://github.com/kleeeoss/oblivion',
  },
  {
    id: 'veritas',
    name: 'Veritas',
    category: 'Media Integrity & Forensics',
    description:
      'Digital media provenance and tamper-detection pipeline inspecting SHA-256 fingerprints, metadata anomalies, and compression quantization artifacts.',
    techStack: ['Python', 'FastAPI', 'OpenCV', 'PyTorch'],
    githubUrl: 'https://github.com/kleeeoss/veritas',
  },
  {
    id: 'beacon',
    name: 'Beacon',
    category: 'Applied NLP & Intervention Tracking',
    description:
      'Asynchronous sentiment and wellness risk-scoring backend with anonymization boundaries and explainable intervention alerts.',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Transformers', 'Docker'],
    githubUrl: 'https://github.com/kleeeoss/beacon',
  },
  {
    id: 'mock-vulnerable-repo',
    name: 'Mock Vulnerable Repo',
    category: 'DevSecOps & AST Benchmark Fixtures',
    description:
      'Polyglot synthetic vulnerability corpus (SQLi, os/exec injection, insecure deserialization, hallucinated packages) used as deterministic regression fixtures for Lucid-CI.',
    techStack: ['Go', 'Python', 'JavaScript', 'OWASP Top 10'],
    githubUrl: 'https://github.com/kleeeoss/mock-vulnerable-repo',
  },
  {
    id: 'algorithm-visualizer',
    name: 'Algorithm Visualizer',
    category: 'State Machines & DSA',
    description:
      'Deterministic frame-stepping visualizer comparing sorting and graph traversal state transitions with bidirectional replay.',
    techStack: ['TypeScript', 'React', 'Canvas API'],
    githubUrl: 'https://github.com/kleeeoss/algorithm-visualizer',
  },
  {
    id: 'hybrid-finance-tracker',
    name: 'Hybrid Finance Tracker',
    category: 'Double-Entry Ledger & CLI',
    description:
      'ACID-enforced personal finance ledger pairing a Click CLI and Flask REST API over SQLite with parameterized balance reconciliation.',
    techStack: ['Python', 'Flask', 'SQLite', 'Click', 'Pytest'],
    githubUrl: 'https://github.com/kleeeoss/Hybrid-Finance-Tracker',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI / ML & Retrieval',
    items: [
      'PyTorch',
      'Sentence-Transformers',
      'HNSW (hnswlib)',
      'Cross-Encoder Reranking',
      'BM25',
      'Adaptive HyDE',
      'Vertex AI (Gemini)',
      'FinOps Metering',
    ],
  },
  {
    category: 'Backend & Distributed Systems',
    items: [
      'Python',
      'Go',
      'FastAPI',
      'gRPC / Protobuf',
      'AsyncIO',
      'WebSockets',
      'SSE',
      'Pydantic V2',
      'Event Sourcing',
    ],
  },
  {
    category: 'Cloud Infrastructure & DevOps',
    items: [
      'AWS (EC2, SQS, RDS, S3, IAM, VPC)',
      'Docker',
      'Kubernetes (StatefulSets, HPA)',
      'Google gVisor (runsc)',
      'Terraform',
      'Prometheus',
      'GitHub Actions',
    ],
  },
  {
    category: 'Data, Queues & Security',
    items: [
      'PostgreSQL 16 (pgvector, Force RLS)',
      'Redis (Streams, Pub/Sub)',
      'LocalStack',
      'Scrypt',
      'JWT',
      'Pytest',
      'Linux / POSIX',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'deepmind-slm',
    title: 'Train A Small Language Model',
    issuer: 'Google DeepMind',
    date: 'Jun 2026',
    focus: 'SLM training loops, tokenizer design, and parameter-efficient fine-tuning',
  },
  {
    id: 'gcp-multi-agent',
    title: 'Deploy Multi-Agent Architectures',
    issuer: 'Google Cloud',
    date: 'Jun 2026',
    focus: 'Distributed agent orchestration, structured routing, and durable state',
  },
  {
    id: 'aws-ai-practitioner',
    title: 'AWS Artificial Intelligence Practitioner',
    issuer: 'Amazon Web Services',
    date: 'May 2026',
    focus: 'Foundation model evaluation, cloud AI security, and production scaling',
  },
];
