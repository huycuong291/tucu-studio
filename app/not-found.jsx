import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { UI } from "@/lib/i18n.mjs";

export default function NotFound() {
  const copy = UI.vi.notFound;

  return (
    <SiteShell lang="vi">
      <div className="not-found-wrap">
        <div style={{ maxWidth: 540 }}>
          <div className="lost-dot-stage" aria-hidden="true">
            <span className="lost-dot" />
          </div>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            {copy.code}
          </span>
          <h1 className="section-title" style={{ marginTop: 14 }}>
            {copy.heading}
          </h1>
          <p className="section-sub">{copy.sub}</p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary">
              {copy.homeBtn}
            </Link>
            <Link href="/games/" className="btn btn-ghost">
              {copy.gamesBtn}
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
