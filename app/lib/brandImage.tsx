import { ImageResponse } from "next/og";
import { WP_BADGE } from "./wpBadge";

export const brandImageSize = { width: 1200, height: 630 };
export const brandImageContentType = "image/png";
export const brandImageAlt = "Wayan Phantom Megaditha, AI Automation Developer in Bali";

export function BrandImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#f5f5f7",
          color: "#1d1d1f",
          padding: "72px 88px",
        }}
      >
        <svg width="112" height="112" viewBox={WP_BADGE.viewBox}>
          <rect width="32" height="32" rx={WP_BADGE.rx} fill={WP_BADGE.background} />
          <path fill={WP_BADGE.foreground} fillRule="evenodd" d={WP_BADGE.w} />
          <path fill={WP_BADGE.foreground} fillRule="evenodd" d={WP_BADGE.p} />
        </svg>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.05,
          }}
        >
          Wayan Phantom Megaditha
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 32,
            fontWeight: 500,
            color: "#515154",
          }}
        >
          AI Automation Developer in Bali
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 24,
            color: "#6e6e73",
            letterSpacing: "0.04em",
          }}
        >
          n8n · Make · Zapier · AI agents
        </div>
      </div>
    ),
    brandImageSize
  );
}
