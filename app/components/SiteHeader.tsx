"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { links, site } from "../data/site";
import LogoMark from "./LogoMark";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Speaking", href: "/blog?category=speaking" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const MOBILE_NAV_MQ = "(max-width: 859px)";

function isCurrent(href: string, pathname: string, category: string | null) {
  if (href === "/blog?category=speaking") {
    return pathname === "/blog" && category === "speaking";
  }
  if (href === "/blog") {
    return (pathname === "/blog" || pathname.startsWith("/blog/")) && category !== "speaking";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const category = useSearchParams().get("category");
  return (
    <>
      {NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isCurrent(item.href, pathname, category) ? "page" : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

function StaticLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {NAV.map((item) => (
        <Link key={item.href} href={item.href} onClick={onNavigate}>
          {item.label}
        </Link>
      ))}
    </>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollLockY = useRef(0);
  const menuId = useId();

  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const mq = window.matchMedia(MOBILE_NAV_MQ);
    if (!mq.matches) return;

    scrollLockY.current = window.scrollY;
    const { body } = document;
    body.classList.add("nav-open");
    body.style.top = `-${scrollLockY.current}px`;

    const first = panelRef.current?.querySelector<HTMLElement>("a");
    const focusTimer = window.setTimeout(() => first?.focus(), 80);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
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

    const onMq = () => {
      if (!mq.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      body.classList.remove("nav-open");
      body.style.top = "";
      window.scrollTo(0, scrollLockY.current);
    };
  }, [open]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking || document.body.classList.contains("nav-open")) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 4);
        ticking = false;
      });
    };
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

  const closeMenu = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header
        className={`lp-header${scrolled ? " is-scrolled" : ""}${open ? " is-nav-open" : ""}`}
      >
        <div className="lp-header-bar">
          <Link href="/" className="lp-brand" aria-label="Wayan Phantom Megaditha, home">
            <span className="lp-brand-mark" aria-hidden="true">
              <LogoMark className="lp-brand-logo" />
            </span>
            <span className="lp-brand-text">{site.shortName}</span>
          </Link>
          <nav className="lp-nav" aria-label="Primary">
            <Suspense fallback={<StaticLinks />}>
              <NavLinks />
            </Suspense>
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
            className={`lp-menu-btn${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="lp-menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
        <div
          id={menuId}
          ref={panelRef}
          className={`lp-mobile-nav${open ? " is-open" : ""}`}
          aria-hidden={!open}
          inert={!open ? true : undefined}
        >
          <nav aria-label="Mobile">
            <Suspense fallback={<StaticLinks onNavigate={closeMenu} />}>
              <NavLinks onNavigate={closeMenu} />
            </Suspense>
            <a
              className="lp-btn lp-mobile-cta"
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              Book a call
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
