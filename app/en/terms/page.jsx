import TermsView from "@/components/views/TermsView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/terms/",
  title: "Terms of Service",
  description: "Terms of Service and EULA for TuCu Studio applications and web games.",
});

export default function EnTermsPage() {
  return <TermsView lang="en" />;
}
