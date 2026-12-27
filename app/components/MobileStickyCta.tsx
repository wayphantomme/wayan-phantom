"use client";

import { useEffect, useState } from "react";
import { site } from "../data/site";

export default function MobileStickyCta() {
  const [narrow, setNarrow] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll(
      "#contact, .lp-contact, .site-footer-cta, .site-footer-bottom, .site-footer-socials, .lp-hero .lp-cta-row"
    );
    if (!nodes.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setBlocked(visible.size > 0);
      },
      { threshold: [0, 0.15, 0.35, 0.7, 1], rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const read = () => {
      setNavOpen(document.body.classList.contains("nav-open"));
      setChatOpen(document.body.classList.contains("chat-open"));
    };
    const observer = new MutationObserver(read);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    read();
    return () => observer.disconnect();
  }, []);

  const show = narrow && !blocked && !navOpen && !chatOpen;

  useEffect(() => {
    document.body.classList.toggle("has-sticky-cta", show);
    return () => document.body.classList.remove("has-sticky-cta");
  }, [show]);

  return (
    <div className={`mobile-sticky-cta${show ? " is-on" : ""}`}>
      <a
        className="lp-btn"
        href={site.ctaPrimary.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {site.ctaPrimary.label}
      </a>
    </div>
  );
}
