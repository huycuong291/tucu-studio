import { getStudio } from "@/lib/content.mjs";

export const dynamic = "force-static";

export default function robots() {
  const base = getStudio().url;
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}
