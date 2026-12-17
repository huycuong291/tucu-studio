import GamesLibraryView from "@/components/views/GamesLibraryView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/games/",
  title: UI.en.nav.games,
  description: UI.en.catalog.sub,
});

export default function EnGamesPage() {
  return <GamesLibraryView lang="en" />;
}
