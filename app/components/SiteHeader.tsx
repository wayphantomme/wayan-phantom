"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { links, site } from "../data/site";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Speaking", href: "/blog?category=speaking" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2.5 5h13M2.5 9h13M2.5 13h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const mq = window.matchMedia("(max-width: 767px)");
    const lock = () => document.body.classList.toggle("nav-open", mq.matches);
    lock();
    mq.addEventListener("change", lock);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !mq.matches || !panelRef.current) return;
      const items = [
        buttonRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a"),
      ].filter((item): item is HTMLElement => Boolean(item));
      if (items.length < 2) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("nav-open");
      mq.removeEventListener("change", lock);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 860px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className={`lp-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="lp-header-bar">
          <Link href="/" className="lp-brand">
            <span className="lp-brand-text">
              <strong>{site.shortName}</strong>
              <span>{site.role}</span>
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
            className="lp-btn lp-btn-sm lp-header-cta"
            href={links.calendly}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="lp-menu-btn"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        <div id={menuId} ref={panelRef} className="lp-mobile-nav" hidden={!open}>
          <nav aria-label="Mobile">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <a
              className="lp-btn"
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
