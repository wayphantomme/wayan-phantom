"use client";

import { useState } from "react";
import { services } from "../data/site";
import ServiceIcon from "./ServiceIcon";

export default function MobileServiceList() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="lp-service-accordion">
      {services.map((service) => {
        const expanded = open === service.id;
        const panelId = `service-panel-${service.id}`;
        return (
          <div key={service.id} className="lp-service-row">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : service.id)}
              >
                <ServiceIcon id={service.id} />
                <span className="lp-service-copy">
                  <strong>{service.title}</strong>
                  <span className="lp-service-cue">{service.includes.join(" · ")}</span>
                </span>
                <svg className="lp-service-chevron" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path
                    d="M4.5 7l4.5 4.5L13.5 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </h3>
            <div id={panelId} hidden={!expanded}>
              <p>{service.includes.join(" · ")}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
