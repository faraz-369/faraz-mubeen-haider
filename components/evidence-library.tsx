"use client";

import { useState } from "react";
import { evidenceItems, type EvidenceCategory } from "@/app/evidence/repository";
import { EvidenceCard } from "./evidence-card";

const categories: EvidenceCategory[] = ["Projects", "Research", "Experience", "Teaching", "Competitions", "Training"];

export function EvidenceLibrary() {
  const [filter, setFilter] = useState<"All" | EvidenceCategory>("All");
  const shown = evidenceItems.filter((item) => filter === "All" || item.category === filter);
  return (
    <>
      <div className="library-bar">
        <div className="filter-list" role="group" aria-label="Filter evidence by category">
          {(["All", ...categories] as const).map((name) => (
            <button key={name} type="button" className={filter === name ? "filter active" : "filter"} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <span aria-live="polite">{shown.length} {shown.length === 1 ? "item" : "items"}</span>
      </div>
      <div className="proof-grid">{shown.map((item) => <EvidenceCard key={item.id} item={item} detailed />)}</div>
    </>
  );
}
