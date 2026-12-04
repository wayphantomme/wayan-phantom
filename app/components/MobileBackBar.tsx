"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function MobileBackBar({
  href,
  label,
  toc = false,
}: {
  href: string;
  label: string;
  toc?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("toc-open", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".blog-toc a")) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  useEffect(() => () => document.body.classList.remove("toc-open"), []);

  return (
    <div className="mobile-back-bar">
      <Link href={href}>{label}</Link>
      {toc ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls="on-this-page"
          onClick={() => setOpen((value) => !value)}
        >
          On this page
        </button>
      ) : null}
    </div>
  );
}
