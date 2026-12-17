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
  const game = getGame("en", slug);
  if (!game) return {};
  return buildMetadata({
    lang: "en",
    path: `/en/games/${slug}/`,
    title: game.title,
    description: game.summary,
    image: `/og/games/${slug}.jpg`,
  });
}

export default async function EnGamePage({ params }) {
  const { slug } = await params;
  const game = getGame("en", slug);
  if (!game) notFound();
  return <GameDetailView game={game} lang="en" />;
}
