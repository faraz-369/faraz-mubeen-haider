import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { statusLabels, type EvidenceItem, type EvidenceStatus } from "@/app/evidence/repository";

export function StatusBadge({ status }: { status: EvidenceStatus }) {
  return <span className={`evidence-status evidence-status-${status}`} title={statusLabels[status].meaning}>{statusLabels[status].label}</span>;
}

/** Card for one evidence item: visual, organiser, claim, status and links. */
export function EvidenceCard({ item, detailed = false }: { item: EvidenceItem; detailed?: boolean }) {
  return (
    <article className="proof-card">
      {item.image && !detailed && (
        <div className={item.image.fit === "contain" ? "proof-media proof-media-contain" : "proof-media"}>
          <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 390px" />
        </div>
      )}
      <div className="proof-body">
        <StatusBadge status={item.status} />
        <h3>{item.title}</h3>
        <p className="proof-org">{item.organisation} · {item.date}</p>
        <p>{item.summary}</p>
        {detailed ? (
          <dl>
            <dt>My part</dt><dd>{item.contribution}</dd>
            <dt>What supports it</dt><dd>{item.basis}</dd>
            <dt>Shows</dt><dd>{item.capability}</dd>
          </dl>
        ) : <p className="proof-capability">{item.capability}</p>}
        <div className="proof-links">
          {item.story && <Link href={item.story} aria-label={`Full story: ${item.title}`}>Full story</Link>}
          {item.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`${link.label}: ${item.title}`}>{link.label} <ArrowUpRight size={13} /></a>)}
        </div>
      </div>
    </article>
  );
}
