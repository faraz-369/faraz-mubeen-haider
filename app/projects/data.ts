export type Project = {
  slug: string;
  name: string;
  type: string;
  summary: string;
  problem: string;
  users: string;
  role: string;
  architecture: string[];
  decisions: string[];
  testing: string[];
  limitations: string[];
  stack: string[];
  github: string;
  demo?: string;
  video?: string;
  images?: { src: string; alt: string; width: number; height: number; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "querylens",
    name: "QueryLens",
    type: "Natural language to SQL",
    summary: "Ask a database a question in plain English. Get the answer, the exact SQL that ran, and the checks it passed.",
    problem: "Most text-to-SQL demos run whatever the model writes and hide the query. That puts the data at risk, and nobody can tell whether the answer is right.",
    users: "People who have questions about their data but do not write SQL.",
    role: "Sole author: safety design, backend, evaluation, interface and deployment.",
    architecture: ["FastAPI service on Render, interface on Vercel, PostgreSQL on Neon", "A planner turns the question into one SQL query, or asks for clarification", "SQLGlot parses the query and allows only SELECT on known tables", "The checked query is regenerated, limited to 200 rows and run by a read-only role with a five-second timeout"],
    decisions: ["Treat model output as untrusted input", "Run SQL rebuilt from the checked tree, never the model's own text", "Make the read-only database role the security boundary, with the parser as an extra layer", "Ask a question back when the request is vague"],
    testing: ["60 hand-written questions, with 30 held out from prompt tuning", "53 of 60 correct overall, and 27 of 30 on the held-out set", "The first scoring run gave 33 of 60. Reviewing the failures showed that 20 were scorer errors, so I fixed the scorer and scored the same saved answers again", "Regression tests cover each scoring rule and each production bug found"],
    limitations: ["One database and 60 questions is a small benchmark", "The accuracy figure applies to one model", "Runs on free hosting, so the first request can take up to a minute"],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLGlot", "Pytest", "Docker"],
    github: "https://github.com/faraz-369/QueryLens",
    demo: "https://query-lens-rust.vercel.app",
    images: [
      { src: "/proof/querylens.webp", alt: "QueryLens showing revenue by billing country with the validated SQL and safety checks", width: 1400, height: 972, caption: "Every answer shows the SQL that ran and the checks it passed." },
      { src: "/proof/querylens-safe.webp", alt: "QueryLens declining a request to delete all customers", width: 1400, height: 739, caption: "A request to delete all customers never becomes a query." }
    ]
  },
  {
    slug: "retryguard",
    name: "RetryGuard",
    type: "Agent reliability lab",
    summary: "Injects failures into multi-step workflows and measures which recovery policies are actually safe.",
    problem: "A payment can go through just before its response times out. An agent that simply retries will charge the customer twice, and its success rate will still look perfect.",
    users: "Engineers building agents that take real actions.",
    role: "Sole author: failure model, recovery policies, benchmark, API and interface.",
    architecture: ["FastAPI backend with a Next.js interface", "Five kinds of injected fault, including a timeout after the action has landed", "Recovery policies: none, blind retry, state-aware, and two that use a real model", "A trace of every tool call and state change, checked against explicit rules"],
    decisions: ["Judge a run by the rules it broke, not only by whether it finished", "Check an idempotency ledger before repeating an action", "Point each violation to the exact event that caused it", "Report confidence intervals for random faults"],
    testing: ["Ten seeded runs for each policy in every scenario", "Where the action had already landed, blind retry was unsafe in 10 of 10 runs and state-aware recovery in none", "80 Python tests and 3 end-to-end browser tests", "The benchmark can be rerun with one documented command"],
    limitations: ["The benchmark uses a simulator, not production traffic", "Results cover the scenarios shipped with the project", "Runs on free hosting, so the first request can take up to a minute"],
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Pytest", "Playwright"],
    github: "https://github.com/faraz-369/retryguard",
    demo: "https://retryguard.vercel.app",
    video: "https://youtu.be/ae_u0cYyNzc",
    images: [
      { src: "/proof/retry-compare.webp", alt: "Side-by-side trace of a blind retry and a state-aware recovery", width: 1124, height: 1045, caption: "The two runs split at the recovery step. Blind retry charges twice." },
      { src: "/proof/retryguard.webp", alt: "RetryGuard dashboard with metrics, experiment settings and policy comparison", width: 1196, height: 1500, caption: "The dashboard used to configure and compare runs." }
    ]
  },
  {
    slug: "agentfault-lab",
    name: "AgentFault Lab",
    type: "Earlier version of RetryGuard",
    summary: "A controlled environment for fault injection and recovery analysis in multi-step AI agent workflows.",
    problem: "Agent failures are difficult to reproduce, compare, and debug because retries, state drift, tool errors, and recovery behavior interact.",
    users: "Developers and researchers studying agent reliability.",
    role: "Designed and implemented the fault-injection harness, experiment structure, trace output, and invariant checks.",
    architecture: ["Python-based experiment runner", "SQLite persistence", "FastAPI service", "Structured trace records", "Policy variants for retry and state-aware recovery"],
    decisions: ["Represent failures as explicit injected faults", "Compare policies under the same task setup", "Capture task completion and invariant violations", "Use repeatable traces instead of qualitative screenshots"],
    testing: ["Automated Pytest coverage", "Task-completion checks", "Invariant-violation checks", "Recovery-policy comparisons"],
    limitations: ["Research prototype rather than a production agent platform", "No verified real-world performance metrics", "Evaluation scope is limited to modeled failure scenarios"],
    stack: ["Python", "FastAPI", "SQLite", "Pytest", "Docker"],
    github: "https://github.com/faraz-369/agentfault-lab-Web",
    demo: "https://agentfault-lab-web.vercel.app/"
  },
  {
    slug: "rag-agent-failure-catalog",
    name: "RAG Agent Failure Catalog",
    type: "Engineering research catalog",
    summary: "A reusable catalog of RAG and agent failure patterns with minimal reproductions and mitigation ideas.",
    problem: "Teams repeatedly encounter retrieval and agent failures without a shared, inspectable set of reproducible cases.",
    users: "Engineers building RAG applications and agent workflows.",
    role: "Defined failure categories, created reproductions, and documented detection and mitigation approaches.",
    architecture: ["Documented failure-pattern catalog", "Minimal Python reproductions", "RAG retrieval examples", "Testing-oriented documentation"],
    decisions: ["Separate retrieval, generation, and orchestration failures", "Prefer minimal reproductions over broad demos", "Document mitigations without overstating guarantees"],
    testing: ["52 automated tests across all ten failure modes", "Runs offline with no API key", "Each mode has code that triggers, detects and mitigates the failure"],
    limitations: ["Catalog and research project, not a production framework", "Mitigation effectiveness depends on application context", "Constructed reproductions, not failure rates measured in production"],
    stack: ["Python", "RAG", "Pytest", "GitHub Actions"],
    github: "https://github.com/faraz-369/rag-agent-failure-catalog",
    images: [{ src: "/proof/rag-catalog.webp", alt: "Citation-drift check: two supported citations, one drifted and one unsupported", width: 1400, height: 875, caption: "Illustration. The answer, verdicts and scores come from running the citation-drift example." }]
  },
  {
    slug: "portfoliopulse",
    name: "PortfolioPulse",
    type: "Personal full-stack project",
    summary: "A full-stack reporting app for several organizations, built with FastAPI, PostgreSQL and Next.js. Files are validated row by row, reviewed, and counted only after approval.",
    problem: "Portfolio reporting needs clear access boundaries, structured data ingestion, review history, and database-enforced integrity.",
    users: "Teams working with organization-scoped portfolio reports.",
    role: "Built the FastAPI service, access-control model, database layer, validation and review flow, Next.js interface, and tests.",
    architecture: ["Next.js web interface", "FastAPI application", "JWT authentication", "Role-based and organization-scoped access", "PostgreSQL and SQLAlchemy", "CSV validation and submission review", "Alembic migrations"],
    decisions: ["Enforce organization boundaries in application and database queries", "Validate inputs before persistence", "Record submission review history", "Use migrations and constraints for repeatable integrity"],
    testing: ["Pytest application coverage", "Database constraint verification", "Role and organization access test cases", "Playwright browser tests"],
    limitations: ["Personal project with a public, view-only demo on synthetic data; not a commercial product", "No verified customer or usage metrics", "Operational infrastructure may require environment-specific configuration"],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Next.js", "Pytest", "Playwright"],
    github: "https://github.com/faraz-369/portfolio-pulse",
    demo: "https://portfolio-pulse-sand.vercel.app",
    images: [
      { src: "/proof/portfolio-pulse-live.webp", alt: "Live PortfolioPulse dashboard: revenue, expenses and profit from approved reports, with recent submissions marked pending review, validation failed or approved", width: 1920, height: 1200, caption: "Screenshot of the live demo, 24 December 2026. All companies and figures are synthetic." },
      { src: "/proof/portfoliopulse.webp", alt: "A report fails two validation rules, then a corrected file is reviewed and approved", width: 1400, height: 875, caption: "Illustration, not a screenshot. It uses the project's own sample file, validation rules and submission states." },
      { src: "/evidence/portfoliopulse-workflow.svg", alt: "Diagram of the workflow: input, validate, persist, then review and report", width: 1440, height: 760, caption: "How a report moves through the system." }
    ]
  }
];
