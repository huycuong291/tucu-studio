import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { IconArrowRight, IconExternal } from "@/components/Icons.jsx";
import { getGames, getStudio } from "@/lib/content.mjs";
import { PLATFORM_LABELS, prefixHref } from "@/lib/i18n.mjs";
import { organizationJsonLd } from "@/lib/seo.mjs";

export default function SupportView({ lang = "vi" }) {
  const studio = getStudio();
  const games = getGames(lang);
  const email = studio.email || "huycuong2912001@gmail.com";
  const isEn = lang === "en";

  const faqs = isEn
    ? [
        {
          q: "How do I join a PartyPad game room with friends?",
          a: "Open PartyPad on a TV/laptop or create a room directly on one phone, then scan the QR code or enter the 4-letter room code on each player's smartphone browser.",
        },
        {
          q: "Why does the mobile app ask for Camera permission?",
          a: "Camera access is completely optional and used strictly on-device to scan a room QR code quickly. You can always type the 4-letter code manually instead.",
        },
        {
          q: "How can I delete my account or personal data?",
          a: "Visit our dedicated Account & Data Deletion page or manage your profile directly in the Account menu inside the game.",
        },
      ]
    : [
        {
          q: "Làm sao để tạo bàn và rủ bạn bè cùng chơi PartyPad?",
          a: "Mở trò chơi trên TV/laptop (hoặc tạo phòng trực tiếp trên 1 điện thoại), sau đó mỗi người dùng điện thoại riêng quét mã QR hoặc nhập mã phòng 4 chữ cái là vào chơi ngay.",
        },
        {
          q: "Tại sao ứng dụng hỏi quyền Camera khi bấm quét QR?",
          a: "Quyền Camera là hoàn toàn tùy chọn và chỉ xử lý ngay trên máy để đọc nhanh mã QR vào phòng, tuyệt đối không lưu hay gửi ảnh lên máy chủ. Bạn luôn có thể nhập mã 4 chữ thủ công mà không cần mở Camera.",
        },
        {
          q: "Tôi muốn xóa tài khoản hoặc dữ liệu đã đồng bộ thì làm thế nào?",
          a: "Bạn có thể xóa ngay trong mục Tài khoản của ứng dụng hoặc gửi yêu cầu tại trang Xóa tài khoản & Dữ liệu trên website này mà không cần cài lại app.",
        },
      ];

  return (
    <SiteShell lang={lang} jsonLd={organizationJsonLd(lang)}>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            {isEn ? "DEVELOPER SUPPORT & VERIFICATION" : "TRUNG TÂM HỖ TRỢ & THÔNG TIN NHÀ PHÁT TRIỂN"}
          </span>
          <h1 className="page-hero-title">
            {isEn ? `${studio.name} Support` : `Hỗ trợ người chơi — ${studio.name}`}
          </h1>
          <p className="section-sub" style={{ maxWidth: 700 }}>
            {isEn
              ? "Official player support, developer contact information, and compliance links for Google Play, App Store, and Web titles."
              : "Kênh hỗ trợ người chơi, thông tin liên hệ chính thức của nhà phát triển và các liên kết pháp lý dành cho Google Play (CH Play), App Store và Web."}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section-title" style={{ marginTop: 0, fontSize: "1.55rem" }}>
              {isEn ? "Published Titles & Store Compliance" : "Danh mục ứng dụng & Pháp lý cửa hàng"}
            </h2>

            <div style={{ display: "grid", gap: 16, marginTop: 18 }}>
              {games.map((g) => (
                <article key={g.slug} className="spec-card">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
                    <div>
                      <strong style={{ fontSize: "1.18rem", color: "var(--white)" }}>{g.title}</strong>
                      {g.packageId && (
                        <div style={{ fontSize: "0.8rem", color: "var(--dot)", marginTop: 2 }}>
                          Package ID: <code>{g.packageId}</code>
                        </div>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                      {g.platforms.map((p) => (
                        <span key={p} className="chip">
                          {PLATFORM_LABELS[p]?.short || p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p style={{ margin: "10px 0 16px", fontSize: "0.92rem", color: "var(--muted)" }}>{g.tagline}</p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    <Link href={prefixHref(lang, `/games/${g.slug}/`)} className="btn btn-ghost btn-sm">
                      {isEn ? "Game Page" : "Trang giới thiệu"}
                      <IconArrowRight size={14} />
                    </Link>
                    <Link href={prefixHref(lang, "/privacy/")} className="btn btn-ghost btn-sm">
                      {isEn ? "Privacy Policy" : "Chính sách bảo mật"}
                    </Link>
                    <Link href={prefixHref(lang, "/data-deletion/")} className="btn btn-ghost btn-sm">
                      {isEn ? "Delete Account / Data" : "Xóa tài khoản / Dữ liệu"}
                    </Link>
                    {g.links?.play && (
                      <a
                        href={g.links.play}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        {isEn ? "Open App" : "Mở ứng dụng"}
                        <IconExternal size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <h2 className="section-title" style={{ marginTop: 42, fontSize: "1.55rem" }}>
              {isEn ? "Frequently Asked Questions" : "Câu hỏi thường gặp (FAQ)"}
            </h2>
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              {faqs.map((item) => (
                <article key={item.q} className="pillar-card" style={{ padding: 22 }}>
                  <h3 className="pillar-title" style={{ fontSize: "1.02rem", marginTop: 0 }}>
                    {item.q}
                  </h3>
                  <p className="pillar-text">{item.a}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="spec-card">
            <img
              src="/brand/tucu-logo.svg"
              alt="TuCu Studio"
              style={{ height: 40, width: "auto", marginBottom: 20 }}
            />
            <h2 className="footer-col-title">
              {isEn ? "OFFICIAL DEVELOPER CONTACT" : "LIÊN HỆ NHÀ PHÁT TRIỂN"}
            </h2>
            <dl className="spec-dl">
              <div className="spec-row">
                <dt>{isEn ? "Developer Name" : "Tên nhà phát triển"}</dt>
                <dd>{studio.developerName || studio.name}</dd>
              </div>
              <div className="spec-row">
                <dt>{isEn ? "Support Email" : "Email hỗ trợ"}</dt>
                <dd>
                  <a href={`mailto:${email}`} style={{ color: "var(--dot)" }}>
                    {email}
                  </a>
                </dd>
              </div>
              <div className="spec-row">
                <dt>{isEn ? "Response Time" : "Thời gian phản hồi"}</dt>
                <dd>{isEn ? "Within 24–48 business hours" : "24–48 giờ làm việc"}</dd>
              </div>
              <div className="spec-row">
                <dt>app-ads.txt</dt>
                <dd>
                  <a href="/app-ads.txt" style={{ color: "var(--dot)" }}>
                    /app-ads.txt
                  </a>
                </dd>
              </div>
            </dl>

            <div style={{ marginTop: 22, display: "grid", gap: 10 }}>
              <a href={`mailto:${email}`} className="btn btn-primary btn-sm">
                {isEn ? "Email Support Team" : "Gửi Email Hỗ trợ"}
              </a>
              <Link href={prefixHref(lang, "/privacy/")} className="btn btn-ghost btn-sm">
                {isEn ? "Privacy Policy" : "Chính sách quyền riêng tư"}
              </Link>
              <Link href={prefixHref(lang, "/data-deletion/")} className="btn btn-ghost btn-sm">
                {isEn ? "Account & Data Deletion" : "Yêu cầu xóa Tài khoản & Dữ liệu"}
              </Link>
              <Link href={prefixHref(lang, "/terms/")} className="btn btn-ghost btn-sm">
                {isEn ? "Terms of Service" : "Điều khoản dịch vụ"}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
