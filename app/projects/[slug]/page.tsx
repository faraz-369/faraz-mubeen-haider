import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Brand } from "@/components/site-chrome";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.name} | Faraz Mubeen Haider` : "Project not found",
    description: project?.summary
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="story-page">
      <header className="story-nav">
        <Brand />
        <Link className="story-back" href="/#work"><ArrowLeft size={15}/> Back to work</Link>
      </header>
      <section className="story-hero">
        <div className="story-hero-inner">
          <div className="story-eyebrow">{project.type}</div>
          <h1>{project.name}</h1>
          <p className="story-headline">{project.summary}</p>
          <div className="story-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </section>
      <div className="story-content">
        <aside className="story-aside">
          <span className="eyebrow">On this page</span>
          <a href="#problem">Problem</a><a href="#architecture">Architecture</a><a href="#decisions">Decisions</a><a href="#verification">Verification</a><a href="#limitations">Limitations</a>
        </aside>
        <article className="story-article">
          <section id="problem"><span className="story-number">Context</span><h2>The problem and intended users.</h2><p>{project.problem}</p><p style={{ marginTop: 14 }}><strong>Intended users:</strong> {project.users}</p><p style={{ marginTop: 14 }}><strong>My role:</strong> {project.role}</p></section>
          <section id="architecture"><span className="story-number">System architecture</span><h2>How the system is organised.</h2><ul>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section id="decisions"><span className="story-number">Engineering decisions</span><h2>Trade-offs made explicit.</h2><ul>{project.decisions.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section id="verification"><span className="story-number">Testing and evaluation</span><h2>How behaviour is checked.</h2><ul>{project.testing.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.images && <div className="project-figures">{project.images.map((image) => <figure key={image.src}><a href={image.src} target="_blank" rel="noreferrer"><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 760px) 100vw, 860px" /></a><figcaption>{image.caption}</figcaption></figure>)}</div>}
          </section>
          <section id="limitations"><span className="story-number">Limitations</span><h2>What this project does not establish.</h2><ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <div className="story-bottom">
            <a className="button button-ghost" href={project.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={15}/></a>
            {project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={15}/></a>}
            {project.video && <a className="button button-ghost" href={project.video} target="_blank" rel="noreferrer">Watch video <ArrowUpRight size={15}/></a>}
          </div>
        </article>
      </div>
    </main>
  );
}
