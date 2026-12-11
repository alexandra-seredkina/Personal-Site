import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — Application Security Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["Web & API Pentesting", "DevSecOps", "Secure Code Review", "TryHackMe Top 2%"];

// Latin-only copy keeps the image independent of web-font loading.
export default async function OpengraphImage() {
  const heroBuffer = await readFile(path.join(process.cwd(), "assets/brand/og-hero.png"));
  const heroSrc = `data:image/png;base64,${heroBuffer.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#06070b",
        backgroundImage:
          "radial-gradient(circle at 82% 45%, rgba(255, 51, 88, 0.34) 0%, rgba(120, 14, 38, 0.16) 36%, rgba(6, 7, 11, 0) 68%), radial-gradient(circle at 12% 10%, rgba(255, 51, 88, 0.18) 0%, rgba(6, 7, 11, 0) 50%)",
        color: "#eef0f7",
        fontFamily: "monospace",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 24,
          right: 24,
          bottom: 24,
          borderRadius: 28,
          border: "1px solid rgba(255, 255, 255, 0.1)",
          display: "flex",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "780px",
          height: "100%",
          padding: "64px 0 64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              backgroundColor: "#ff3358",
            }}
          />
          <div style={{ fontSize: 24, color: "#ff3358", fontWeight: 700 }}>seredkina.dev</div>
          <div style={{ fontSize: 22, color: "#687089" }}>{"// $ whoami"}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#ff5c7a",
              marginTop: 18,
              fontWeight: 700,
            }}
          >
            Application Security Engineer
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: 28,
            }}
          >
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  fontSize: 20,
                  color: "#d4d8e8",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 51, 88, 0.35)",
                  borderRadius: "999px",
                  padding: "8px 18px",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: 20,
            color: "#8d93a8",
          }}
        >
          <div>Security Blog & Write-ups</div>
          <div style={{ color: "#ff3358" }}>·</div>
          <div>EN / RU / DE</div>
        </div>
      </div>

      {/* biome-ignore lint/performance/noImgElement: next/og Satori renders raw <img>, not next/image */}
      <img
        src={heroSrc}
        alt=""
        width={342}
        height={630}
        style={{
          position: "absolute",
          right: 52,
          bottom: -14,
        }}
      />
    </div>,
    size,
  );
}
