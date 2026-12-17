import AboutView from "@/components/views/AboutView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/about/",
  title: UI.en.nav.about,
  description: UI.en.aboutPage.heading,
});

export default function EnAboutPage() {
  return <AboutView lang="en" />;
}
