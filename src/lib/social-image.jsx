import { ImageResponse } from "next/og";

export const socialImageAlt =
  "Adil Ali, AI Creator and Digital Entrepreneur — AI Video, Shorts, Social Media and Websites";
export const socialImageSize = { width: 1200, height: 630 };
export const socialImageContentType = "image/png";

export function createSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          color: "#f2f4f8",
          background:
            "radial-gradient(circle at 18% 0%, rgba(223,195,107,0.42), transparent 34%), radial-gradient(circle at 92% 100%, rgba(201,162,39,0.28), transparent 38%), linear-gradient(135deg, #0f2040 0%, #080e1c 58%, #050910 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          Adil Ali
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            color: "#dfc36b",
            fontSize: 48,
            fontWeight: 600,
            lineHeight: 1.15,
          }}
        >
          AI Creator &amp; Digital Entrepreneur
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 30,
            color: "#c7d0df",
            fontSize: 34,
            lineHeight: 1.3,
          }}
        >
          AI Video · Shorts & Reels · Social Media · Websites
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 54,
            color: "#ffffff",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          adilali-studio.netlify.app
        </div>
      </div>
    ),
    socialImageSize
  );
}
