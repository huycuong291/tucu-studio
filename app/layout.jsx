import "@fontsource/unbounded/700.css";
import "@fontsource/unbounded/800.css";
import "@fontsource/unbounded/900.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/diorama.css";
import "@/styles/sections.css";

import StudioClientRoot from "@/components/StudioClientRoot.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({ lang: "vi", path: "/" });

export const viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <StudioClientRoot />
        {children}
      </body>
    </html>
  );
}
