import type { Metadata } from "next";
import { EvidenceLibrary } from "@/components/evidence-library";
import { StatusBadge } from "@/components/evidence-card";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { EvidenceStatus } from "./repository";
import { statusLabels } from "./repository";

export const metadata: Metadata = {
  title: "Evidence | Faraz Mubeen Haider",
  description: "Projects, experience, teaching and contests, each labelled by how far it can be checked, plus engineering decisions, measurements and limits."
};

const projects = [
  {
    number: "01",
    type: "Natural language to SQL",
    name: "QueryLens",
    description: "A natural-language-to-SQL service where a deterministic guard, not the model, decides what is allowed to run.",
    details: [
      "Problem: Model output becomes executable SQL against a live database.",
      "Decision: Parse the query, allow only SELECT on known tables, then run SQL rebuilt from the checked tree with a read-only role.",
      "Measure: 60 questions scored by comparing results. 53 correct overall, 27 of 30 on the held-out set.",
      "Cost: Conservative. The benchmark covers one database and one model."
    ],
    stack: ["Python", "PostgreSQL", "FastAPI", "SQLGlot"],
    href: "https://github.com/faraz-369/QueryLens"
  },
  {
    number: "02",
    type: "Failure-mode catalogue",
    name: "RAG & Agent Failure Catalog",
    description: "Ten silent failure modes in RAG and agent systems, each with code to reproduce the failure, detect it, and mitigate it.",
    details: [
      "Problem: These failures do not throw. A confident wrong answer looks identical to a correct one unless you instrument for it.",
      "System: Ten modes, each with three runnable pieces: reproduce, detect, mitigate. Thirty scripts in total.",
      "Measure: 52 passing tests across all ten modes, runnable offline with no API keys.",
      "Cost: Constructed reproductions, not measured production rates."
    ],
    stack: ["Python", "Pytest", "GitHub Actions"],
    href: "https://github.com/faraz-369/rag-agent-failure-catalog"
  },
  {
    number: "03",
    type: "Multi-tenant backend",
    name: "PortfolioPulse",
    description: "A full-stack, multi-tenant reporting app where database constraints back up the tenant checks in application code.",
    details: [
      "Problem: A single missed filter in application code is a cross-tenant data leak.",
      "Decision: Constraints reject records that mix two organisations, on top of organisation-scoped queries, with RBAC, approval-gated analytics, and SHA-256 idempotency keys for retried writes.",
      "Measure: Six versioned Alembic migrations, JWT and Argon2 auth, an audit record per state change.",
      "Cost: More schema complexity than an application-level filter."
    ],
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Next.js"],
    href: "https://github.com/faraz-369/portfolio-pulse"
  }
];

const decisions = [
  {
    title: "A deterministic guard between the model and the database",
    decision: "Parse, allowlist and limit every generated query before execution.",
    rejected: "Telling the model \"only write SELECT statements\".",
    why: "A prompt instruction is unenforceable. It relies on the exact component you do not trust.",
    cost: "Some safe but complex queries are rejected or rewritten."
  },
  {
    title: "A deterministic guard instead of a second model as judge",
    decision: "Enforce the rule with code, not with another LLM call.",
    rejected: "Using an LLM to review the first LLM's output.",
    why: "Non-deterministic, costs an extra call, and can be argued with.",
    cost: "No semantic judgement, only structural rules."
  },
  {
    title: "Scoring generated SQL by execution equivalence",
    decision: "Run the generated query and the gold query, compare the result rows.",
    rejected: "String-matching the generated query against the expected one.",
    why: "Two completely different queries can return identical correct results, and one can look right while returning nothing.",
    cost: "Needs gold queries and a live database, so it is slower to run."
  },
  {
    title: "Three independent detection layers for silent tool failure",
    decision: "Canary calls, negative-claim auditing, and exception instrumentation inside the tool wrapper.",
    rejected: "Trace analysis alone.",
    why: "A swallowed exception is indistinguishable from a genuine empty result in the trace.",
    cost: "Canary calls cost money; auditing produces review candidates, not proof."
  },
  {
    title: "A deterministic simulator before wiring in a real model",
    decision: "Reproduce and measure the failure with fixed inputs first.",
    rejected: "Connecting a live model immediately.",
    why: "Separates infrastructure bugs from model variability.",
    cost: "Results do not generalise to real model behaviour."
  },
  {
    title: "Tenant consistency backed by database constraints",
    decision: "Scope queries by organisation, and add constraints that reject records mixing two organisations.",
    rejected: "Relying on application filters alone.",
    why: "A mistake in the code could otherwise save a record against the wrong organisation. Constraints protect writes; reads still depend on scoped queries.",
    cost: "More schema complexity and more migrations."
  }
];

const measurementSteps = [
  {
    number: "01",
    heading: "Define the invariant",
    text: "State what must always be true before writing any code. \"No query may mutate\" is testable. \"Be careful\" is not."
  },
  {
    number: "02",
    heading: "Build the golden set",
    text: "Questions with known-correct answers, including the ones I expect to fail. A set of easy cases measures nothing."
  },
  {
    number: "03",
    heading: "Score the outcome",
    text: "Compare what the system returned with what was correct, not how similar the text looks."
  },
  {
    number: "04",
    heading: "Record every run",
    text: "Commit the result file, not the memory of the result. QueryLens keeps its first report of 33 out of 60 beside the corrected one."
  },
  {
    number: "05",
    heading: "Publish the limits",
    text: "Say what the number does not cover. A measured number with a stated boundary is worth more than a bigger number without one."
  }
];

export default function EvidencePage() {
  return (
    <>
    <SiteHeader />
    <main className="evidence-page" id="home">
      <section className="section evidence-header">
        <span className="eyebrow">What you can check</span>
        <h1>Evidence, not adjectives.</h1>
        <p>
          Each item is labelled by how far you can check it.
          Where I cannot prove something, I say so.
        </p>
        <div className="evidence-links">
          <a href="https://github.com/faraz-369">GitHub</a>
          <a href="mailto:faraz.outreach8@gmail.com">Email</a>
        </div>
        <small>Links and claims last checked on 22 December 2026.</small>
      </section>

      <section className="section" id="library">
        <div className="section-heading">
          <span className="eyebrow">Evidence library</span>
          <h2>Everything I claim, and what supports it.</h2>
        </div>
        <dl className="status-key">
          {(Object.keys(statusLabels) as EvidenceStatus[]).map((status) => (
            <div key={status}><dt><StatusBadge status={status} /></dt><dd>{statusLabels[status].meaning}</dd></div>
          ))}
        </dl>
        <EvidenceLibrary />
      </section>

      <section className="section" id="what-i-built">
        <div className="section-heading">
          <span className="eyebrow">What I built</span>
          <h2>Three projects. Each proves something different.</h2>
          <p>
            These are the three I would want you to open first.
            <br />
            The decisions and measurements below come from them.
          </p>
        </div>
        <div className="project-grid evidence-project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-top">
                <span className="project-type">{project.type}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-details">
                {project.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <div className="project-stack">
                {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-links">
                <a href={project.href} target="_blank" rel="noreferrer">Repository</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="decisions">
        <div className="section-heading">
          <span className="eyebrow">Decisions</span>
          <h2>The alternative I rejected matters more than the choice I made.</h2>
          <p>
            Six decisions I would defend under questioning.
            <br />
            Each one has a cost I accepted, not a benefit I hoped for.
          </p>
        </div>
        <div className="decision-card-grid">
          {decisions.map((item) => (
            <article className="decision-card" key={item.title}>
              <h3>{item.title}</h3>
              <dl>
                <dt>Decision</dt>
                <dd>{item.decision}</dd>
                <dt>Rejected</dt>
                <dd>{item.rejected}</dd>
                <dt>Why</dt>
                <dd>{item.why}</dd>
                <dt>Cost</dt>
                <dd>{item.cost}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="how-i-measure">
        <div className="section-heading">
          <span className="eyebrow">How I measure</span>
          <h2>A claim I can't re-run is a claim I don't make.</h2>
        </div>
        <div className="workflow-grid evidence-workflow-grid">
          {measurementSteps.map((step) => (
            <article className="workflow-step" key={step.number}>
              <span>Step {Number(step.number)}</span>
              <h3>{step.heading}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="limits">
        <aside className="limits-panel" aria-label="What I don't claim">
          <span className="eyebrow">Limits</span>
          <h2>What I don't claim.</h2>
          <p>A claim I cannot defend is worse than no claim at all. So:</p>
          <ul>
            <li>My live apps are public demos. I claim no customers, usage or scale for them.</li>
            <li>No claim of professional years I do not have.</li>
            <li>My evaluation sets are small. QueryLens uses 60 questions on one database, and RetryGuard uses ten seeded runs per policy in a simulator.</li>
            <li>Team results are team results. Where my own share is not documented, I say so.</li>
            <li>Being selected, accepted or offered a place is not the same as winning or completing.</li>
          </ul>
        </aside>
      </section>

      <section className="section" id="failure-modes">
        <div className="section-heading">
          <span className="eyebrow">Failure modes</span>
          <h2>Most AI features fail quietly.</h2>
          <p>
            Two examples from the catalogue. Both are failures that throw
            <br />
            no exception and produce no warning.
          </p>
        </div>
        <div className="failure-grid">
          <article>
            <h3>Silent tool failure</h3>
            <p>
              A tool wrapper catches an exception and returns an empty result. The
              agent reports "there are no open orders". In the trace, that is identical
              to a genuine empty result, so trace analysis alone cannot find it.
            </p>
            <p>
              Detected by: Canary calls with known answers, auditing of negative claims,
              and exception instrumentation inside the wrapper, so the layer that knows
              the truth is the layer that reports it.
            </p>
          </article>
          <article>
            <h3>Citation drift</h3>
            <p>
              Retrieval returns a valid source, but the answer cites the wrong
              passage from it. The citation looks correct at a glance because the
              document is genuinely relevant.
            </p>
            <p>
              Detected by: Checking every claim against the specific span it cites, rather
              than against the document as a whole.
            </p>
          </article>
        </div>
        <a className="text-link evidence-catalog-link" href="https://github.com/faraz-369/rag-agent-failure-catalog">
          See all ten failure modes with reproduction code
        </a>
      </section>

      <section className="section" id="contact">
        <div className="section-heading">
          <span className="eyebrow">Contact</span>
          <h2>If you want to check any of this, start here.</h2>
          <p>
            The repositories are public and the tests run offline.
            <br />
            If something does not hold up, tell me. That is the point of the page.
          </p>
        </div>
        <div className="evidence-contact-links">
          <a className="button button-primary" href="mailto:faraz.outreach8@gmail.com">Email</a>
          <a className="button button-ghost" href="https://github.com/faraz-369">GitHub</a>
        </div>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
