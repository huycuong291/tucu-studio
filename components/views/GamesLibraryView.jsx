import SiteShell from "@/components/SiteShell.jsx";
import StudioCatalogSection from "@/components/StudioCatalogSection.jsx";
import ArcadeVaultSection from "@/components/ArcadeVaultSection.jsx";
import { getGames } from "@/lib/content.mjs";
import { UI } from "@/lib/i18n.mjs";

export default function GamesLibraryView({ lang = "vi" }) {
  const copy = UI[lang].catalog;
  const games = getGames(lang);
  const collectionGame = games.find((g) => g.subGames?.length > 0);

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1 className="page-hero-title">{copy.heading}</h1>
          <p className="section-sub" style={{ maxWidth: 680 }}>
            {copy.sub}
          </p>
        </div>
      </section>

      <StudioCatalogSection games={games} lang={lang} showHeading={false} />

      {collectionGame && (
        <ArcadeVaultSection
          subGames={collectionGame.subGames}
          parentSlug={collectionGame.slug}
          lang={lang}
        />
      )}
    </SiteShell>
  );
}
