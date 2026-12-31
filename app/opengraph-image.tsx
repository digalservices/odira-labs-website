import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ODIRA LABS";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#f1f5f8", color: "#1c2430" }}>
        <div style={{ fontSize: 96 }}>ODIRA LABS</div>
        <div style={{ fontSize: 40, marginTop: 24 }}>Connecting machines with intelligence</div>
      </div>
    ),
    size
  );
}
