"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "./profile";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "Recognition", href: "/#recognition" },
  { label: "Evidence", href: "/evidence" },
  { label: "Contact", href: "/#contact" }
];

export function Brand() {
  return (
    <Link className="brand" href="/#home">
      {profile.name}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="topbar">
      <Brand />
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close navigation" : "Open navigation"}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="site-nav" className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
        {links.map((item) => <Link key={item.label} href={item.href} onClick={close}>{item.label}</Link>)}
        <a className="nav-cta" href={`mailto:${profile.email}`} onClick={close}>Let&apos;s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <Brand />
      <span>{profile.title}. © {new Date().getFullYear()}</span>
      <a href="#home" className="back-top">Back to top</a>
    </footer>
  );
}
