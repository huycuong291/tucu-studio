import SupportView from "@/components/views/SupportView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/support/",
  title: "Developer Support & Contact",
  description: "Official developer contact and player support hub for TuCu Studio on Google Play, App Store, and Web.",
});

export default function EnSupportPage() {
  return <SupportView lang="en" />;
}
