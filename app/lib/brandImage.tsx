import { ImageResponse } from "next/og";

export const brandImageSize = { width: 1200, height: 630 };
export const brandImageContentType = "image/png";
export const brandImageAlt = "Wayan Phantom Megaditha, AI Automation Specialist";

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
        <svg width="120" height="74" viewBox="0 0 52 32" fill="#1d1d1f">
          <path d="M1.2 2h5.2L12 21.2 17.6 2h5.3L28.5 21.2 34.1 2h5.2L30.2 30h-6.2l-4.7-16.2L14.6 30H8.4L1.2 2Z" />
          <path
            fillRule="evenodd"
            d="M40.4 2H48c3.1 0 5.1 2 5.1 4.9S51.1 11.8 48 11.8h-3.2V30h-4.4V2Zm4.4 3.4v2.9H48c1.1 0 1.8-.6 1.8-1.45S49.1 5.4 48 5.4h-3.2Z"
          />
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
          AI Automation Specialist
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
