// All page content in one place: edit here to update the site.

export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

export type Accent = "blue" | "sky" | "plum" | "navy";

export interface Card {
  icon?: string;
  title: string;
  text: string;
  accent: Accent;
}

export interface FigureItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
}

export interface Kpi {
  name: string;
  /** Measured value, or what is still to measure. */
  value: string;
  method: string;
  measured: boolean;
}

export interface TimelineEvent {
  title: string;
  text: string;
}

export interface Phase {
  name: string;
  dates: string;
  /** Month index, 0 = June 2026 ... 15 = September 2027 (inclusive range). */
  start: number;
  end: number;
  events: TimelineEvent[];
}

export interface Person {
  initials: string;
  photo: string;
  name: string;
  role: string;
  affiliation: string;
  orcid: string;
}

export interface Partner {
  name: string;
  logo: string;
  url: string;
}

export const project = {
  short: "Smart Intelligent System",
  title: "Zero-Knowledge Smart Contracts for Service-Level Agreements in Microservice Healthcare Edge-Cloud AIoT Deployment Applications",
  tagline: "Verifiable, privacy-preserving SLA management for healthcare IoT, from the bedside edge to the cloud.",
  programme: "Shaker Genopole Program 2026",
  tags: ["Edition #19", "HealthTech", "Target: ADVANCE 2027"],
  authors: [
    { name: "Huyen-Trang Le", aff: [1] },
    { name: "Huu-Hung Vuong", aff: [2] },
    { name: "Adnan Imeri", aff: [3] },
    { name: "Nazim Agoulmine", aff: [4] },
  ],
  // Same order and wording as the paper (article/advance/main.tex).
  affiliations: [
    "LyRIDS Research Centre, ECE Paris, France",
    "School of ICT, Hanoi University of Science and Technology (HUST), Vietnam",
    "Luxembourg Institute of Science and Technology (LIST), Luxembourg",
    "IBISC Laboratory (COSMO), Université d'Évry Paris-Saclay, France",
  ],
  // Replace public/img/hero.jpg to change the hero photo.
  heroPhoto: asset("img/hero.jpg"),
  heroPhotoAlt: "Genopole campus in Évry-Courcouronnes",
  shakerUrl: "https://genopole.agorize.com/en/challenges/shaker-19",
  repoUrl: "https://github.com/Shaker-Genopole/deployment",
  codeUrl: "https://github.com/Shaker-Genopole",
};

export const contributions: Card[] = [
  { title: "Trust", text: "Zero-knowledge smart contracts make SLA compliance verifiable without exposing patient data.", accent: "blue" },
  { title: "Performance", text: "Multi-tier orchestration places AI services where QoS targets are met.", accent: "sky" },
  { title: "Deployment", text: "A real ESP32 IoT testbed with multi-agent, policy-based decisions over MCP.", accent: "plum" },
];

export const stats: { value: string; label: string }[] = [
  { value: "2", label: "SLA scenarios" },
  { value: "4", label: "architecture layers" },
  { value: "0.74 s", label: "proof per SLA period" },
  { value: "13 mo.", label: "Shaker programme" },
];

export const problems: Card[] = [
  { icon: "🧩", title: "Heterogeneity", text: "A cloud, fog and edge continuum with constantly changing operating conditions.", accent: "blue" },
  { icon: "⏱️", title: "Latency", text: "Cloud round-trips are too slow for ECG alarms, fall detection, and other critical events.", accent: "sky" },
  { icon: "⚖️", title: "Trust gap", text: "SLAs rely on a centralized, possibly biased entity, with little monitoring or violation detection.", accent: "plum" },
  { icon: "🧠", title: "AI workloads", text: "AI applications are compute- and network-intensive, with strict QoS requirements.", accent: "navy" },
];

export const hiddenData = ["Patient identifiers", "Device UUIDs", "Network addresses", "Deployment locations", "Sensor configurations"];

// Pixel sizes of the PNG renders; rows use them to give every figure the same height.
const sizes: Record<string, [number, number]> = {
  "agent-execute": [2942, 1250],
  "agent-monitor": [2122, 1210],
  "agent-orchestrate": [2182, 1256],
  "agent-validate": [3102, 1550],
  "architecture": [1600, 1801],
  "compare-onchain-cost": [1189, 454],
  "compare-sla-systems": [2025, 454],
  "compare-proof-size": [728, 454],
  "deployment": [1800, 1679],
  "device-summary": [2057, 475],
  "eval-accuracy": [948, 515],
  "eval-load": [973, 500],
  "eval-proving": [1031, 512],
  "sui-testnet": [2032, 746],
  "eval-scaling": [1062, 511],
  "layers": [2400, 1584],
  "mcp": [1800, 1046],
  "microservice": [1800, 336],
  "multitier": [1929, 1649],
  "overview": [2400, 1717],
  "pipeline": [3925, 2105],
  "topology": [1800, 1270],
  "zk-sequence": [4188, 3672],
};

const fig = (name: string, alt: string, title: string, caption: string): FigureItem => ({
  src: asset(`figures/${name}.png?v=${import.meta.env.VITE_BUILD_ID}`),
  width: sizes[name][0],
  height: sizes[name][1],
  alt,
  title,
  caption,
});

export const figures = {
  overview: fig("overview", "System overview in four layers", "System overview.", "Edge (IoT data collection), agent (SLA feedback loop), cloud (proof generation) and decentralized network (SLA management) layers."),
  layers: fig("layers", "Layered architecture over the hospital wards", "Layers.", "User, decentralized network (blockchain ledger, smart contracts, decentralized storage), AI agents for SLA management (Sense, Control, Verify, Actuate) and edge-to-cloud layers above the ward plan, where sensors send data through the ward gateways."),
  zkSequence: fig("zk-sequence", "ZK-SLA sequence diagram in three phases", "ZK-SLA step by step.", "Setup and private negotiation, telemetry and evidence each period, then proof, on-chain check and settlement. Solid arrows are requests, dashed arrows are responses and events."),
  architecture: fig("architecture", "System architecture in seven steps", "System.", "Sensors, edge gateway and edge AI in the hospital; ingest, scheduler, queue and prover pool in the cloud; settlement and escrow on chain."),
  deployment: fig("deployment", "AWS deployment", "Deployment on AWS.", "GitHub Actions and Kustomize deliver the services to Amazon EKS, with MongoDB Atlas, Amazon MQ, the Sui testnet and the hospital edge gateways."),
  suiTestnet: fig("sui-testnet", "Sui testnet settlement", "Settlement on Sui testnet.", "Mean cost per call, split into computation and storage, and the time from period end to the settled proof."),
  evalProving: fig("eval-proving", "Proof timings per stage", "Proof cost.", "Witness, proving and verifying time for SLA verification (268 proofs) and negotiation (72): box plots show quartiles and whiskers at 1.5 IQR, each circle a slower or faster proof beyond them, and the median sits under each name."),
  evalAccuracy: fig("eval-accuracy", "Decision agreement", "Decision agreement.", "Share of periods where the proven verdict matches the full-data verdict, across latency bounds."),
  evalLoad: fig("eval-load", "Broker and ingest load", "Load.", "Queue throughput by consumer count, and ingest p95 latency by concurrent clients."),
  compareProofSize: fig("compare-proof-size", "Proof size compared with other proof systems", "Proof size.", "The 192 B proof of ZK-SLA against other proof constructions and the ≈2 KB range proofs of Yang25; PLONK and Marlin sizes are derived from their element counts. Curve BLS12-381 unless noted."),
  compareCost: fig("compare-onchain-cost", "Gas and USD per on-chain SLA operation", "Cost per on-chain SLA operation.", "Gas per on-chain SLA call (bars) and its US dollar cost (line): ZK-SLA verifying a period proof on Sui (measured on testnet); PoM, BC-DApp, a Groth16 verifier, Luong22 and Zhou21 on Ethereum at 1 gwei. Prices of 7 Dec 2026: ETH $1,456, SUI $0.58."),
  deviceCircuits: fig("device-summary", "Benchmark of the four device circuits", "Device circuits.", "Location zone, IP allowlist, camera 720 Mbps and agent credential on one 16-thread host: (a) wall-clock time of a batch, sequential vs 16 single-threaded workers; (b) summed proving time; (c, d) witness and proof time over 100 proofs each. Every one of the 3,840 proofs verified."),
  compareSla: fig("compare-sla-systems", "Compared with SLA-on-blockchain systems", "SLA systems.", "Four criteria in one chart, each scored against the best system (1 = best, log axis), with raw values on the bars; n/r marks a metric a paper does not report. Times: PoM from violation report to compensation, Alzubaidi23 per 10k records, Khan22 to miner pickup, ZK-SLA off-chain proof."),
  evalScaling: fig("eval-scaling", "Prover pool scaling", "Prover pool.", "Periods proven per minute (bars) against the ideal linear line, with p50/p95 end-to-end latency and mean proof time (lines, right axis), for 1 to 16 workers on one 16-thread host."),
  topology: fig("topology", "Hospital network topology", "Deployment.", "QoS management and monitoring over the hospital's low-level network topology."),
  pipeline: fig("pipeline", "Edge-to-cloud architecture", "Edge-to-cloud.", "User, blockchain, AI agents (LLM) and edge-to-cloud layers above the ward's ESP32 network: the evidence oracle links the agents to the Sui ledger, and Tier 2 edge gateways feed Tier 1 cloud nodes."),
  multitier: fig("multitier", "Multi-tier AI deployment", "Multi-tier.", "AI deployment with Docker."),
  microservice: fig("microservice", "Microservice architecture", "Microservices.", "Modular application layer."),
  mcp: fig("mcp", "AI agents for SLA management through MCP", "AI agents through MCP.", "The agents' MCP client calls the tools of the MCP server, which reach the ward devices, the SLA API (KPIs) and the device presence service (availability)."),
  agents: [
    fig("agent-monitor", "Sense: deployment monitoring agent", "(a)", "Sense: an LLM agent reads device status and SLA KPIs through a minimised view; identities, IP addresses and positions stay at the edge."),
    fig("agent-orchestrate", "Control: orchestration agent", "(b)", "Control: an LLM agent plans the smallest correction on device handles and proven properties."),
    fig("agent-validate", "Verify: plan validation agent", "(c)", "Verify: an LLM agent checks each step against the SLA, energy and credential scope before it acts."),
    fig("agent-execute", "Actuate: plan execution", "(d)", "Actuate: code, not a model, applies verified steps through the MCP server, which resolves handles to devices at the edge."),
  ],
};

export const components: Card[] = [
  { icon: "📡", title: "Virtual ESP32 edge", text: "Simulated ward sensors and gateways stream vital signs; an MCP server lets agents query and steer them.", accent: "sky" },
  { icon: "☁️", title: "AWS IoT Core bridge", text: "Device provisioning, SLA shadows and presence for every sensor and gateway.", accent: "blue" },
  { icon: "🔏", title: "Evidence oracle", text: "The gateway attests each period's commitment on chain before any proof can settle it.", accent: "plum" },
  { icon: "⚙️", title: "Amazon EKS and MQ", text: "Autoscaled gateway, ingest and prover pool, with Amazon MQ queues and MongoDB Atlas.", accent: "navy" },
];

// Article Sec. "Architecture and Implementation" (article/advance/main.tex), one card per paragraph.
export const layers: Card[] = [
  {
    title: "Edge layer",
    text: "Gateways pre-process vital signs, run an int8-quantised ECG beat classifier, apply vital-sign rules, adapt sampling to battery level, and store and forward batches when the uplink drops. Each batch carries only pseudonyms.",
    accent: "sky",
  },
  {
    title: "Cloud microservices",
    text: "API gateway, telemetry ingest (latency measured, raw identifiers rejected), scheduler, horizontally scaled prover workers, chain indexer, and the evidence oracle that attests each period's commitment on chain.",
    accent: "navy",
  },
  {
    title: "Device management on AWS IoT Core",
    text: "Each sensor is an AWS IoT thing with its own X.509 certificate. SLA terms live in a Device Shadow; presence events give the availability input and are archived for audit.",
    accent: "blue",
  },
  {
    title: "AI agents for SLA management",
    text: "Staff state intents; Sense, Control and Verify agents and the Actuate stage run a feedback control loop through the tools of one MCP server, and each round leaves a trace of measurement, plan, verdict and actuation.",
    accent: "plum",
  },
];

/** The seven steps of one SLA period, as numbered in the article. */
export const periodSteps: string[] = [
  "Sensors stream vital signs to the gateway.",
  "The gateway's edge model classifies ECG beats and flags anomalies.",
  "Pseudonymised, signed batches reach ingest, which measures sensor-to-cloud latency.",
  "The scheduler queues each finished period.",
  "A prover worker checks the period and proves Relation 1.",
  "The proof is verified natively on Sui.",
  "The smart contract advances a hidden outcome counter, paying nothing per period; at the end a totals proof settles the escrow, and a period without a proof gives the hospital the penalty.",
];

export const agentSteps: { title: string; text: string }[] = [
  { title: "Sense", text: "A nurse asks which corridor devices can stream video. The sensing agent sees each device as a handle with proven properties: in the corridor zone, on the allowlist, 720 Mbps sustained, battery band and SLA KPIs." },
  { title: "Control", text: "The control agent compares that measurement with the intent and the SLA terms, and builds a corrective plan on device handles: services and the activation algorithm." },
  { title: "Verify", text: "The verification agent checks each step against the SLA before it acts, e.g. lower sampling to 30 Hz within the SLA slack, and reject a stream from h4 that the nurse's credential does not cover." },
  { title: "Actuate", text: "“Request camera stream from h7” becomes an MCP call with a scoped, single-use credential; the edge resolves h7 to the device in the virtual simulated ward, and Sense measures again." },
];

/** The implemented crew (services/edge/zk_sla_edge/agents.py): one element of the feedback control loop per role, least privilege per role. */
export const agentCrew: { role: string; kind: string; tools: string; output: string }[] = [
  { role: "Sense", kind: "AI agent", tools: "list_devices, device_capability, read_sensor, sla_status, device_availability", output: "The measurement: devices, battery, faults and SLA compliance" },
  { role: "Control", kind: "AI agent", tools: "list_devices, device_capability, sleep_impact, submit_plan", output: "The smallest corrective plan of typed device steps, or none when no error remains" },
  { role: "Verify", kind: "AI agent", tools: "sla_status, device_availability, device_capability, sleep_impact, submit_verdict", output: "Approved steps, and a reason for each rejected one" },
  { role: "Actuate", kind: "Virtual simulated environment", tools: "set_sleep, verified steps only", output: "The actuated requests, recorded for the SLA evidence and fed back to Sense" },
];

// The article's KPI table first, in its order (article/advance/main.tex, tab:kpi), then the other measurements it reports.
export const kpis: Kpi[] = [
  { name: "Proof generation time", value: "741 ms mean, p95 0.81 s", method: "Prover wall clock per period, 268 period proofs, compliant or not", measured: true },
  { name: "On-chain verification", value: "0.0030 SUI per proof", method: "Gas of submit_attested_proof on the Sui testnet, 0.001 SUI of it computation", measured: true },
  { name: "Proof size", value: "192 B", method: "Serialised proof, constant per period", measured: true },
  { name: "End-to-end latency", value: "3.0 s p50, p95 4.8 s", method: "Period end to settled proof on Sui testnet, proving included; 268 periods", measured: true },
  { name: "SLA decision accuracy", value: "88.8 % (238/268)", method: "Proven verdict vs. full-data ground truth on public IoT traces", measured: true },
  { name: "Tamper detection", value: "1,340/1,340 rejected", method: "Forged counter state, altered metrics commitment, replay to another period, other terms, other deployment", measured: true },
  { name: "Prover throughput", value: "92–111 periods/min", method: "1 to 16 workers on one 16-thread host", measured: true },
  { name: "Edge energy", value: "6.0–12.6 mJ per batch (estimate)", method: "ESP32 gateway, one period of 45 readings: CPU for pseudonyms, digest and Ed25519 signature plus 802.11n airtime, from ESP32 datasheet currents and host timings scaled to the ESP32", measured: true },
  { name: "Verification time", value: "19 ms", method: "Off-chain verifier time per proof", measured: true },
  { name: "On-chain tamper rejection", value: "320/320 rejected", method: "Forged counter, unattested telemetry, non-gateway attestation and replay, sent to the Sui testnet contract", measured: true },
  { name: "Hidden outcomes", value: "80/80 totals opened", method: "Each node's hidden counter opened once at close; 140 compliant and 128 violated periods, none revealed per period", measured: true },
  { name: "Negotiation proof", value: "165 ms, 72/72 valid", method: "Sealed offers checked against the hospital's hidden request", measured: true },
  { name: "Broker throughput", value: "368k → ≈ 800k readings/s", method: "One RabbitMQ queue, one consumer → two or more (p50 0.19 s)", measured: true },
  { name: "Telemetry ingest", value: "≈ 1,000 req/s", method: "≈ 50k readings/s per replica, no errors up to 512 clients", measured: true },
];

/** Circuit size and cost per phase (article Table "Circuit size and cost"): SLA verification proves Relation 1, negotiation Relation 2. */
export const relations = [
  { name: "SLA verification", r1cs: "12,248", prove: "741", size: "192", gas: "0.0030", ok: "268/268" },
  { name: "Negotiation", r1cs: "1,469", prove: "165", size: "192", gas: "0.0015", ok: "72/72" },
  { name: "SLA totals", r1cs: "466", prove: "98", size: "192", gas: "0.0030", ok: "80/80" },
];

export const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
/** Index of the first 2027 month in `months`. */
export const yearSplit = 7;

/** Six consecutive phases: each starts the month after the previous one ends. */
export const phases: Phase[] = [
  {
    name: "Market & technology validation",
    dates: "Jun – Sep 2026",
    start: 0,
    end: 3,
    events: [
      { title: "P3S3 Summer School (Jun 1–5)", text: "Presented ZKP protocols for the IBISC prototype." },
      { title: "D4Gen Hackathon 2026 (Jun 5–7)", text: "Built the IoT & blockchain prototype." },
      { title: "JDSE 2026 (Sep 24–25)", text: "Paper: LLMThings multi-agent IoT orchestration." },
      { title: "ACM womENcourage 2026 (Sep 30 – Oct 2)", text: "Presented the IBISC research prototype." },
    ],
  },
  {
    name: "Product definition & business model",
    dates: "Oct – Dec 2026",
    start: 4,
    end: 6,
    events: [
      { title: "Shaker Genopole #19 (from Oct 2026)", text: "Business model, value proposition and incubation at Genopole." },
      { title: "CHSF hospital contacts (Nov 2026)", text: "Meeting the IT and cybersecurity (DNSC) team to learn the hospital's architecture." },
      { title: "HOPSIIA health-data platform", text: "Introduced by Genopole to find more hospital test sites." },
    ],
  },
  {
    name: "Secure protocol & implementation",
    dates: "Jan – Feb 2027",
    start: 7,
    end: 8,
    events: [
      { title: "Patent filing, Université Paris-Saclay", text: "Patent protection for SLA verification that never exposes patient data." },
      { title: "Security proofs of the scheme", text: "Soundness and zero-knowledge proofs, presented at IBISC." },
      { title: "Prototype smart contracts", text: "Builds the smart contracts the patent protects." },
      { title: "FC 2027 (Barbados, Feb 8–12)", text: "Complete secure protocol for the patent work." },
    ],
  },
  {
    name: "Testing & technical validation",
    dates: "Mar – Apr 2027",
    start: 9,
    end: 10,
    events: [
      { title: "DeMythif.AI Winter School (Mar 2027)", text: "Trustworthy-AI methods for the multi-agent decision layer." },
      { title: "ADVANCE 2027 (Phuket, Mar 19–22)", text: "Paper: zero-knowledge SLA verification with AI agents for SLA management, in the health-data security and privacy track." },
      { title: "CICT Challenge (Apr 2027)", text: "Built LLM Access: multi-agent, policy-based IoT access control over MCP." },
    ],
  },
  {
    name: "Market engagement & partnerships",
    dates: "May – Jun 2027",
    start: 11,
    end: 12,
    events: [
      { title: "Public blockchain for the AIoT platform", text: "SLA proofs settled on a public chain." },
      { title: "SATT Paris-Saclay application (2027)", text: "Maturation funding to turn the patented method into a product." },
      { title: "D4Gen Hackathon 2027", text: "Pitch the matured platform to hospital and industry partners." },
    ],
  },
  {
    name: "Platform hosting & dissemination",
    dates: "Jul – Sep 2027",
    start: 13,
    end: 15,
    events: [
      { title: "Platform hosting (Jul 2027)", text: "Hosted platform and SDK to show investors." },
      { title: "ESORICS / journal extension", text: "Extend the ADVANCE paper toward electronic health record (EHR) protection." },
      { title: "Publications and documentation", text: "Privacy work presented at P3S3, Paris-Saclay." },
      { title: "Investor pitch and business plan", text: "Public docs and articles to make the platform accessible." },
    ],
  },
];

export const milestones: { title: string; text: string }[] = [
  { title: "Paper", text: "ADVANCE 2027 workshop in the health-data security and privacy track, then a journal extension toward electronic health record (EHR) protection." },
  { title: "Prototype", text: "QoS-aware smart contracts with privacy-preserving compliance checks." },
  { title: "Transfer", text: "Startup or industrial collaboration within the Genopole ecosystem." },
];

export const people: Person[] = [
  { initials: "HL", photo: asset("team/huyen-trang-le.jpg"), name: "Huyen-Trang Le", role: "Lead researcher", affiliation: "LyRIDS, ECE Paris", orcid: "0009-0004-3738-0235" },
  { initials: "HV", photo: asset("team/huu-hung-vuong.jpg"), name: "Huu-Hung Vuong", role: "Core developer", affiliation: "SoICT, HUST", orcid: "0009-0001-1269-8499" },
  { initials: "AI", photo: asset("team/adnan-imeri.jpg"), name: "Dr. Adnan Imeri", role: "Supervisor", affiliation: "LIST Luxembourg", orcid: "0000-0001-6966-7610" },
  { initials: "NA", photo: asset("team/nazim-agoulmine.jpg"), name: "Prof. Nazim Agoulmine", role: "Supervisor", affiliation: "IBISC, Univ. Évry", orcid: "0000-0002-3461-4284" },
];

export const partners: Partner[] = [
  { name: "Genopole", logo: asset("logos/genopole.png"), url: "https://www.genopole.fr" },
  { name: "IBISC Laboratory", logo: asset("logos/ibisc.png"), url: "https://www.ibisc.univ-evry.fr" },
  { name: "Université d'Évry Paris-Saclay", logo: asset("logos/ueve-paris-saclay.png"), url: "https://www.univ-evry.fr" },
  { name: "Luxembourg Institute of Science and Technology", logo: asset("logos/list.png"), url: "https://www.list.lu" },
];

export interface HeroLogo {
  name: string;
  logo: string;
  /** Ring colour of the tile. */
  color: string;
  /** Website opened by the tile. */
  url: string;
}

export const heroLogos: HeroLogo[] = [
  { name: "Genopole", logo: asset("logos/genopole-hd.png"), color: "#1687c9", url: "https://www.genopole.fr" },
  { name: "IBISC Laboratory", logo: asset("logos/ibisc.png"), color: "#17324b", url: "https://www.ibisc.univ-evry.fr" },
  { name: "Université Évry Paris-Saclay", logo: asset("logos/univ-evry.png"), color: "#005793", url: "https://www.univ-evry.fr" },
  { name: "LIST Luxembourg", logo: asset("logos/list-mark.png"), color: "#c40050", url: "https://www.list.lu" },
];

export interface Achievement {
  date: string;
  title: string;
  text: string;
  image: { src: string; alt: string; width: number; height: number };
  /** Post or article the photo opens. */
  url: string;
  /** Shows a play badge when the post is a video. */
  video?: boolean;
}

const photo = (file: string, alt: string, width: number, height: number) => ({ src: asset(`achievements/${file}`), alt, width, height });

/** Achievements carousel: one photo per event, in chronological order. */
export const achievements: Achievement[] = [
  {
    date: "June 1–5, 2026 at Paris-Saclay",
    title: "P3S3 Summer School",
    text: "Privacy and security summer school at the Pascal Institute, where the zero-knowledge protocols behind the IBISC prototype were presented.",
    image: photo("p3s3.jpg", "P3S3 Summer School participants at Paris-Saclay", 960, 722),
    url: "https://www.linkedin.com/posts/data-security-privacy-ugcPost-7470101773471567872-t3rT/",
  },
  {
    date: "June 5–7, 2026 at Genopole",
    title: "D4Gen Hackathon 2026",
    text: "48 hours at the crossroads of AI, health and environment, where the IoT and blockchain prototype was first built.",
    image: photo("d4gen.jpg", "D4Gen Hackathon 2026 video cover", 1280, 544),
    url: "https://www.linkedin.com/posts/biotechevents-d4gen-d4genhackathon-ugcPost-7513863806381387777--vXe/",
    video: true,
  },
  {
    date: "September 24–25, 2026 in Orsay",
    title: "Best Presentation Award at JDSE 2026",
    text: "Anais Sadoudi and Huyen-Trang Le received the Best Presentation Award at the 11th Junior Conference on Data Science and Engineering for LLMThings, co-authored with Massinissa Hamidi.",
    image: photo("jdse-award.jpg", "JDSE 2026 Best Presentation Award certificate", 1400, 979),
    url: "https://www.linkedin.com/posts/fr%C3%A9d%C3%A9ric-davesne-59962248_ibisc-univevry-universiteparissaclay-ugcPost-7510623411795095552-YI7-/",
  },
  {
    date: "September 30 to October 2, 2026 in Nice",
    title: "ACM womENcourage 2026",
    text: "Presenting the IBISC research prototype at ACM-W Europe womENcourage.",
    image: photo("womencourage.jpg", "Presentation of the research at ACM womENcourage 2026", 960, 363),
    url: "https://www.linkedin.com/posts/mar-toledano-moreno-_womencourage2026-acm-fib-ugcPost-7512536851841171456-0fAG/",
  },
  {
    date: "October 13, 2026 at Genopole",
    title: "Selected for Shaker Genopole #19",
    text: "The Shaker #19 cohort at the Genopole Welcome Session, where 14 Shaker projects and 8 Gene.iO startups joined the biocluster.",
    image: photo("shaker-selected.jpg", "Shaker #19 cohort group photo at the Genopole Welcome Session", 957, 948),
    url: "https://www.linkedin.com/posts/biotechevents-biotech-innovation-ugcPost-7516024556407689216-2_Km/",
  },
];
