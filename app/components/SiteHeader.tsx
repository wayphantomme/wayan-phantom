"use client";

import Link from "next/link";
import { links } from "../data/site";

const NAV = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "Certificates", href: "/certificates" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  return (
    <header className="lp-header">
      <Link href="/" className="lp-brand">
        <span className="lp-brand-text">
          <strong>Wayan Phantom</strong>
          <span>AI Automation</span>
        </span>
      </Link>
      <nav className="lp-nav" aria-label="Primary">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <a
        className="lp-btn lp-btn-sm"
        href={links.calendly}
        target="_blank"
        rel="noopener noreferrer"
      >
        Book a call
      </a>
    </header>
  );
}
