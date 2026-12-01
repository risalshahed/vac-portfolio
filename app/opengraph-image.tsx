import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { brandColors } from "@/lib/brand";
import { defaultOgImage } from "@/lib/seo";

export const alt = defaultOgImage.alt;
export const size = {
  width: defaultOgImage.width,
  height: defaultOgImage.height,
};
export const contentType = "image/png";

const OpengraphImage = () => {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: brandColors.navy,
        color: brandColors.white,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 18,
            backgroundColor: brandColors.white,
            color: brandColors.navy,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          {site.shortName}
        </div>
        <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <div
          style={{
            width: 120,
            height: 8,
            borderRadius: 4,
            backgroundColor: brandColors.primary,
          }}
        />
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            // Narrow enough that the break never splits "back-office".
            maxWidth: 860,
          }}
        >
          {site.tagline}
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 28, opacity: 0.75 }}>
        {new URL(site.url).host}
      </div>
    </div>,
    size,
  );
};

export default OpengraphImage;
