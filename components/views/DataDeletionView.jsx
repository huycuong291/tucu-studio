import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import DataDeletionForm from "@/components/DataDeletionForm.jsx";
import { getGames, getStudio } from "@/lib/content.mjs";
import { prefixHref } from "@/lib/i18n.mjs";

export default function DataDeletionView({ lang = "vi" }) {
  const studio = getStudio();
  const games = getGames(lang);
  const email = studio.email || "huycuong2912001@gmail.com";
  const isEn = lang === "en";

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 920 }}>
          <span className="eyebrow">
            {isEn ? "GOOGLE PLAY DATA SAFETY · ACCOUNT DELETION" : "AN TOÀN DỮ LIỆU GOOGLE PLAY · XÓA TÀI KHOẢN"}
          </span>
          <h1 className="page-hero-title">
            {isEn
              ? "Account & Personal Data Deletion"
              : "Yêu cầu xóa Tài khoản & Dữ liệu cá nhân"}
          </h1>
          <p className="section-sub">
            {isEn
              ? `Official deletion portal for apps and games published by ${studio.name} (including PartyPad · fun.partypad.app).`
              : `Cổng yêu cầu xóa tài khoản và dữ liệu chính thức cho các ứng dụng & trò chơi do ${studio.name} phát hành (bao gồm PartyPad · fun.partypad.app).`}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="prose">
            {isEn ? (
              <>
                <h2>How to Delete Your Account or Data</h2>
                <p>
                  <strong>{studio.name}</strong> provides two ways to delete your account and associated data. You can complete this either inside the application or directly from this webpage without reinstalling the app:
                </p>
                <ol>
                  <li>
                    <strong>Method 1 — Directly in the App / Web Account Settings:</strong> Sign in to your account screen (for example <a href="https://partypad.fun/account" target="_blank" rel="noopener noreferrer">https://partypad.fun/account</a>) to manage or remove your profile and revoke Google Sign-In permissions at{" "}
                    <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">
                      Google Account Connections
                    </a>.
                  </li>
                  <li>
                    <strong>Method 2 — Request Deletion via Web / Email (No App Required):</strong> Use the form below or email <a href={`mailto:${email}`}>{email}</a> from your registered email address. You may request <em>full account deletion</em> or <em>partial data deletion</em> (clearing synced preferences while keeping your account). Requests are completed within <strong>7 business days</strong>.
                  </li>
                </ol>
              </>
            ) : (
              <>
                <h2>Hai cách xóa tài khoản hoặc dữ liệu của bạn</h2>
                <p>
                  <strong>{studio.name}</strong> hỗ trợ người dùng xóa tài khoản và dữ liệu liên quan theo đúng quy chuẩn An toàn dữ liệu của Google Play. Bạn có thể thực hiện ngay trong ứng dụng hoặc gửi yêu cầu trực tiếp từ trang web này mà không cần cài lại app:
                </p>
                <ol>
                  <li>
                    <strong>Cách 1 — Thực hiện trực tiếp trong trang Tài khoản của Game / Web:</strong> Truy cập mục Tài khoản (ví dụ <a href="https://partypad.fun/account" target="_blank" rel="noopener noreferrer">https://partypad.fun/account</a>) để quản lý, đăng xuất hoặc gỡ liên kết Google OAuth tại{" "}
                    <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">
                      Kết nối Tài khoản Google
                    </a>.
                  </li>
                  <li>
                    <strong>Cách 2 — Gửi yêu cầu xóa trên Web / Email (Không cần mở lại App):</strong> Điền biểu mẫu bên dưới hoặc gửi email trực tiếp tới <a href={`mailto:${email}`}>{email}</a>. Bạn có thể chọn <em>xóa toàn bộ tài khoản</em> hoặc <em>chỉ xóa dữ liệu tùy chọn đã đồng bộ mà vẫn giữ tài khoản</em>. Mọi yêu cầu hợp lệ đều được xử lý hoàn tất trong tối đa <strong>7 ngày làm việc</strong>.
                  </li>
                </ol>
              </>
            )}
          </div>

          <DataDeletionForm email={email} games={games} lang={lang} />

          <div className="prose" style={{ marginTop: 36 }}>
            {isEn ? (
              <>
                <h2>What Data Is Deleted vs. Retained</h2>
                <ul>
                  <li>
                    <strong>Permanently Deleted (within 7 business days):</strong> Account profile, email address, username, password hash, encrypted Google OAuth link, saved display nickname, favorite mascot, and synced game settings.
                  </li>
                  <li>
                    <strong>Deleted Immediately Automatically:</strong> Live multiplayer room sessions exist only in temporary server RAM and are wiped automatically as soon as the match room closes.
                  </li>
                  <li>
                    <strong>Short-Term Security Retention:</strong> Anonymous technical rate-limiting and anti-abuse logs (IP address &amp; request timestamp) are retained strictly for security purposes and automatically purged within <strong>30 days</strong>.
                  </li>
                </ul>
                <p>
                  For full details on how we protect your information, please read our{" "}
                  <Link href={prefixHref(lang, "/privacy/")}>Privacy Policy</Link>.
                </p>
              </>
            ) : (
              <>
                <h2>Danh mục dữ liệu bị xóa và thời hạn lưu giữ</h2>
                <ul>
                  <li>
                    <strong>Dữ liệu bị xóa vĩnh viễn (tối đa 7 ngày làm việc):</strong> Hồ sơ tài khoản, địa chỉ email, tên đăng nhập, mật khẩu băm, liên kết xác thực Google OAuth, tên hiển thị đã lưu, linh vật yêu thích và toàn bộ cài đặt trò chơi đã đồng bộ.
                  </li>
                  <li>
                    <strong>Dữ liệu tự động hủy ngay lập tức:</strong> Trạng thái phòng chơi trực tuyến chỉ tồn tại tạm thời trên RAM máy chủ và tự động xóa sạch ngay khi phòng chơi đóng lại.
                  </li>
                  <li>
                    <strong>Dữ liệu lưu giữ ngắn hạn vì lý do bảo mật:</strong> Nhật ký kỹ thuật chống tấn công và giới hạn tần suất (IP &amp; thời gian yêu cầu) được giữ tối đa <strong>30 ngày</strong> để bảo vệ hệ thống, sau đó tự động xóa xoay vòng.
                  </li>
                </ul>
                <p>
                  Xem đầy đủ cách chúng tôi bảo vệ thông tin người chơi tại{" "}
                  <Link href={prefixHref(lang, "/privacy/")}>Chính sách quyền riêng tư</Link>.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
