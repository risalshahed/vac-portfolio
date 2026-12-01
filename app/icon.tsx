import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { brandColors } from "@/lib/brand";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// "V" on navy with a primary-colour bar: the header's VAC mark, simplified to stay legible at 16px.
const Icon = () => {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 7,
        backgroundColor: brandColors.navy,
        color: brandColors.white,
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1 }}>
        {site.shortName.charAt(0)}
      </div>
      <div
        style={{
          width: 14,
          height: 3,
          marginTop: 2,
          borderRadius: 2,
          backgroundColor: brandColors.primary,
        }}
      />
    </div>,
    size,
  );
};

export default Icon;
