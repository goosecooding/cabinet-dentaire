import { ImageResponse } from "next/og";
import { clinic } from "@/config/clinic";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon generated from the brand colors, so it follows a rebrand. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: clinic.theme.primary,
        borderRadius: 14,
      }}
    >
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: 13,
          background: clinic.theme.accent,
        }}
      />
    </div>,
    size,
  );
}
