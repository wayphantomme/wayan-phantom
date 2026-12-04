import { ImageResponse } from "next/og";
import { getPost } from "../data/posts";
import { blogCoverModel } from "./blogCover";

export const coverSize = { width: 1200, height: 630 };
export const coverContentType = "image/png";

export function blogCoverResponse(slug: string) {
  const post = getPost(slug);
  if (!post) return new Response("Not found", { status: 404 });

  if (post.cover) {
    return new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%" }}>
          {/* next/og ImageResponse only accepts a raw img, not next/image. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt=""
            width={1200}
            height={630}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ),
      coverSize
    );
  }

  const model = blogCoverModel(post);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: model.background,
          padding: "72px 88px",
          textAlign: "center",
        }}
      >
        {model.kicker ? (
          <div
            style={{
              display: "flex",
              width: "980px",
              justifyContent: "center",
              color: "#515154",
              fontSize: 24,
              lineHeight: 1.4,
              marginBottom: 28,
            }}
          >
            {model.kicker}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            width: "980px",
            justifyContent: "center",
            color: "#1d1d1f",
            fontSize: 60,
            fontWeight: 600,
            lineHeight: 1.2,
          }}
        >
          {model.title}
        </div>
        <div
          style={{
            display: "flex",
            color: "#515154",
            fontSize: 22,
            marginTop: 40,
            letterSpacing: "0.08em",
          }}
        >
          {model.wordmark}
        </div>
      </div>
    ),
    coverSize
  );
}
