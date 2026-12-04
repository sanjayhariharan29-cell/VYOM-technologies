import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0F1B2D",
          borderRadius: 36,
        }}
      >
        <svg
          width="148"
          height="94"
          viewBox="0 0 120 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M44 11H40C37.5 11 36.5 12.5 36.5 15V31.5C36.5 34.2 34.5 36.3 31.5 37.5C34.5 38.7 36.5 40.8 36.5 43.5V60C36.5 62.5 37.5 64 40 64H44"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M76 11H80C82.5 11 83.5 12.5 83.5 15V31.5C83.5 34.2 85.5 36.3 88.5 37.5C85.5 38.7 83.5 40.8 83.5 43.5V60C83.5 62.5 82.5 64 80 64H76"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M5 55Q60 19 115 55Q60 28 5 55Z" fill="#FFFFFF" />
          <path
            d="M36.5 23H29L22 36L29 53H36.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="36" r="3" fill="#FFFFFF" />
          <circle cx="29" cy="53" r="2.6" fill="#FFFFFF" />
          <path
            d="M83.5 23H91L98 36L91 53H83.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="98" cy="36" r="3" fill="#FFFFFF" />
          <circle cx="91" cy="53" r="2.6" fill="#FFFFFF" />
          <path
            d="M46 21H53L58 16H69"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="21" r="2.5" fill="#FFFFFF" />
          <circle cx="69" cy="16" r="2.5" fill="#FFFFFF" />
          <path
            d="M37 29H54L60 23H72"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="72" cy="23" r="2.5" fill="#FFFFFF" />
          <path
            d="M66 30H83"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="66" cy="30" r="2.5" fill="#FFFFFF" />
          <path
            d="M37 48H52"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="52" cy="48" r="2.5" fill="#FFFFFF" />
          <path
            d="M48 58H56L61 52H74"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="58" r="2.5" fill="#FFFFFF" />
          <circle cx="61" cy="52" r="2.5" fill="#FFFFFF" />
          <circle cx="74" cy="52" r="2.5" fill="#FFFFFF" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
