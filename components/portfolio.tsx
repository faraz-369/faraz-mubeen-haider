import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { ARCANA, evidenceById, hackathonSubmissions, LABLAB_PROFILE, LEARNER_POST, RECOMMENDATIONS } from "@/app/evidence/repository";
import { stories } from "@/app/experience/data";
import { projects } from "@/app/projects/data";
import { EvidenceCard, StatusBadge } from "./evidence-card";
import { profile } from "./profile";
import { SiteFooter, SiteHeader } from "./site-chrome";

const selectedWork: { slug: string; evidenceId?: string; result: string }[] = [
  { slug: "querylens", result: "53 of 60 test questions answered correctly, including 27 of 30 it was never tuned on. My own measurement, on one database." },
  { slug: "retryguard", result: "Where a payment had already gone through, blind retry charged twice in 10 of 10 simulated runs. State-aware recovery never did." },
  { slug: "rag-agent-failure-catalog", evidenceId: "rag-catalog", result: "52 automated tests across ten failure modes. They run offline, so anyone can repeat them." },
  { slug: "portfoliopulse", result: "Tenant rules backed by database constraints, six versioned migrations and an audit record for each state change. Synthetic data." }
];

const alsoBuilt = [
  { name: "AgentFault Lab", description: "The earlier research harness behind RetryGuard, with a 45-run simulated baseline.", href: "https://github.com/faraz-369/agentfault-lab-Web" },
  { name: "SQLSense", description: "The earlier version of QueryLens, built around a deterministic SQL guard.", href: "https://github.com/faraz-369/sqlsense" },
  { name: "Data Quality Pipeline", description: "Flags missing values, duplicates and anomalies in CSV files.", href: "https://github.com/faraz-369/data-quality-pipeline" },
  { name: "HireMind-AI", description: "Compares a job description with a resume and suggests interview preparation.", href: "https://github.com/faraz-369/HireMind-AI" }
];

const principles = [
  { title: "Treat model output as untrusted", text: "QueryLens rebuilds every query from a checked syntax tree. The model's own text is never executed.", href: "/projects/querylens" },
  { title: "Test the recovery, not only the success", text: "RetryGuard judges a run by the rules it broke, because a finished task can still have charged someone twice.", href: "/projects/retryguard" },
  { title: "Put the controls in the data layer", text: "PortfolioPulse uses database constraints to reject records that mix two organisations, on top of the access checks in the code.", href: "/projects/portfoliopulse" },
  { title: "Publish the limits with the number", text: "Each project page says what its results do not show. I use AI coding tools, and I own the design, review and testing.", href: "/evidence#limits" }
];

const roles = ["techloset", "muster-broker-copilot", "1337-ventures-backend", "nic-data-engineering"];
const recognition = ["code-in-place", "calico", "cs50", "alibaba", "github"];

// Excerpts are word for word. The two 2025 learners are unnamed because their names are covered in the source post.
const recommendations = [
  {
    title: "Teaching beginners",
    context: "In 2026 I led a Code in Place section for people writing their first Python programs. Roua describes how it felt from the other side.",
    quote: "He has this great ability to make coding feel less intimidating, creating an environment where no question felt too small.",
    name: "Roua Lazrag", role: "Student in industrial computing and embedded systems", date: "June 2026",
    href: "/experience/stanford-code-in-place", link: "The teaching story"
  },
  {
    title: "Building under a deadline",
    context: "Vaea and I were teammates on Arcana Space Agent, built for a lablab.ai hackathon. This is how Vaea describes my part in it.",
    quote: "He expertly worked with APIs and played a pivotal role in implementing the AI assistant within the given timeframe, demonstrating his technical expertise and problem-solving skills.",
    name: "Vaea Garrido", role: "Freelance graphic designer and web developer", date: "February 2025",
    href: ARCANA, link: "The project"
  },
  {
    title: "Making room for questions",
    context: "2025 was my first year as a section leader. One learner describes what the sessions were like.",
    quote: "Faraz created an engaging learning environment where thoughtful questions were encouraged and students felt supported.",
    name: "Learner, Code in Place 2025", role: "Name withheld", date: "May 2025",
    href: LEARNER_POST, link: "The original post"
  },
  {
    title: "Keeping the basics clear",
    context: "The same course ran from first steps to lists and dictionaries in six sessions. Another learner describes the pace.",
    quote: "His teaching style made it easy to grasp the fundamentals of Python. The classes were always direct and easy to follow.",
    name: "Learner, Code in Place 2025", role: "Name withheld", date: "May 2025",
    href: LEARNER_POST, link: "The original post"
  }
];

const skills = [
  { group: "Backend", items: ["Python", "FastAPI", "REST APIs", "SQL", "PostgreSQL", "SQLAlchemy", "Alembic", "Pandas"] },
  { group: "Applied AI", items: ["LLM applications", "RAG", "Embeddings", "FAISS", "Tool calling", "Structured outputs", "LangChain", "LangGraph", "CrewAI", "CAMEL"] },
  { group: "Reliability", items: ["Pytest", "Golden-set evaluation", "Fault injection", "Invariant checks", "Failure analysis"] },
  { group: "Delivery", items: ["Docker", "Git", "GitHub Actions", "Gradio", "Hugging Face", "Ollama", "TypeScript"] },
  { group: "Learning now", items: ["PyTorch internals", "CUDA", "Triton", "Inference serving"] }
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ProjectMedia({ id }: { id: string }) {
  const image = evidenceById(id).image;
  return image ? <div className="work-media"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 560px" /></div> : null;
}

export default function Portfolio() {
  const safelite = evidenceById("safelite");
  const billbachao = evidenceById("billbachao");
  const samajh = evidenceById("samajh");

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-role">{profile.title}</p>
              <h1>Engineering AI systems beyond the demo.</h1>
              <p className="hero-subtitle">I build Python, FastAPI and PostgreSQL backends for AI products, then test how they fail and recover.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">See my work <ArrowDown size={17} /></a>
                <a className="button button-ghost" href={`mailto:${profile.email}`}><Mail size={16} /> Let&apos;s talk</a>
              </div>
              <p className="hero-proof">Two live apps, public code and saved test results. <Link href="/evidence">Check the evidence</Link></p>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              </div>
            </div>
            <div className="portrait-frame">
              <Image src="/images/portrait.webp" alt="Portrait of Faraz Mubeen Haider" fill priority sizes="(max-width: 760px) 340px, 380px" className="portrait" />
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <SectionHeading eyebrow="Selected work" title="Four projects, each with a result you can check." />
          <div className="work-grid">
            {selectedWork.map(({ slug, evidenceId, result }) => {
              const project = projects.find((item) => item.slug === slug)!;
              return (
                <article className="work-card" key={slug}>
                  <ProjectMedia id={evidenceId ?? slug} />
                  <div className="work-body">
                    <span className="work-type">{project.type}</span>
                    <h3><Link href={`/projects/${slug}`}>{project.name}</Link></h3>
                    <p>{project.summary}</p>
                    <p className="work-result">{result}</p>
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    <div className="proof-links">
                      <Link href={`/projects/${slug}`} aria-label={`How ${project.name} works`}>How it works</Link>
                      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live app`}>Live app <ArrowUpRight size={13} /></a>}
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} code`}>Code <ArrowUpRight size={13} /></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <h3 className="sub-heading">Also built</h3>
          <ul className="experiments-list">
            {alsoBuilt.map((item) => (
              <li key={item.name}><strong>{item.name}</strong><span>{item.description}</span><a href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.name} code`}>Code <ArrowUpRight size={13} /></a></li>
            ))}
          </ul>
        </section>

        <section className="section" id="engineering">
          <SectionHeading eyebrow="How I engineer" title="Plan for the failure first." text="Four habits, and the project where you can see each one." />
          <div className="principle-grid">
            {principles.map((item) => (
              <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p><Link className="text-link" href={item.href} aria-label={`See an example: ${item.title}`}>See the example</Link></article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <SectionHeading eyebrow="Experience" title="Where I have worked." />
          <div className="timeline">
            {roles.map((slug) => {
              const role = stories.find((item) => item.slug === slug)!;
              return (
                <article className="timeline-item" key={slug}>
                  <div className="timeline-period">{role.period}</div>
                  <div className="timeline-main">
                    <h3><Link href={`/experience/${slug}`}>{role.title}</Link></h3>
                    <p className="timeline-org">{role.organisation}{role.location ? ` · ${role.location}` : ""}</p>
                    <p>{role.headline}</p>
                    <ul>{role.contribution.slice(0, 3).map((point) => <li key={point}>{point}</li>)}</ul>
                    <Link className="text-link" href={`/experience/${slug}`} aria-label={`Story and evidence: ${role.organisation}`}>Story and evidence</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section" id="research">
          <SectionHeading eyebrow="Research and product" title="Working toward AI that ordinary Pakistanis can use and trust." text="One product for electricity bills, and two separate projects on what any such product needs: understanding the message, and testing honestly." />
          <article className="research-lead">
            <a className="research-lead-media" href="/proof/bicon-numl.jpg" target="_blank" rel="noreferrer" aria-label="Open the university announcement at full size">
              <Image src="/proof/bicon-numl.jpg" alt={billbachao.image?.alt ?? ""} width={1122} height={1402} sizes="(max-width: 760px) 100vw, 400px" />
            </a>
            <div className="research-lead-body">
              <p className="research-step">The product</p>
              <StatusBadge status={billbachao.status} />
              <h3>BillBachao: what am I paying for?</h3>
              <p className="proof-org">Final-year project, three named authors · {billbachao.date}</p>
              <p>An electricity bill in Pakistan lists many separate charges, and they are hard to make sense of. I designed and built an assistant to explain each one on WhatsApp, an app people already have. Three of us are named on the thesis; the design and build were my work.</p>
              <p>It was selected for BICON-NUML Cohort 10. That is not a launch, and I have no user numbers to report.</p>
              <div className="proof-links">
                <Link href="/experience/bicon-billbachao">Full story</Link>
                {billbachao.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={13} /></a>)}
              </div>
            </div>
          </article>
          <div className="research-grid">
            <article className="research-card">
              <p className="research-step">The research question</p>
              <StatusBadge status={samajh.status} />
              <h3>Samajh: does it understand the message?</h3>
              <p className="proof-org">Sole author, with AI assistance · {samajh.date}</p>
              <div className="spellings">
                <p lang="ur-Latn">bijli ka bill ada mat karo, sirf aakhri tareekh bata do</p>
                <p lang="ur-Latn">bijli kaa bill adaa mat karu, sirf akhri taarikh bata do</p>
                <span>Same request: “Do not pay the electricity bill, only tell me the due date.”</span>
              </div>
              <p>A helper like BillBachao has to read Roman Urdu, which has no fixed spelling. Samajh is a separate project that studies this with 60 requests in 299 spellings. Its rule-based reader got all 149 messages right in a first test on 30 requests set aside for it. That test is small, and no AI model has been tested yet.</p>
              <div className="proof-links">{samajh.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`Samajh: ${link.label.toLowerCase()}`}>{link.label} <ArrowUpRight size={13} /></a>)}</div>
            </article>
            <article className="research-card">
              <p className="research-step">The lesson on testing</p>
              <StatusBadge status={safelite.status} />
              <h3>SafeLite: is the plan wrong, or the controller?</h3>
              <p className="proof-org">Self-published paper, sole author, with AI assistance · {safelite.date}</p>
              <dl className="research-figures">
                <div><dt>With a working controller</dt><dd>50–100%</dd></div>
                <div><dt>With my first controller</dt><dd>0%</dd></div>
              </dl>
              <p>Four AI models planned three simulated robot tasks. The figures show how many runs each model completed. Version 1 reported 0% without a real test: its program had crashed and saved every run as a failure. This corrected version explains the error and shares all the data. It has not been peer reviewed.</p>
              <div className="proof-links">{safelite.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`SafeLite ${link.label.toLowerCase()}`}>{link.label} <ArrowUpRight size={13} /></a>)}</div>
            </article>
          </div>
        </section>

        <section className="section" id="recognition">
          <SectionHeading eyebrow="Recognition" title="Teaching, contests and steady work." text="Each card says what was achieved, by whom, and how far it can be checked." />
          <div className="proof-grid proof-grid-two">{recognition.map((id) => <EvidenceCard key={id} item={evidenceById(id)} />)}</div>
        </section>

        <section className="section" id="hackathons">
          <SectionHeading eyebrow="Hackathons" title="17 events, 12 team submissions." text="Short team builds. I list them as submissions, not awards." />
          <div className="proof-grid proof-grid-two">
            <EvidenceCard item={evidenceById("granite")} />
            <EvidenceCard item={evidenceById("soc")} />
          </div>
          <h3 className="sub-heading">Other submissions</h3>
          <ul className="hackathon-list">
            {hackathonSubmissions.map((item) => <li key={item.href}><a href={item.href} target="_blank" rel="noreferrer">{item.title}</a><span>{item.event}</span></li>)}
          </ul>
          <a className="text-link" href={LABLAB_PROFILE} target="_blank" rel="noreferrer">Full public record <ArrowUpRight size={14} /></a>
        </section>

        <section className="section" id="recommendations">
          <SectionHeading eyebrow="Recommendations" title="What it is like to work with me." text="Three learners and a teammate, in their own words." />
          <div className="quote-grid">
            {recommendations.map((item) => (
              <figure className="quote-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.context}</p>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption><strong>{item.name}</strong><span>{item.role}</span><span>{item.date}</span></figcaption>
                {item.href.startsWith("/") ? <Link className="text-link" href={item.href}>{item.link}</Link> : <a className="text-link" href={item.href} target="_blank" rel="noreferrer">{item.link} <ArrowUpRight size={14} /></a>}
              </figure>
            ))}
          </div>
          <a className="text-link quote-source" href={RECOMMENDATIONS} target="_blank" rel="noreferrer">Read Roua’s and Vaea’s in full on LinkedIn <ArrowUpRight size={14} /></a>
        </section>

        <section className="section" id="skills">
          <SectionHeading eyebrow="Skills and education" title="What I work with." />
          <dl className="toolkit-content">
            {skills.map((row) => <div className="toolkit-row" key={row.group}><dt>{row.group}</dt><dd>{row.items.join(", ")}</dd></div>)}
            <div className="toolkit-row"><dt>Education</dt><dd><strong>BS Software Engineering</strong>, National University of Modern Languages (NUML), Faisalabad. 2022 to 2026</dd></div>
          </dl>
          <p className="training-note">Further training: Complete MLOps Bootcamp (Udemy, 2026) and acceptance into the Aspire Leaders Program (2025). <Link href="/evidence#library">See the records</Link></p>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <h2>Building an AI product that has to be dependable?</h2>
            <p>I am based in Faisalabad, Pakistan, and open to remote backend and applied AI engineering roles.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>Email me <Mail size={16} /></a>
              <a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            </div>
            <div className="contact-email">{profile.email}</div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
