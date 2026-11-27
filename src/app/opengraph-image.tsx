import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ogImage, siteConfig } from "@/config/site";

export const alt = ogImage.alt;
export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/png";

const assetsDir = join(process.cwd(), "src/assets/images");

async function toDataUri(file: string, mime: string) {
  const data = await readFile(join(assetsDir, file));
  return `data:${mime};base64,${data.toString("base64")}`;
}

// Read at module level so the image is generated once at build time, not per request.
const [photo, logo] = await Promise.all([
  toDataUri("home/hero.jpg", "image/jpeg"),
  toDataUri("brand/logo-mark.svg", "image/svg+xml"),
]);

/** Default social share image: hero photo, darkened, with the logo and brand line. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ position: "relative", display: "flex", width: "100%", height: "100%" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
      <img
        src={photo}
        alt=""
        width={1200}
        height={630}
        style={{ position: "absolute", inset: 0, objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.25) 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
          <img src={logo} alt="" width={96} height={96} />
          <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: 4 }}>{siteConfig.name}</span>
        </div>
        <div style={{ marginTop: 36, fontSize: 40, lineHeight: 1.3, maxWidth: 760 }}>
          Psychiatric care in a safe, comfortable and warm environment.
        </div>
        <div
          style={{
            marginTop: 40,
            width: 220,
            height: 6,
            borderRadius: 3,
            backgroundImage: "linear-gradient(90deg, #c59231, #fdf48b, #c59231)",
          }}
        />
      </div>
    </div>,
    size,
  );
}
