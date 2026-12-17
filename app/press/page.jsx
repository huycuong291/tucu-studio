import PressView from "@/components/views/PressView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/press/",
  title: UI.vi.pressPage.heading,
  description: UI.vi.pressPage.sub,
});

export default function PressPage() {
  return <PressView lang="vi" />;
}
