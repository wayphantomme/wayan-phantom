export default function ServiceIcon({ id }: { id: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  return (
    <span className="lp-service-icon">
      {id === "lead-crm" ? (
        <svg {...common}>
          <path d="M4 7h16M4 12h10M4 17h7" />
          <path d="M16 14l4 3-4 3" />
        </svg>
      ) : id === "briefing" ? (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l3 2" />
        </svg>
      ) : id === "content" ? (
        <svg {...common}>
          <path d="M6 4h9l3 3v13H6z" />
          <path d="M15 4v3h3M8 12h8M8 16h5" />
        </svg>
      ) : id === "rag" ? (
        <svg {...common}>
          <path d="M5 6h14v9H8l-3 3z" />
        </svg>
      ) : id === "care" ? (
        <svg {...common}>
          <path d="M12 4l7 3v5c0 4.5-3 7-7 8-4-1-7-3.5-7-8V7z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ) : (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" />
          <path d="M16 16l4 4" />
        </svg>
      )}
    </span>
  );
}
