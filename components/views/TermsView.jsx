import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { getStudio } from "@/lib/content.mjs";
import { formatDate, prefixHref } from "@/lib/i18n.mjs";

export default function TermsView({ lang = "vi" }) {
  const studio = getStudio();
  const email = studio.email || "huycuong2912001@gmail.com";
  const updated = formatDate(studio.privacyUpdated || "2026-12-17", lang);
  const isEn = lang === "en";

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 920 }}>
          <span className="eyebrow">
            {isEn ? "TERMS OF SERVICE & EULA" : "ĐIỀU KHOẢN DỊCH VỤ & SỬ DỤNG"}
          </span>
          <h1 className="page-hero-title">
            {isEn ? "Terms of Service" : "Điều khoản dịch vụ"}
          </h1>
          <p className="section-sub">
            {isEn
              ? `${studio.name} · Last Updated: ${updated}`
              : `${studio.name} · Cập nhật lần cuối: ${updated}`}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="prose">
            {isEn ? (
              <>
                <p>
                  Welcome to <strong>{studio.name}</strong>. By accessing our website or downloading and playing any game published by <strong>{studio.name}</strong> on Google Play, Apple App Store, Steam, or Web browsers, you agree to these Terms of Service.
                </p>

                <h2>1. License to Play</h2>
                <p>
                  {studio.name} grants you a personal, non-exclusive, non-transferable, revocable license to access and play our games for non-commercial entertainment. Content creators, streamers, and press are expressly permitted to record, stream, and monetize gameplay videos and reviews of {studio.name} titles.
                </p>

                <h2>2. Fair Play &amp; Conduct in Multiplayer Rooms</h2>
                <ul>
                  <li>Do not use offensive, hateful, or impersonating display names when joining multiplayer rooms.</li>
                  <li>Do not attempt to disrupt game servers, exploit network sockets, automate bots against public rooms, or bypass room capacity limits.</li>
                  <li>We reserve the right to rate-limit, disconnect, or suspend sessions that threaten server stability or other players&apos; safety.</li>
                </ul>

                <h2>3. Intellectual Property</h2>
                <p>
                  All game code, 3D visuals, procedural audio, sonic signatures, artwork, and the <strong>{studio.name}</strong> name and logo (including the TC emblem and golden dot mark) are the intellectual property of {studio.name}.
                </p>

                <h2>4. Availability &amp; Updates</h2>
                <p>
                  Our games and online rooms are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We continually improve game balance, add content, or perform maintenance without prior notice.
                </p>

                <h2>5. Privacy &amp; Account Deletion</h2>
                <p>
                  Your use of our services is also governed by our <Link href={prefixHref(lang, "/privacy/")}>Privacy Policy</Link> and <Link href={prefixHref(lang, "/data-deletion/")}>Account &amp; Data Deletion Policy</Link>.
                </p>

                <h2>6. Contact</h2>
                <p>
                  For legal, licensing, or support inquiries, contact <strong>{studio.name}</strong> at{" "}
                  <a href={`mailto:${email}`}>{email}</a>.
                </p>
              </>
            ) : (
              <>
                <p>
                  Chào mừng bạn đến với <strong>{studio.name}</strong>. Khi truy cập website này hoặc tải, cài đặt và chơi bất kỳ trò chơi nào do <strong>{studio.name}</strong> phát hành trên Google Play (CH Play), Apple App Store, Steam hoặc trình duyệt Web, bạn đồng ý với các Điều khoản dịch vụ dưới đây.
                </p>

                <h2>1. Quyền sử dụng trò chơi</h2>
                <p>
                  {studio.name} cấp cho bạn quyền cá nhân, không độc quyền, không chuyển nhượng để tải và trải nghiệm các trò chơi của chúng tôi cho mục đích giải trí lành mạnh. Các nhà sáng tạo nội dung, streamer, YouTuber và báo chí được toàn quyền quay video, phát trực tiếp (livestream) và đăng tải bài đánh giá về các tựa game của {studio.name}.
                </p>

                <h2>2. Quy tắc ứng xử &amp; Chơi công bằng</h2>
                <ul>
                  <li>Không đặt tên hiển thị phản cảm, thù ghét, mạo danh hoặc vi phạm pháp luật khi tham gia phòng chơi nhiều người.</li>
                  <li>Không can thiệp trái phép vào máy chủ, gửi lưu lượng bất thường làm gián đoạn phòng chơi hoặc sử dụng công cụ gian lận.</li>
                  <li>Hệ thống có quyền tạm ngắt kết nối hoặc giới hạn truy cập đối với các phiên vi phạm nhằm bảo vệ trải nghiệm chung.</li>
                </ul>

                <h2>3. Quyền sở hữu trí tuệ</h2>
                <p>
                  Toàn bộ mã nguồn trò chơi, đồ họa 3D, âm thanh, nhạc hiệu nhận diện cùng thương hiệu và logo <strong>{studio.name}</strong> thuộc quyền sở hữu trí tuệ của {studio.name}.
                </p>

                <h2>4. Tính sẵn sàng &amp; Cập nhật dịch vụ</h2>
                <p>
                  Trò chơi và hệ thống phòng trực tuyến được cung cấp trên cơ sở nguyên trạng và liên tục được nâng cấp, cân bằng lối chơi hoặc bảo trì định kỳ để nâng cao chất lượng.
                </p>

                <h2>5. Quyền riêng tư &amp; Xóa dữ liệu</h2>
                <p>
                  Việc xử lý và bảo vệ dữ liệu người dùng tuân theo <Link href={prefixHref(lang, "/privacy/")}>Chính sách quyền riêng tư</Link> và quy trình tại trang <Link href={prefixHref(lang, "/data-deletion/")}>Yêu cầu xóa Tài khoản &amp; Dữ liệu</Link>.
                </p>

                <h2>6. Liên hệ</h2>
                <p>
                  Mọi câu hỏi về điều khoản, bản quyền hoặc hợp tác, vui lòng liên hệ <strong>{studio.name}</strong> qua email:{" "}
                  <a href={`mailto:${email}`}>{email}</a>.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
