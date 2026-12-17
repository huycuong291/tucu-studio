import { notFound } from "next/navigation";
import GameDetailView from "@/components/views/GameDetailView.jsx";
import { getGame, getGameSlugs } from "@/lib/content.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getGameSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const game = getGame("vi", slug);
  if (!game) return {};
  return buildMetadata({
    lang: "vi",
    path: `/games/${slug}/`,
    title: game.title,
    description: game.summary,
    image: `/og/games/${slug}.jpg`,
  });
}

export default async function GamePage({ params }) {
  const { slug } = await params;
  const game = getGame("vi", slug);
  if (!game) notFound();
  return <GameDetailView game={game} lang="vi" />;
}
