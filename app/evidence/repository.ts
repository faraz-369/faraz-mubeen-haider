/**
 * Single source for every evidence item shown on the homepage and the Evidence page.
 * Wording must never go further than `basis` supports.
 */
export type EvidenceStatus = "verifiable" | "documented" | "self-reported";
export type EvidenceCategory = "Projects" | "Research" | "Experience" | "Teaching" | "Competitions" | "Training";

export const statusLabels: Record<EvidenceStatus, { label: string; meaning: string }> = {
  verifiable: { label: "Publicly verifiable", meaning: "You can check it on a public page: code, a live app, or the issuer's own site." },
  documented: { label: "Supported by document", meaning: "A certificate, email, scoreboard or letter shows it, but the issuer has no public page." },
  "self-reported": { label: "Self-reported", meaning: "My own account. I have not published independent proof." }
};

export type EvidenceItem = {
  id: string;
  title: string;
  organisation: string;
  date: string;
  category: EvidenceCategory;
  status: EvidenceStatus;
  summary: string;
  contribution: string;
  basis: string;
  capability: string;
  image?: { src: string; alt: string; width: number; height: number; fit?: "contain" };
  story?: string;
  links: { label: string; href: string }[];
};

const li = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;
export const LEARNER_POST = "https://lnkd.in/p/dr3Ufjfu";
export const BICON_POST = "https://lnkd.in/p/dHW92p6b";
export const BICON_ANNOUNCEMENT = "https://lnkd.in/p/dqmus2uK";
export const RECOMMENDATIONS = "https://www.linkedin.com/in/faraz369/details/recommendations/";
export const STANFORD_2026 = "https://digitalcredential.stanford.edu/check/E9C53516065E0F9B8E55387991CADE9A067B02CFE3367DF4A852F321F26114B4Z0cvamtYRSsrcFhJWUI4Nk1pSkRpKzU4YjN3ajBDaXAxSHhiM1NsUkVJdlFjUmwz";
export const STANFORD_2025 = "https://digitalcredential.stanford.edu/check/DD8CB3B2B373B57B64504BE90B726A1947CC4D7948473921819D8A046BA96B48S2tiWkszRjhKSXl1MENFWnQ1ZHRQN25pSFV6ZnZKN3o3MzQyREZaNXl2aUhiZit2";
export const LABLAB_PROFILE = "https://lablab.build/u/%40Faraz_Mubeen";
const lab = "https://lablab.build/ai-hackathons/";
export const ARCANA = lab + "aistronauts-space-agents-on-a-mission/arcana-space-agent/arcana-space-agent";
const cert = (slug: string) => `https://lablab.build/u/@Faraz_Mubeen/ai-hackathons/${slug}/certificate`;

export const evidenceItems: EvidenceItem[] = [
  {
    id: "querylens", title: "QueryLens", organisation: "Personal project", date: "Dec 2026", category: "Projects", status: "verifiable",
    summary: "Answers plain-English questions over a database, and shows the exact SQL it checked and ran.",
    contribution: "Sole author.", basis: "Live app, public code and saved evaluation reports. The accuracy figure is my own measurement.",
    capability: "LLM applications, SQL safety, evaluation",
    image: { src: "/proof/querylens.webp", alt: "QueryLens showing revenue by billing country with the validated SQL and safety checks", width: 1400, height: 972 },
    story: "/projects/querylens",
    links: [{ label: "Live app", href: "https://query-lens-rust.vercel.app" }, { label: "Code", href: "https://github.com/faraz-369/QueryLens" }]
  },
  {
    id: "retryguard", title: "RetryGuard", organisation: "Personal project", date: "Dec 2026", category: "Projects", status: "verifiable",
    summary: "Shows how a retry can succeed and still charge a customer twice, then tests policies that prevent it.",
    contribution: "Sole author.", basis: "Live app, video, public code and a benchmark you can rerun. Results come from a simulator.",
    capability: "Agent reliability, fault injection, testing",
    image: { src: "/proof/retry-compare.webp", alt: "RetryGuard comparing a blind retry that charges twice with a state-aware recovery that charges once", width: 1124, height: 1045 },
    story: "/projects/retryguard",
    links: [{ label: "Live app", href: "https://retryguard.vercel.app" }, { label: "Code", href: "https://github.com/faraz-369/retryguard" }]
  },
  {
    id: "rag-catalog", title: "RAG Agent Failure Catalog", organisation: "Personal project", date: "2026", category: "Projects", status: "verifiable",
    summary: "Ten silent failures in retrieval and agent systems, each with a reproduction, a detector and a mitigation.",
    contribution: "Sole author.", basis: "Public code with 52 automated tests that run offline.",
    capability: "RAG evaluation, failure analysis",
    image: { src: "/proof/rag-catalog.webp", alt: "Citation-drift check from the catalog: two citations are supported, one points to the wrong source and one supports nothing", width: 1400, height: 875 },
    story: "/projects/rag-agent-failure-catalog",
    links: [{ label: "Code", href: "https://github.com/faraz-369/rag-agent-failure-catalog" }]
  },
  {
    id: "portfoliopulse", title: "PortfolioPulse", organisation: "Personal project", date: "2026", category: "Projects", status: "verifiable",
    summary: "A full-stack reporting app for several organisations, with access control, reviewed submissions and an audit trail.",
    contribution: "Sole author. Independent demonstration using synthetic data.", basis: "Public code, migrations and tests, and a view-only live demo.",
    capability: "FastAPI, PostgreSQL, Next.js, access control",
    image: { src: "/proof/portfolio-pulse-live.webp", alt: "Live PortfolioPulse dashboard: revenue, expenses and profit from approved reports, with recent submissions marked pending review, validation failed or approved. Synthetic data.", width: 1920, height: 1200 },
    story: "/projects/portfoliopulse",
    links: [{ label: "Live demo", href: "https://portfolio-pulse-sand.vercel.app" }, { label: "Code", href: "https://github.com/faraz-369/portfolio-pulse" }]
  },
  {
    id: "github", title: "15th in Pakistan by public GitHub commits", organisation: "committers.top", date: "22 Dec 2026", category: "Projects", status: "verifiable",
    summary: "I have worked in the open most days since April. The site counted 2,456 public commits over the past year. It ranks accounts that list Pakistan as their location, drawn from the 1,000 most followed.",
    contribution: "All activity is on my own GitHub account.", basis: "The live ranking and my public profile. The position changes daily, and commit counts measure activity, not quality.",
    capability: "Consistency, working in public",
    image: { src: "/proof/github-ranking.webp", alt: "The committers.top row placing faraz-369 at number 15 with 2,456 public commits, above a GitHub graph showing 2,508 contributions in the last year", width: 1720, height: 972, fit: "contain" },
    links: [{ label: "Live ranking", href: "https://committers.top/pakistan" }, { label: "GitHub profile", href: "https://github.com/faraz-369" }]
  },
  {
    id: "safelite", title: "SafeLite", organisation: "Independent research", date: "2026", category: "Research", status: "verifiable",
    summary: "When a robot fails, is the plan wrong or the controller? Four AI models completed 50% to 100% of simulated runs. Version 1 reported 0% because of a software error, now corrected.",
    contribution: "Sole named author. An AI assistant found the errors and helped make the corrected version.", basis: "Public paper, code and raw results. Self-published, not peer reviewed.",
    capability: "Experiment design, LLM planning, validation",
    links: [{ label: "Paper", href: "https://github.com/faraz-369/SafeLite/blob/main/paper/SafeLite-v2.pdf" }, { label: "Code", href: "https://github.com/faraz-369/SafeLite" }]
  },
  {
    id: "billbachao", title: "BillBachao, selected for BICON Cohort 10", organisation: "NUML Faisalabad final-year project", date: "2026", category: "Research", status: "verifiable",
    summary: "A WhatsApp-first assistant that explains Pakistani electricity bills charge by charge.",
    contribution: "Three of us are named on the thesis. I designed and built BillBachao myself.", basis: "A public announcement by the NUML Computing Society naming me and BillBachao, plus my own post about the thesis. My part in the work is my own account. BICON itself has no public listing that I could find.",
    capability: "Problem framing, product design",
    image: { src: "/proof/bicon-numl.jpg", alt: "NUML Faisalabad announcement congratulating Faraz Mubeen for BillBachao and Shaheer Asim for GreenTrack on selection in BICON-NUML Cohort-10", width: 1122, height: 1402, fit: "contain" },
    story: "/experience/bicon-billbachao",
    links: [{ label: "University announcement", href: BICON_ANNOUNCEMENT }, { label: "Selection and thesis post", href: BICON_POST }]
  },
  {
    id: "samajh", title: "Samajh: one request, many Roman Urdu spellings", organisation: "Independent research, with AI assistance", date: "2026", category: "Research", status: "verifiable",
    summary: "A test set of 60 everyday requests in 299 spellings, and a rule-based reader that asks a question when it can't read an important word.",
    contribution: "Sole author, with AI assistance.", basis: "The live tool, its open data and a draft report that lists the limits. Not peer reviewed, and no AI model has been tested on it yet.",
    capability: "Research design, language data, evaluation",
    links: [{ label: "Try it", href: "https://samajh-omega.vercel.app" }, { label: "Draft report", href: "https://samajh-omega.vercel.app/report" }, { label: "Kaggle dataset", href: "https://www.kaggle.com/datasets/faraz369/samajh-roman-urdu-spelling-test-for-ai-agents" }]
  },
  {
    id: "code-in-place", title: "Section Leader, Code in Place", organisation: "Stanford University", date: "2025 and 2026", category: "Teaching", status: "verifiable",
    summary: "Taught introductory Python to a small live class in two consecutive years of Stanford's free global course.",
    contribution: "Led my own section as a volunteer.", basis: "Both credentials can be checked on Stanford's site.",
    capability: "Teaching, Python, clear explanation",
    image: { src: "/proof/cip-2026.webp", alt: "Stanford Code in Place Section Leader credential issued to Faraz Mubeen Haider in June 2026", width: 1190, height: 596 },
    story: "/experience/stanford-code-in-place",
    links: [{ label: "Verify 2026", href: STANFORD_2026 }, { label: "Verify 2025", href: STANFORD_2025 }]
  },
  {
    id: "calico", title: "96th in CALICO Spring 2025", organisation: "UC Berkeley student-run contest", date: "Apr 2025", category: "Competitions", status: "documented",
    summary: "Team Hawkeye placed 96th in a timed programming contest, solving nine scored problem parts in Python.",
    contribution: "One of three team members.", basis: "Final scoreboard screenshot. I found no public Spring 2025 standings.",
    capability: "Algorithms, Python, working under time pressure",
    image: { src: "/proof/calico.webp", alt: "CALICO contest scoreboard with team hawkeye highlighted at rank 96", width: 1352, height: 570, fit: "contain" },
    story: "/experience/calico-spring-2025",
    links: [{ label: "Original post", href: li("7322304609450975232") }]
  },
  {
    id: "alibaba", title: "FabricAI, selected in the first round", organisation: "Alibaba Cloud AI Hackathon Pakistan", date: "Aug 2026", category: "Competitions", status: "documented",
    summary: "Project selected from the opening round to continue to the training and build phase.",
    contribution: "Submitted the project.", basis: "Selection email. First-round selection only, not an award.",
    capability: "Problem framing, applied AI",
    image: { src: "/proof/fabricai.webp", alt: "Email confirming the project was selected for the Alibaba Cloud AI Hackathon Pakistan 2026", width: 462, height: 465, fit: "contain" },
    links: [{ label: "Original post", href: li("7494876030437003264") }]
  },
  {
    id: "cs50", title: "9 of 9 puzzles, CS50x Puzzle Day", organisation: "Harvard CS50", date: "Apr 2025", category: "Competitions", status: "documented",
    summary: "Team Cipher Crackers solved the full puzzle set. A full score was shared by many teams, so this is not a ranking.",
    contribution: "Team member.", basis: "Certificate naming me and a results extract.",
    capability: "Reasoning, teamwork",
    image: { src: "/proof/cs50.webp", alt: "CS50 certificate stating that Faraz Mubeen's team solved 9 out of 9 puzzles in 2025", width: 732, height: 540, fit: "contain" },
    story: "/experience/cs50-puzzle-day",
    links: [{ label: "Original post", href: li("7317283200525856768") }]
  },
  {
    id: "soc", title: "AI security assistant", organisation: "Team Bug Busters, IBM watsonx Orchestrate", date: "Nov 2025", category: "Competitions", status: "verifiable",
    summary: "A rule layer that screens hostile prompts before they reach a security team's AI assistant.",
    contribution: "Team member.", basis: "Public submission and completion certificate. No award.",
    capability: "LLM security, prompt-injection defence",
    image: { src: "/proof/watsonx.webp", alt: "Certificate of completion for the IBM watsonx Orchestrate hackathon", width: 1131, height: 1600, fit: "contain" },
    links: [{ label: "Submission", href: lab + "agentic-ai-hackathon-ibm-watsonx-orchestrate/bug-busters/ai-soc-security-analyst" }, { label: "Certificate", href: cert("agentic-ai-hackathon-ibm-watsonx-orchestrate") }]
  },
  {
    id: "granite", title: "AdvancedLeads AI", organisation: "Team PolyEns, IBM Granite hackathon", date: "Feb 2025", category: "Competitions", status: "verifiable",
    summary: "Two AI agents argue for and against a sales lead, then a judge agent explains the verdict. Built for a 48-hour lablab.ai event on IBM Granite, with 267 teams and 88 submitted projects.",
    contribution: "Member of a four-person team.", basis: "Public submission, completion certificate and an archived event page.",
    capability: "Multi-agent design, explainable decisions, teamwork",
    image: { src: "/proof/advancedleads.webp", alt: "Concept illustration: one agent argues for a sales lead, one argues against, and a judge agent gives the verdict", width: 1400, height: 875 },
    story: "/experience/ibm-granite-hackathon",
    links: [{ label: "Submission", href: lab + "generative-ai-hackathon-with-ibm-granite/polyens/advancedleadsgeneration-ai" }, { label: "Certificate", href: cert("generative-ai-hackathon-with-ibm-granite") }]
  },
  {
    id: "techloset", title: "Agentic AI Developer", organisation: "Techloset", date: "Nov 2026 to present", category: "Experience", status: "documented",
    summary: "Turning client needs into LLM-integrated software with an engineering team.",
    contribution: "Current role.", basis: "Redacted offer letter and November 2026 payslip.", capability: "Requirements, LLM integration",
    story: "/experience/techloset", links: []
  },
  {
    id: "muster", title: "Product Engineer", organisation: "MUSTER", date: "Jan to Oct 2026", category: "Experience", status: "documented",
    summary: "Mapped how property brokers qualify enquiries and prototyped an assistant for it.",
    contribution: "Workflow design, prototypes and market research.", basis: "Live demo, walkthrough video and redacted screenshots.",
    capability: "Product discovery, prototyping", story: "/experience/muster-broker-copilot",
    links: [{ label: "Demo", href: "https://brokercopilot-ai-dem-fnqn.bolt.host/" }]
  },
  {
    id: "1337", title: "Backend Developer", organisation: "1337 Ventures", date: "Jun to Sep 2025", category: "Experience", status: "self-reported",
    summary: "Project-based backend work on an early AI automation product.",
    contribution: "Assigned backend features.", basis: "My own account. No public artefact yet.", capability: "FastAPI, document workflows",
    story: "/experience/1337-ventures-backend", links: []
  },
  {
    id: "nic", title: "AI and data internship", organisation: "National Incubation Center Faisalabad", date: "May to Jul 2024", category: "Experience", status: "documented",
    summary: "A three-month internship working on Python reporting workflows.",
    contribution: "Intern.", basis: "The certificate confirms the internship and dates. Details of the work are my own account.",
    capability: "Python, ETL, reporting",
    image: { src: "/proof/nic.webp", alt: "NIC Faisalabad certificate for a three-month internship from 1 May to 30 July 2024", width: 1280, height: 720 },
    story: "/experience/nic-data-engineering", links: []
  },
  {
    id: "mlops", title: "Complete MLOps Bootcamp", organisation: "Udemy", date: "Apr 2026", category: "Training", status: "documented",
    summary: "A 51-hour course on taking machine learning projects through deployment.",
    contribution: "Individual completion.", basis: "Numbered certificate.", capability: "MLOps",
    links: [{ label: "Certificate", href: "https://drive.google.com/file/d/1x-NTKTBVUNuP6caWS3Yk4cVnqXoF0ACn/view" }]
  },
  {
    id: "aspire", title: "Aspire Leaders Program", organisation: "Aspire Institute", date: "2025", category: "Training", status: "documented",
    summary: "Accepted into Cohort 3 of a leadership programme for students.",
    contribution: "Individual acceptance.", basis: "Acceptance email. Not a claim of completion.", capability: "Leadership",
    links: [{ label: "Original post", href: li("7326220835080294400") }]
  }
];

export const evidenceById = (id: string): EvidenceItem => {
  const item = evidenceItems.find((entry) => entry.id === id);
  if (!item) throw new Error(`Unknown evidence item: ${id}`);
  return item;
};

export const hackathonSubmissions = [
  { title: "AdvancedLeads AI, second version", event: "AMD Developer Hackathon III, Oct 2026", href: lab + "amd-developer-hackathon-act-iii/traceforge-ai/advancedleads-ai-multi-agent-lead-scoring" },
  { title: "AdmitWise", event: "Qubic, Dec 2025", href: lab + "qubic-hack-the-future/admitwise/admitwise" },
  { title: "Agentica", event: "Co-Creating with GPT-5, Aug 2025", href: lab + "co-creating-with-gpt-5/aptiva-ai/agentica" },
  { title: "HealthBridge", event: "RAISE Your Hack, Jul 2025", href: lab + "raise-your-hack/titans/healthbridge" },
  { title: "Zimulikizi", event: "Execute AI Genesis, Apr 2025", href: lab + "execute-ai-genesis/ile-play/zimulikizi-ai-custom-clearance-compliance-system" },
  { title: "KONEKTA", event: "AI for Connectivity II, Mar 2025", href: lab + "ai-for-connectivity-hackathon-building-resilient-networks/edtech-hub/konekta-ai-powered-knowledge-networks-forum" },
  { title: "DevAI", event: "DeepSeek hackathon, Feb 2025", href: lab + "fall-in-love-with-deepseek/dev-ai/devai-leveraging-ai-in-development-workflow" },
  { title: "Arcana Space Agent", event: "AIstronauts, Feb 2025", href: ARCANA }
];
