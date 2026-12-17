import GamesLibraryView from "@/components/views/GamesLibraryView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/games/",
  title: UI.vi.nav.games,
  description: UI.vi.catalog.sub,
});

export default function GamesPage() {
  return <GamesLibraryView lang="vi" />;
}
