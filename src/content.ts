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
  // Same order and wording as the paper (article/advance/long/main.tex).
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
      { title: "Shaker program training (Jan – Feb 2027)", text: "Shaker Genopole #19 programme training sessions." },
      { title: "Patent filing, Université Paris-Saclay", text: "Patent protection for SLA verification that never exposes patient data." },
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
      { title: "Investor pitch and business plan", text: "Public docs and articles to make the platform accessible." },
    ],
  },
];

export const milestones: { title: string; text: string }[] = [
  { title: "Paper", text: "ADVANCE 2027 workshop in the health-data security and privacy track." },
  { title: "Prototype", text: "QoS-aware smart contracts with privacy-preserving compliance checks." },
  { title: "Transfer", text: "Startup or industrial collaboration within the Genopole ecosystem." },
];

export const people: Person[] = [
  { initials: "HL", photo: asset("team/huyen-trang-le.jpg"), name: "Huyen-Trang Le", role: "Co-lead", affiliation: "LyRIDS, ECE Paris", orcid: "0009-0004-3738-0235" },
  { initials: "HV", photo: asset("team/huu-hung-vuong.jpg"), name: "Huu-Hung Vuong", role: "Co-lead", affiliation: "SoICT, HUST", orcid: "0009-0001-1269-8499" },
  { initials: "AI", photo: asset("team/adnan-imeri.jpg"), name: "Dr. Adnan Imeri", role: "Team member", affiliation: "LIST Luxembourg", orcid: "0000-0001-6966-7610" },
  { initials: "NA", photo: asset("team/nazim-agoulmine.jpg"), name: "Prof. Nazim Agoulmine", role: "Team member", affiliation: "IBISC, Univ. Évry", orcid: "0000-0002-3461-4284" },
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
