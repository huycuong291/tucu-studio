import AboutView from "@/components/views/AboutView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/about/",
  title: UI.vi.nav.about,
  description: UI.vi.aboutPage.heading,
});

export default function AboutPage() {
  return <AboutView lang="vi" />;
}
