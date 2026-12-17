import PressView from "@/components/views/PressView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/press/",
  title: UI.en.pressPage.heading,
  description: UI.en.pressPage.sub,
});

export default function EnPressPage() {
  return <PressView lang="en" />;
}
