import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

// PNG share image for link previews (LinkedIn, Slack, X and iMessage
// don't display SVG). Rendered once at build time.
export const alt = portfolio.seo.siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#F8F7F4",
          borderLeft: "16px solid #2D5A4A",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700, color: "#1A1A1A" }}>
          {portfolio.hero.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 38, color: "#5C5C5C" }}>
          Full Stack Software Engineer
        </div>
        <div style={{ marginTop: 40, fontSize: 28, color: "#2D5A4A" }}>
          Spring Boot · AWS · Kubernetes · RAG &amp; LLM systems
        </div>
      </div>
    ),
    size
  );
}
