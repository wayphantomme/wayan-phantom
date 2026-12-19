"use client";

import { useId, useState } from "react";

export default function FaqList({
  items,
  initial = 0,
}: {
  items: { q: string; a: string }[];
  initial?: number | null;
}) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(initial);

  return (
    <div className="lp-faq">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.q} className="lp-faq-item">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span>{item.q}</span>
                <svg className="lp-faq-chevron" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              className={`lp-faq-panel${expanded ? " is-open" : ""}`}
              role="region"
              aria-labelledby={buttonId}
              hidden={!expanded}
            >
              <div className="lp-faq-panel-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
