import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";

export default function SiteShell({ lang = "vi", jsonLd = null, children }) {
  const payloads = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  return (
    <>
      {payloads.map((item, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
      <Nav lang={lang} />
      <main id="main-content">{children}</main>
      <Footer lang={lang} />
    </>
  );
}
