"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { site, links } from "../data/site";

const footerLinks = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "Certificates", href: "/certificates" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const socials = [
  { label: "LinkedIn", href: links.linkedin, icon: "in" },
  { label: "Upwork", href: links.upwork, icon: "up" },
  { label: "n8n", href: links.n8n, icon: "n8" },
  { label: "GitHub", href: links.github, icon: "gh" },
  { label: "Instagram", href: links.instagram, icon: "ig" },
  { label: "YouTube", href: links.youtube, icon: "yt" },
] as const;

function SocialIcon({ type }: { type: (typeof socials)[number]["icon"] }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
  };
  switch (type) {
    case "in":
      return (
        <svg {...common}>
          <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.8 2.67 4.8 6.15V23h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.5V23h-4V8.5z" />
        </svg>
      );
    case "gh":
      return (
        <svg {...common}>
          <path
            fillRule="evenodd"
            d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.58v-2.2c-3.34.72-4.04-1.4-4.04-1.4-.55-1.4-1.34-1.77-1.34-1.77-1.1-.74.08-.72.08-.72 1.22.09 1.86 1.26 1.86 1.26 1.08 1.85 2.84 1.32 3.53 1 .11-.78.42-1.32.76-1.62-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"
          />
        </svg>
      );
    case "ig":
      return (
        <svg {...common}>
          <path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85C2.42 3.9 3.94 2.36 7.2 2.21 8.42 2.16 8.8 2.15 12 2.15V2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-2.25.1-3.3 1.15-3.4 3.4-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.1 2.24 1.15 3.3 3.4 3.4 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c2.24-.1 3.3-1.16 3.4-3.4.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.1-2.25-1.16-3.3-3.4-3.4-1.24-.06-1.61-.07-4.76-.07zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8zm5.4-2.05a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z" />
        </svg>
      );
    case "yt":
      return (
        <svg {...common}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
        </svg>
      );
    case "up":
      return (
        <svg {...common}>
          <path d="M18.56 10.3c-1.4 0-2.54.9-3.04 2.2l.02-.1V3.5h-2.9v9.9c0 1.5-1.22 2.7-2.72 2.7S7.2 14.9 7.2 13.4V3.5H4.3v9.9c0 3.1 2.52 5.6 5.62 5.6 1.75 0 3.3-.8 4.3-2.05.7 1.25 2.05 2.05 3.6 2.05 2.55 0 4.6-2.1 4.6-4.7s-2.05-4-4.26-4z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      );
  }
}

export default function SiteFooter() {
  const reduce = useReducedMotion();
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const stagger = reduce
    ? {}
    : {
        initial: "hidden",
        whileInView: "show",
        viewport: { once: true, amount: 0.2 },
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        },
      };

  const item = reduce
    ? {}
    : {
        variants: {
          hidden: { opacity: 0, y: 16 },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
            },
          },
        },
      };

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <motion.div className="site-footer-cta" {...reveal}>
          <div>
            <h2>Ready to cut the manual work?</h2>
            <p>Book a short scoping call — map the process, then build what actually saves your week.</p>
          </div>
          <a
            className="site-footer-cta-btn"
            href={links.calendly}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call
          </a>
        </motion.div>

        <motion.div className="site-footer-main" {...stagger}>
          <motion.div className="site-footer-brand" {...item}>
            <Link href="/" className="site-footer-logo">
              <span className="site-footer-mark" aria-hidden>
                WP
              </span>
              <span>{site.shortName}</span>
            </Link>
            <p>
              AI Automation Specialist for founders. n8n, Make, Zapier and AI agents —
              lead intake, meeting follow-up, and reporting that runs on its own.
            </p>
          </motion.div>

          <motion.nav className="site-footer-cols" aria-label="Footer" {...item}>
            <div>
              <p className="site-footer-label">Explore</p>
              <ul>
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="site-footer-label">Connect</p>
              <ul>
                <li>
                  <a href={links.email}>Email</a>
                </li>
                <li>
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={links.calendly} target="_blank" rel="noopener noreferrer">
                    Calendly
                  </a>
                </li>
                <li>
                  <Link href="/llms.txt">llms.txt</Link>
                </li>
              </ul>
            </div>
          </motion.nav>
        </motion.div>

        <motion.div className="site-footer-bottom" {...reveal}>
          <p>
            © {new Date().getFullYear()} {site.shortName} · Bali (GMT+8)
          </p>
          <ul className="site-footer-socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="site-footer-social"
                >
                  <SocialIcon type={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </footer>
  );
}
