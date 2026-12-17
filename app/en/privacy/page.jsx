import PrivacyView from "@/components/views/PrivacyView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/privacy/",
  title: "Privacy Policy",
  description: "Official Privacy Policy and Google Play Data Safety disclosures for TuCu Studio applications and web games.",
});

export default function EnPrivacyPage() {
  return <PrivacyView lang="en" />;
}
