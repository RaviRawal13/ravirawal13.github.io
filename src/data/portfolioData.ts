export const ASSETS = {
  portrait: '/img/portrait_principal_engineer.jpg',
  diagramLight: '/img/diagram_distributed_mesh_light.jpg',
  diagramDark: '/img/diagram_distributed_mesh_dark.jpg',
} as const;

export type EssayTopic = 'consensus' | 'latency' | 'storage' | 'architecture';

export interface CaseStudy {
  slug: string;
  route: string;
  company: string;
  period: string;
  title: string;
  summary: string;
  lead: string;
  role: string;
  scale: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  uptimeOrOutcomeLabel: string;
  uptimeOrOutcomeValue: string;
  hasDiagram?: boolean;
  diagramCaption?: string;
  tags: string[];
  featuredMetrics?: { value: string; label: string }[];
  problemParagraphs: string[];
  decisions: { title: string; description: string }[];
  relatedOssSlug?: string;
  relatedEssayRoute?: string;
}

export interface ExperienceRole {
  slug: string;
  route: string;
  period: string;
  company: string;
  locationAndOrg: string;
  shortTitle: string;
  fullTitle: string;
  shortSummary: string;
  lead: string;
  bullets: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  initiatives: {
    title: string;
    metric: string;
    description: string;
    caseStudyRoute?: string;
  }[];
  leadershipBullets: string[];
  nextRoleRoute?: string;
  nextRoleLabel?: string;
  previousRoleRoute?: string;
  previousRoleLabel?: string;
}

export interface EssaySummary {
  slug: string;
  permalink: string;
  topic: EssayTopic;
  topicLabel: string;
  year: string;
  monthYear: string;
  monthDay: string;
  fullDate: string;
  readTime: string;
  title: string;
  summary: string;
  featuredSummary?: string;
  tags: string[];
  featuredOnHome?: boolean;
  featuredOnWritingIndex?: boolean;
  relatedPermalinks: [string, string];
}

export interface Talk {
  id: string;
  year: string;
  venue: string;
  title: string;
  primaryActionLabel: 'Video' | 'Paper';
  primaryActionIcon: 'play_circle' | 'article';
  durationOrVenueDetail: string;
  abstract: string;
  keyTakeaways: string[];
  slideOutline: string[];
  deckRoute: string;
  slideCount: number;
}

export interface OpenSourceRepo {
  slug: string;
  name: string;
  languageAndLicense: string;
  stars: string;
  description: string;
  installCmd: string;
  repoUrl: string;
  architectureHighlights: string[];
  benchmarks: { label: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  eyebrow: string;
  title: string;
  icon: string;
  summary: string;
  skills: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'aether-lease-mesh',
    route: '/work',
    company: 'AETHER CLOUD',
    period: '2023–2025',
    title: 'Geo-Distributed Consensus & Lease Mesh',
    summary:
      'Led the architecture and rollout of a deterministic Raft-based metadata control plane spanning 14 global regions. Replaced regional lock managers with follower-read leases and adaptive quorum placement.',
    lead:
      'Replacing regional lock managers with a deterministic, multi-region Raft control plane serving 1.4M metadata operations per second at 19ms global p99 write latency.',
    role: 'Principal Architect',
    scale: '14 Global Regions',
    primaryMetricLabel: 'P99 WRITE',
    primaryMetricValue: '19ms (from 140ms)',
    uptimeOrOutcomeLabel: 'UPTIME',
    uptimeOrOutcomeValue: '99.999% SLA',
    hasDiagram: true,
    diagramCaption:
      'Figure 1: Multi-region quorum topology with local follower-read leases and cross-AZ witness nodes.',
    tags: ['Rust', 'Raft', 'io_uring', 'TLA+'],
    featuredMetrics: [
      { value: '19ms', label: 'Global p99 write' },
      { value: '1.4M/s', label: 'Sustained ops' },
      { value: '99.999%', label: 'Measured uptime' },
    ],
    problemParagraphs: [
      "Aether Cloud's legacy metadata control plane relied on a single primary region for strict serialization. As customer workloads expanded across Europe and Asia-Pacific, cross-continental round-trips pushed p99 metadata writes to 140ms and created a single blast radius during WAN brownouts.",
      'Any replacement had to preserve linearizable reads, survive simultaneous loss of an entire availability zone plus one WAN link, and migrate 40TB of live tenant placement state with zero downtime.',
    ],
    decisions: [
      {
        title: 'Commit-Index Read Barriers',
        description:
          'Instead of relying on bounded clock-skew assumptions, regional followers serve linearizable reads locally by exchanging lightweight commit-index heartbeats with the shard leader.',
      },
      {
        title: 'Adaptive Quorum Placement',
        description:
          'Control-plane shards dynamically migrate voter replicas toward the region generating the highest write density, keeping quorum RTTs under 15ms while retaining a cross-continent witness.',
      },
      {
        title: 'Deterministic Simulation Harness',
        description:
          'Built a virtualized network and disk fault-injector in Rust (later open-sourced as sim-net) that ran 100,000+ simulated cluster years per night, catching 17 subtle split-brain bugs before launch.',
      },
    ],
    relatedOssSlug: 'raft-kv-rs',
    relatedEssayRoute: '/writing/follower-reads-without-stale-leases',
  },
  {
    slug: 'idempotent-ledger-sharding',
    route: '/work/idempotent-ledger-sharding',
    company: 'STRIPE',
    period: '2020–2022',
    title: 'Idempotent Ledger Sharding',
    summary:
      'Designed zero-downtime shard splitting and strict serializable balance invariants for high-volume settlement pipelines, cutting tail contention by 68%.',
    lead:
      'Scaling double-entry payment settlement across dynamically split PostgreSQL shards with TLA+-verified serializability and zero-downtime cutovers.',
    role: 'Staff Software Engineer',
    scale: '128 Logical Shards',
    primaryMetricLabel: 'CONTENTION',
    primaryMetricValue: '-68% tail lock wait',
    uptimeOrOutcomeLabel: 'INTEGRITY',
    uptimeOrOutcomeValue: '0 data-loss events',
    hasDiagram: false,
    tags: ['Go', 'PostgreSQL', 'TLA+'],
    problemParagraphs: [
      'During peak global shopping events, hot merchant settlement accounts serialized against shared PostgreSQL partition locks, inflating p99 ledger append latencies and triggering upstream retry waves.',
      'We needed to split hot shards live without pausing settlement traffic while preserving strict double-entry conservation invariants across every multi-account transfer.',
    ],
    decisions: [
      {
        title: 'Dual-Write Epoch Cutovers',
        description:
          'Introduced fencing-token epochs into the shard routing layer so split targets catch up via logical replication before an atomic sub-50ms leadership handoff.',
      },
      {
        title: 'Sub-Account Bucket Fan-In',
        description:
          'Decomposed high-throughput clearing accounts into deterministic sub-buckets reconciled asynchronously against verifiable Merkle balance proofs.',
      },
      {
        title: 'Formal TLA+ State Machine Specs',
        description:
          'Modeled recovery state transitions and idempotency key expiration in TLA+ to verify no replay window could double-post a settlement entry.',
      },
    ],
    relatedOssSlug: 'pg-wal-inspector',
    relatedEssayRoute: '/writing/idempotency-keys-at-financial-scale',
  },
  {
    slug: 'time-series-compactor',
    route: '/work/time-series-compactor',
    company: 'DATADOG',
    period: '2016–2018',
    title: 'Time-Series Compactor',
    summary:
      'Rewrote the background compaction pipeline with vectorized Gorilla compression and io_uring prefetching, reducing SSD storage footprint by 42%.',
    lead:
      'Eliminating compaction stalls and cutting NVMe footprint by 42% across high-cardinality observability clusters.',
    role: 'Senior Systems Engineer',
    scale: '10M+ active series/node',
    primaryMetricLabel: 'STORAGE SAVED',
    primaryMetricValue: '-42% SSD footprint',
    uptimeOrOutcomeLabel: 'CPU OVERHEAD',
    uptimeOrOutcomeValue: '-34% p99 stall',
    hasDiagram: false,
    tags: ['Rust', 'io_uring', 'LSM-Tree'],
    problemParagraphs: [
      'Unbounded metric cardinality spikes triggered cascading LSM-tree level-0 compactions that saturated NVMe queues and starved real-time query readers.',
      'Reclaiming disk bandwidth required aligning block layouts with SIMD decoding and bounding background write amplification.',
    ],
    decisions: [
      {
        title: 'Vectorized Gorilla Block Encoding',
        description:
          'Batched delta-of-delta timestamps and XOR float streams into 64KB SIMD-aligned blocks, boosting compression throughput 3.1x per core.',
      },
      {
        title: 'Rate-Limited Leveled Compaction',
        description:
          'Enforced dynamic token-bucket I/O pacing and asynchronous prefetching so foreground query reads maintained predictable sub-15ms tail latency.',
      },
      {
        title: 'Adaptive Cardinality Backpressure',
        description:
          'Added per-tenant memtable quotas at ingestion gateways to isolate noisy tag explosions before they reached storage compaction queues.',
      },
    ],
    relatedOssSlug: 'sim-net',
    relatedEssayRoute: '/writing/taming-write-amplification-in-leveled-compaction',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    slug: 'aether-cloud',
    route: '/experience/aether-cloud',
    period: '2022 — PRESENT',
    company: 'Aether Cloud',
    locationAndOrg: 'San Francisco, CA · 90-eng org',
    shortTitle: 'Principal Engineer, Core Storage',
    fullTitle: 'Principal Engineer, Core Storage & Control Plane',
    shortSummary:
      'Technical lead for a 90-engineer infrastructure org. Set multi-year storage architecture, authored RFCs for geo-replicated metadata, and mentored 12 staff engineers.',
    lead:
      'Technical lead for a 90-engineer infrastructure organization owning multi-region metadata consensus, block storage durability, and deterministic reliability across 14 global cloud regions.',
    bullets: [
      'Architected the Geo-Distributed Consensus & Lease Mesh, cutting global p99 write latency from 140ms to 19ms at 1.4M ops/sec.',
      'Established a deterministic simulation testing framework that uncovered 17 split-brain edge cases prior to production rollout.',
      'Authored 18 foundational RFCs and mentored 12 Staff and Senior Staff engineers across storage and networking teams.',
    ],
    tags: ['Rust', 'Raft', 'io_uring', 'TLA+', 'Linux Kernel'],
    metrics: [
      { label: 'ORG SCOPE', value: '90 Engineers' },
      { label: 'FOOTPRINT', value: '14 Regions' },
      { label: 'ARCHITECTURE', value: '18 RFCs' },
      { label: 'MENTORSHIP', value: '12 Staff+' },
    ],
    initiatives: [
      {
        title: 'Geo-Distributed Lease Mesh',
        metric: '140ms -> 19ms p99',
        description:
          'Replaced a single-region lock manager with a sharded Raft control plane using commit-index read barriers and adaptive voter placement across 14 regions at 1.4M ops/sec.',
        caseStudyRoute: '/work',
      },
      {
        title: 'Deterministic Simulation Testing',
        metric: '17 bugs caught pre-GA',
        description:
          'Built a seed-reproducible Rust fault-injection harness virtualizing clocks, packet drops, and disk fsync stalls—running 100,000+ simulated cluster-years per night in CI.',
      },
      {
        title: 'Zero-Copy io_uring WAL Engine',
        metric: '-38% CPU overhead',
        description:
          'Migrated the storage write-ahead log from buffered POSIX I/O to registered io_uring ring buffers, eliminating page-cache lock contention under heavy compaction.',
      },
    ],
    leadershipBullets: [
      'Chaired the weekly Core Infrastructure Architecture Review, establishing explicit failure-mode matrices and rollback invariants across 18 foundational RFCs.',
      'Mentored 12 Staff and Senior Staff engineers through multi-quarter technical designs, incident command rotations, and promotion packets.',
      'Partnered with Product and Capacity Planning to cut multi-region replication egress cost by 31% while raising durability guarantees to 99.999% SLA.',
    ],
    previousRoleRoute: '/experience/stripe',
    previousRoleLabel: 'Staff Software Engineer, Ledger Infrastructure · Stripe (2018 — 2022)',
  },
  {
    slug: 'stripe',
    route: '/experience/stripe',
    period: '2018 — 2022',
    company: 'Stripe',
    locationAndOrg: 'San Francisco, CA · Ledger Infra',
    shortTitle: 'Staff Software Engineer, Ledger',
    fullTitle: 'Staff Software Engineer, Ledger Infrastructure',
    shortSummary:
      'Architected the distributed idempotency and double-entry ledger engine processing peak holiday traffic with zero data-loss incidents.',
    lead:
      'Led architecture for the core double-entry financial ledger and distributed idempotency layer handling global payment settlement.',
    bullets: [
      'Designed zero-downtime shard splitting for PostgreSQL-backed ledger partitions, reducing hot-account lock contention by 68%.',
      'Shipped strict serializable balance invariant checks across peak Black Friday/Cyber Monday traffic with zero data-loss events.',
    ],
    tags: ['Go', 'PostgreSQL', 'Kafka'],
    metrics: [
      { label: 'CONTENTION', value: '-68% Tail Wait' },
      { label: 'AVAILABILITY', value: '99.999% Peak' },
      { label: 'SHARDS', value: '128 Partitions' },
      { label: 'INCIDENTS', value: '0 Data Loss' },
    ],
    initiatives: [
      {
        title: 'Idempotent Ledger Sharding',
        metric: '-68% tail lock wait',
        description:
          'Engineered live epoch-fenced shard splits and Merkle reconciliation workers across PostgreSQL settlement clusters.',
        caseStudyRoute: '/work/idempotent-ledger-sharding',
      },
      {
        title: 'Atomic Idempotency Recovery Engine',
        metric: 'Zero duplicate postings',
        description:
          'Modeled recovery point state machines in TLA+ to enforce single-execution side-effect boundaries across multi-step settlement RPCs.',
      },
    ],
    leadershipBullets: [
      'Served as Incident Commander for Tier-0 global payments reliability drills and Black Friday readiness reviews.',
      'Established formal TLA+ modeling standards for critical state-machine migrations across the Ledger organization.',
    ],
    nextRoleRoute: '/experience/aether-cloud',
    nextRoleLabel: 'Principal Engineer, Core Storage & Control Plane · Aether Cloud (2022 — PRESENT)',
    previousRoleRoute: '/experience/datadog',
    previousRoleLabel: 'Senior Systems Engineer, Metrics Storage · Datadog (2015 — 2018)',
  },
  {
    slug: 'datadog',
    route: '/experience/datadog',
    period: '2015 — 2018',
    company: 'Datadog',
    locationAndOrg: 'New York, NY · Metrics Storage',
    shortTitle: 'Senior Systems Engineer, Storage',
    fullTitle: 'Senior Systems Engineer, Metrics Storage',
    shortSummary:
      'Built high-throughput ingestion buffers and columnar compaction workers handling 10M+ active time-series per cluster.',
    lead:
      'Core contributor to the distributed time-series ingestion and background compaction engine serving 10M+ active series per cluster.',
    bullets: [
      'Rewrote the LSM-tree compactor with vectorized Gorilla compression, shrinking NVMe storage footprint by 42%.',
      'Built adaptive backpressure queues that eliminated OOM cascading failures during customer metric cardinality spikes.',
    ],
    tags: ['Rust', 'Go', 'LSM-Tree'],
    metrics: [
      { label: 'FOOTPRINT', value: '-42% NVMe Used' },
      { label: 'SERIES SCALE', value: '10M+ / Cluster' },
      { label: 'THROUGHPUT', value: '3.1x Encode' },
      { label: 'OOM EVENTS', value: '0 Cascading' },
    ],
    initiatives: [
      {
        title: 'Time-Series Compactor Rewrite',
        metric: '-42% SSD footprint',
        description:
          'Replaced legacy block encoders with SIMD-aligned Gorilla compression and I/O-paced leveled compaction.',
        caseStudyRoute: '/work/time-series-compactor',
      },
      {
        title: 'Cardinality-Aware Backpressure',
        metric: 'Sub-15ms query p99',
        description:
          'Isolated high-churn metric ingestion spikes using per-tenant token buckets and bounded memtable spillways.',
      },
    ],
    leadershipBullets: [
      'Led storage engine capacity modeling and SSD wear-leveling optimization across multi-thousand-node observability fleets.',
    ],
    nextRoleRoute: '/experience/stripe',
    nextRoleLabel: 'Staff Software Engineer, Ledger Infrastructure · Stripe (2018 — 2022)',
    previousRoleRoute: '/experience/cloudflare',
    previousRoleLabel: 'Systems Engineer, Edge Routing · Cloudflare (2012 — 2015)',
  },
  {
    slug: 'cloudflare',
    route: '/experience/cloudflare',
    period: '2012 — 2015',
    company: 'Cloudflare',
    locationAndOrg: 'San Francisco, CA · Edge Routing',
    shortTitle: 'Systems Engineer, Edge Routing',
    fullTitle: 'Systems Engineer, Edge Routing',
    shortSummary:
      'Developed low-level TCP/TLS connection multiplexers and Anycast health-checking daemons deployed across 65 edge PoPs.',
    lead:
      'Developed high-concurrency TCP/TLS connection multiplexers and Anycast health-checking daemons deployed across 65 edge PoPs.',
    bullets: [
      'Built epoll-based connection pooling and TLS session resumption caches reducing edge-to-origin handshake latency by 45%.',
      'Automated BGP Anycast health-check probing with sub-second origin failover across global points of presence.',
    ],
    tags: ['C', 'Linux Kernel', 'BGP Anycast'],
    metrics: [
      { label: 'EDGE POPS', value: '65 Global' },
      { label: 'HANDSHAKE', value: '-45% Latency' },
      { label: 'FAILOVER', value: '< 1s BGP Drain' },
      { label: 'STACK', value: 'C / Epoll' },
    ],
    initiatives: [
      {
        title: 'Edge TCP/TLS Multiplexer',
        metric: '-45% origin handshake',
        description:
          'Tuned Linux socket buffers, SO_REUSEPORT sharding, and persistent origin pools to sustain multi-million concurrent edge sockets.',
      },
    ],
    leadershipBullets: [
      'Authored kernel tuning playbooks for high-throughput edge packet processing and SYN-flood resilience.',
    ],
    nextRoleRoute: '/experience/datadog',
    nextRoleLabel: 'Senior Systems Engineer, Metrics Storage · Datadog (2015 — 2018)',
  },
];

export const ESSAYS: EssaySummary[] = [
  {
    slug: 'why-tail-latency-compounds-in-fan-out-rpcs',
    permalink: '/writing/why-tail-latency-compounds-in-fan-out-rpcs',
    topic: 'latency',
    topicLabel: 'Latency',
    year: '2025',
    monthYear: 'OCT 2025',
    monthDay: 'OCT 14',
    fullDate: 'OCT 14, 2025',
    readTime: '12 min read',
    title: 'Why Tail Latency Compounds in Fan-Out RPCs',
    summary:
      'Modeling hedged requests, adaptive timeouts, and queue-depth backpressure in production.',
    featuredSummary:
      'When a single user request fans out across 30 storage shards, even a 1% slow-node rate turns into a 26% p99 degradation. Here is how we model hedged requests, adaptive timeouts, and queue-depth backpressure in production.',
    tags: ['Fan-Out RPC', 'Hedged Requests', 'Backpressure'],
    featuredOnHome: true,
    featuredOnWritingIndex: true,
    relatedPermalinks: [
      '/writing/follower-reads-without-stale-leases',
      '/writing/zero-copy-wal-replay-with-io-uring',
    ],
  },
  {
    slug: 'follower-reads-without-stale-leases',
    permalink: '/writing/follower-reads-without-stale-leases',
    topic: 'consensus',
    topicLabel: 'Consensus',
    year: '2025',
    monthYear: 'JUN 2025',
    monthDay: 'JUN 22',
    fullDate: 'JUN 22, 2025',
    readTime: '15 min read',
    title: 'Follower Reads Without Stale Leases',
    summary:
      'Clock-bound assumptions vs. commit-index read barriers in multi-region Raft clusters.',
    tags: ['Raft', 'Linearizability', 'Multi-Region'],
    featuredOnHome: true,
    relatedPermalinks: [
      '/writing/why-tail-latency-compounds-in-fan-out-rpcs',
      '/writing/deterministic-simulation-testing-in-practice',
    ],
  },
  {
    slug: 'zero-copy-wal-replay-with-io-uring',
    permalink: '/writing/zero-copy-wal-replay-with-io-uring',
    topic: 'storage',
    topicLabel: 'Storage',
    year: '2025',
    monthYear: 'FEB 2025',
    monthDay: 'FEB 09',
    fullDate: 'FEB 09, 2025',
    readTime: '10 min read',
    title: 'Zero-Copy WAL Replay with io_uring',
    summary:
      'Benchmarks and failure modes from migrating our write-ahead log off buffered POSIX I/O.',
    tags: ['io_uring', 'WAL', 'Storage Engines'],
    featuredOnHome: true,
    relatedPermalinks: [
      '/writing/taming-write-amplification-in-leveled-compaction',
      '/writing/why-tail-latency-compounds-in-fan-out-rpcs',
    ],
  },
  {
    slug: 'deterministic-simulation-testing-in-practice',
    permalink: '/writing/deterministic-simulation-testing-in-practice',
    topic: 'consensus',
    topicLabel: 'Consensus',
    year: '2024',
    monthYear: 'NOV 2024',
    monthDay: 'NOV 18',
    fullDate: 'NOV 18, 2024',
    readTime: '18 min read',
    title: 'Deterministic Simulation Testing in Practice',
    summary:
      'How virtualizing time, disk, and network packets uncovered 17 subtle split-brain bugs.',
    tags: ['Simulation', 'Rust', 'Fault Injection'],
    featuredOnHome: true,
    relatedPermalinks: [
      '/writing/follower-reads-without-stale-leases',
      '/writing/writing-architectural-rfcs-that-actually-ship',
    ],
  },
  {
    slug: 'writing-architectural-rfcs-that-actually-ship',
    permalink: '/writing/writing-architectural-rfcs-that-actually-ship',
    topic: 'architecture',
    topicLabel: 'Architecture',
    year: '2024',
    monthYear: 'AUG 2024',
    monthDay: 'AUG 03',
    fullDate: 'AUG 03, 2024',
    readTime: '9 min read',
    title: 'Writing Architectural RFCs That Actually Ship',
    summary:
      'Structuring failure-mode matrices, migration rollbacks, and explicit non-goals for 90-person orgs.',
    tags: ['RFCs', 'Leadership', 'Migrations'],
    relatedPermalinks: [
      '/writing/idempotency-keys-at-financial-scale',
      '/writing/why-tail-latency-compounds-in-fan-out-rpcs',
    ],
  },
  {
    slug: 'taming-write-amplification-in-leveled-compaction',
    permalink: '/writing/taming-write-amplification-in-leveled-compaction',
    topic: 'storage',
    topicLabel: 'Storage',
    year: '2024',
    monthYear: 'MAR 2024',
    monthDay: 'MAR 27',
    fullDate: 'MAR 27, 2024',
    readTime: '14 min read',
    title: 'Taming Write Amplification in Leveled Compaction',
    summary:
      'Dynamic level-size ratios and rate-limited background I/O for predictable NVMe wear.',
    tags: ['LSM-Tree', 'Compaction', 'NVMe'],
    relatedPermalinks: [
      '/writing/zero-copy-wal-replay-with-io-uring',
      '/writing/why-tail-latency-compounds-in-fan-out-rpcs',
    ],
  },
  {
    slug: 'idempotency-keys-at-financial-scale',
    permalink: '/writing/idempotency-keys-at-financial-scale',
    topic: 'architecture',
    topicLabel: 'Architecture',
    year: '2024',
    monthYear: 'JAN 2024',
    monthDay: 'JAN 11',
    fullDate: 'JAN 11, 2024',
    readTime: '11 min read',
    title: 'Idempotency Keys at Financial Scale',
    summary:
      'State-machine recovery points and atomic side-effect boundaries in payment pipelines.',
    tags: ['Idempotency', 'Payments', 'PostgreSQL'],
    relatedPermalinks: [
      '/writing/writing-architectural-rfcs-that-actually-ship',
      '/writing/follower-reads-without-stale-leases',
    ],
  },
];

export const TALKS: Talk[] = [
  {
    id: 'qcon-london-2025',
    year: '2025',
    venue: 'QCon London · Keynote',
    title: 'Deterministic Simulation Testing for Storage Engines',
    primaryActionLabel: 'Video',
    primaryActionIcon: 'play_circle',
    durationOrVenueDetail: '44 min keynote · London, UK',
    abstract:
      'How we replaced flaky multi-node integration suites with a single-threaded deterministic simulator in Rust—compressing 100,000 cluster-years of network partitions, fsync stalls, and clock skew into repeatable nightly CI runs.',
    keyTakeaways: [
      'Abstracting clocks, async timers, and disk flushes behind deterministic traits.',
      'Writing invariant checkers that run after every fault-injection step.',
      'Reproducing a 14-node split-brain failure locally from a single 64-bit seed.',
    ],
    slideOutline: [
      '01. Why distributed Jepsen tests miss rare interleavings',
      '02. Architecture of sim-net and virtualized io_uring queues',
      '03. Case study: 3 subtle Raft bugs caught before GA',
      '04. Integrating simulation sweeps into developer PR workflows',
    ],
    deckRoute: '/talks/qcon-london-2025',
    slideCount: 9,
  },
  {
    id: 'usenix-atc-2024',
    year: '2024',
    venue: 'USENIX ATC · Invited Talk',
    title: 'Lessons from Operating 14-Region Raft in Production',
    primaryActionLabel: 'Paper',
    primaryActionIcon: 'article',
    durationOrVenueDetail: '35 min invited talk & paper · Santa Clara, CA',
    abstract:
      'A production retrospective on migrating Aether Cloud from a single-primary metadata lock manager to a geo-distributed Raft control plane with adaptive voter placement and commit-index read barriers.',
    keyTakeaways: [
      'Replacing clock-skew leases with batched ReadIndex heartbeats.',
      'Zero-downtime live shard migration for 40TB of live tenant metadata.',
      'Bounding cross-continent WAN egress costs while holding 99.999% SLA.',
    ],
    slideOutline: [
      '01. Latency constraints of cross-continental quorums',
      '02. Adaptive quorum placement heuristics',
      '03. Production telemetry from 1.4M ops/sec workloads',
    ],
    deckRoute: '/talks/usenix-atc-2024',
    slideCount: 7,
  },
  {
    id: 'strange-loop-2023',
    year: '2023',
    venue: 'Strange Loop · St. Louis',
    title: 'Systems We Built, Systems We Retired',
    primaryActionLabel: 'Video',
    primaryActionIcon: 'play_circle',
    durationOrVenueDetail: '40 min talk · St. Louis, MO',
    abstract:
      'An honest post-mortem of three ambitious distributed systems architectures over a decade—covering when formal TLA+ modeling saved us, when over-sharding hurt us, and how to retire legacy infrastructure gracefully.',
    keyTakeaways: [
      'Recognizing when coordination overhead outweighs horizontal scale.',
      'Designing dual-write cutover harnesses with verifiable invariants.',
      'Building org-wide confidence to decommission legacy control planes.',
    ],
    slideOutline: [
      '01. The siren song of premature consensus',
      '02. Live ledger shard splitting without downtime',
      '03. Checklists for retiring 10-year-old storage engines',
    ],
    deckRoute: '/talks/strange-loop-2023',
    slideCount: 7,
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    slug: 'raft-kv-rs',
    name: 'raft-kv-rs',
    languageAndLicense: 'Rust · Apache-2.0',
    stars: '4.2k ★',
    description:
      'Zero-copy Raft log replication library with pluggable io_uring storage backends and linearizable read leases.',
    installCmd: 'cargo add raft-kv-rs',
    repoUrl: 'https://github.com',
    architectureHighlights: [
      'Zero-copy log append pipeline backed by registered io_uring buffers.',
      'Batched ReadIndex linearizable follower reads without wall-clock assumptions.',
      'Pluggable deterministic simulation transport for CI fault injection.',
    ],
    benchmarks: [
      { label: 'SINGLE-NODE APPEND', value: '480k ops/s' },
      { label: 'FOLLOWER READ P99', value: '1.8 ms' },
      { label: 'MEMORY OVERHEAD', value: '< 12 MB' },
    ],
  },
  {
    slug: 'sim-net',
    name: 'sim-net',
    languageAndLicense: 'Rust · MIT',
    stars: '1.8k ★',
    description:
      'Deterministic network and clock fault-injection harness for Tokio async services with seed-reproducible traces.',
    installCmd: 'cargo add sim-net --dev',
    repoUrl: 'https://github.com',
    architectureHighlights: [
      'Intercepts TCP/UDP, DNS resolution, and Tokio sleep timers via a seeded scheduler.',
      'Injects asymmetric partitions, packet reordering, and clock drift profiles.',
      'Exports minimal failing seeds and structured timeline traces for instant replay.',
    ],
    benchmarks: [
      { label: 'SIM SPEEDUP', value: '1,200x real-time' },
      { label: 'REPRODUCIBILITY', value: '100% per seed' },
      { label: 'RUST MSRV', value: '1.78+' },
    ],
  },
  {
    slug: 'pg-wal-inspector',
    name: 'pg-wal-inspector',
    languageAndLicense: 'Go · Apache-2.0',
    stars: '940 ★',
    description:
      'CLI utility for decoding PostgreSQL write-ahead log segments, identifying lock hotspots, and auditing replication lag.',
    installCmd: 'go install github.com/echen-dev/pg-wal-inspector@latest',
    repoUrl: 'https://github.com',
    architectureHighlights: [
      'Streams and decodes PG 14–17 WAL segments offline or from live replication slots.',
      'Ranks relation OIDs by full-page-image churn and heavy tuple lock contention.',
      'Exports JSON/CSV flame summaries for shard-splitting capacity planning.',
    ],
    benchmarks: [
      { label: 'DECODE RATE', value: '1.6 GB/s' },
      { label: 'PG SUPPORT', value: 'v14 – v17' },
      { label: 'BINARY SIZE', value: '6.4 MB' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'distributed-systems',
    eyebrow: '01 · CORE PROTOCOLS',
    title: 'Distributed Systems',
    icon: 'hub',
    summary: 'Consensus protocols, formal state-machine verification, and linearizable control planes.',
    skills: [
      'Raft / Multi-Paxos',
      'TLA+ Modeling',
      'Deterministic Simulation',
      'Linearizable Leases',
      'Idempotency Engines',
      'Hedged RPCs',
    ],
  },
  {
    id: 'cloud-infrastructure',
    eyebrow: '02 · RUNTIME & STORAGE',
    title: 'Cloud Infrastructure',
    icon: 'dns',
    summary: 'High-throughput kernel I/O, storage internals, and resilient multi-region topologies.',
    skills: [
      'io_uring & Epoll',
      'LSM-Tree Storage',
      'PostgreSQL Internals',
      'Multi-Region Mesh',
      'BGP Anycast',
      'Kafka & WAL Streaming',
    ],
  },
  {
    id: 'languages',
    eyebrow: '03 · SYSTEMS STACK',
    title: 'Languages',
    icon: 'terminal',
    summary: 'Low-level memory-safe runtimes, kernel tooling, and production profiling.',
    skills: [
      'Rust',
      'Go',
      'C / Linux Kernel',
      'SQL / PLpgSQL',
      'TypeScript',
      'eBPF & perf',
    ],
  },
];
