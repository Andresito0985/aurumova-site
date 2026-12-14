import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Image metadata exported per Next 16 opengraph-image convention.
// Next.js automatically injects <meta property="og:image"> + width/height/type/alt.
export const alt =
  "Aurum Nova Wellness Clinic - Seguimiento y optimización clínica en Arecibo";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Node runtime so we can readFile the logo from the filesystem at build time.
// Default behavior is static optimization (PNG cached + cooked at build).
export const runtime = "nodejs";

export default async function OpenGraphImage() {
  // Load the official transparent logo as base64 — embedded directly in
  // the generated PNG, no runtime fetch.
  const logoData = await readFile(
    join(process.cwd(), "public", "brand", "aurum-nova-logo-transparent-4096.png"),
    "base64",
  );
  const logoSrc = `data:image/png;base64,${logoData}`;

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
          background: "#F7F5F0",
          position: "relative",
        }}
      >
        {/* Thin champagne inset frame */}
        <div
          style={{
            position: "absolute",
            top: 32,
            left: 32,
            right: 32,
            bottom: 32,
            border: "1px solid #E6E0D5",
            borderRadius: 6,
            display: "flex",
          }}
        />

        {/* Top horizontal accent line — fades in from both sides */}
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 80,
            right: 80,
            height: 1,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.55) 50%, transparent 100%)",
            display: "flex",
          }}
        />

        {/* Bottom horizontal accent line */}
        <div
          style={{
            position: "absolute",
            bottom: 70,
            left: 80,
            right: 80,
            height: 1,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.55) 50%, transparent 100%)",
            display: "flex",
          }}
        />

        {/* Official logo */}
        <img
          src={logoSrc}
          alt=""
          width={190}
          height={190}
          style={{
            objectFit: "contain",
            marginBottom: 30,
          }}
        />

        {/* Headline */}
        <div
          style={{
            fontSize: 58,
            fontWeight: 700,
            color: "#171717",
            letterSpacing: 0,
            textAlign: "center",
            lineHeight: 1.02,
            marginBottom: 24,
            display: "flex",
          }}
        >
          Aurum Nova Wellness Clinic
        </div>

        {/* Decorative gold rule */}
        <div
          style={{
            width: 64,
            height: 1,
            background: "#C9A84C",
            marginBottom: 24,
            display: "flex",
          }}
        />

        {/* Tagline */}
        <div
          style={{
            fontSize: 22,
            color: "#E2C97E",
            letterSpacing: 2,
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: 16,
            display: "flex",
          }}
        >
          Seguimiento y optimización clínica
        </div>

        <div
          style={{
            fontSize: 22,
            color: "#68645D",
            letterSpacing: 0,
            fontWeight: 400,
            display: "flex",
          }}
        >
          El cuidado no termina en la consulta. Arecibo, Puerto Rico.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
