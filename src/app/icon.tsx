import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: gold serif monogram on navy. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c1a36",
          borderRadius: 14,
          color: "#d1a94e",
          fontSize: 44,
          fontFamily: "Georgia, serif",
          fontWeight: 700,
        }}
      >
        N
      </div>
    ),
    size,
  );
}
