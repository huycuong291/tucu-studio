import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { getGames, getStudio } from "@/lib/content.mjs";
import { formatDate, prefixHref } from "@/lib/i18n.mjs";

export default function PrivacyView({ lang = "vi" }) {
  const studio = getStudio();
  const games = getGames(lang);
  const email = studio.email || "huycuong2912001@gmail.com";
  const updated = formatDate(studio.privacyUpdated || "2026-12-17", lang);
  const isEn = lang === "en";

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 920 }}>
          <span className="eyebrow">
            {isEn ? "PRIVACY POLICY · GOOGLE PLAY & WEB" : "CHÍNH SÁCH QUYỀN RIÊNG TƯ · GOOGLE PLAY & WEB"}
          </span>
          <h1 className="page-hero-title">
            {isEn ? "Privacy Policy" : "Chính sách quyền riêng tư"}
          </h1>
          <p className="section-sub">
            {isEn
              ? `Developer: ${studio.name} · Effective & Last Updated: ${updated}`
              : `Nhà phát triển: ${studio.name} · Hiệu lực & Cập nhật lần cuối: ${updated}`}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="prose">
            {isEn ? (
              <>
                <p>
                  This Privacy Policy explains how <strong>{studio.name}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) collects, uses, protects, and handles information across our official website (<code>{studio.url}</code>) and all mobile applications and games published by <strong>{studio.name}</strong> on Google Play, Apple App Store, and Web browsers — including{" "}
                  {games.map((g, i) => (
                    <span key={g.slug}>
                      {i > 0 ? ", " : ""}
                      <strong>{g.title}</strong>
                      {g.packageId ? <> (Android package: <code>{g.packageId}</code>)</> : null}
                    </span>
                  ))}
                  .
                </p>

                <h2>1. Information We Collect &amp; Process</h2>
                <ul>
                  <li>
                    <strong>Guest Play (No Account Required):</strong> Players can join game rooms and play as guests without registering an account. A display nickname, chosen in-game avatar, and temporary room session token are stored locally on your device so you can reconnect if your connection drops.
                  </li>
                  <li>
                    <strong>Optional Account &amp; Google Sign-In:</strong> If you choose to create an account or sign in via Google OAuth, we receive your basic account identifier, email address, email verification status, display name, and profile avatar URL (or username and securely hashed password if registering directly). OAuth tokens are encrypted at rest and used strictly to authenticate your account and sync your preferences (such as favorite mascot, language, sound, and vibration settings) across devices.
                  </li>
                  <li>
                    <strong>Multiplayer Room Data:</strong> While playing in a room, other participants in the same room can see your display name, chosen avatar, and public match actions. Game servers hold room state temporarily in volatile memory (RAM) solely to run the live session.
                  </li>
                </ul>

                <h2>2. Device Permissions (Camera, Network &amp; Haptics)</h2>
                <ul>
                  <li>
                    <strong>Camera Permission (QR Room Scanner):</strong> Certain {studio.name} apps (such as PartyPad) may request optional access to your device&apos;s Camera when you tap &ldquo;Scan QR Code&rdquo; to join a game room. Camera frames are decoded <strong>100% locally in real time on your device</strong> solely to read the 4-letter room link. <strong>We never capture, save, record, or upload photos or video from your camera to any server.</strong> You can always join rooms manually using a 4-letter room code without granting Camera permission.
                  </li>
                  <li>
                    <strong>Network &amp; Vibration / Haptics:</strong> Network access is used to synchronize live multiplayer gameplay over encrypted connections. Vibration permission is used purely for tactile controller feedback and can be disabled anytime in settings.
                  </li>
                </ul>

                <h2>3. Analytics, Diagnostics &amp; Cookies</h2>
                <ul>
                  <li>
                    <strong>Essential Storage:</strong> Essential cookies or browser <code>localStorage</code> keep you signed in and remember local audio/graphics preferences.
                  </li>
                  <li>
                    <strong>Opt-in Page Analytics:</strong> Public web pages only send anonymous page-view statistics (such as Google Analytics) if you explicitly consent on that browser. Room codes, private query parameters, and personal account fields are stripped before transmission.
                  </li>
                  <li>
                    <strong>Technical Stability &amp; Test Diagnostics:</strong> To prevent abuse and keep servers stable, our servers temporarily process IP addresses and request timestamps for rate-limiting. In designated test rooms, technical frame-rate and latency metrics (excluding chat, secret roles, or private cards) may be retained for up to 7 days to diagnose lag.
                  </li>
                </ul>

                <h2>4. Data Sharing &amp; Monetization</h2>
                <p>
                  <strong>We do not sell your personal data to third parties.</strong> Data is only processed by essential infrastructure providers required to host our games and authentication (such as Google OAuth when you explicitly choose &ldquo;Sign in with Google&rdquo;). If any future {studio.name} mobile title incorporates authorized advertising SDKs (such as Google AdMob), authorized sellers are declared transparently at <a href="/app-ads.txt">/app-ads.txt</a> and strictly follow Google Play Families &amp; Ads policies.
                </p>

                <h2>5. Data Security &amp; Retention</h2>
                <p>
                  All communication between your device and {studio.name} servers is encrypted in transit via industry-standard <strong>HTTPS / TLS (WSS)</strong>. Passwords are stored only as cryptographic hashes, and OAuth tokens are encrypted at rest. Ephemeral room states are erased immediately when a room closes; security rate-limit logs rotate automatically within 30 days.
                </p>

                <h2>6. Children&apos;s Privacy</h2>
                <p>
                  Our games are designed for general and family audiences to play together. We do not knowingly collect personal contact details from children without parental consent, nor do we conduct behavioral profiling of children. If a parent or guardian believes a child has registered an account with personal information, please contact us at <a href={`mailto:${email}`}>{email}</a> and we will delete it promptly.
                </p>

                <h2>7. Your Rights, Account &amp; Data Deletion</h2>
                <p>
                  You have the right to access, update, unlink, or permanently delete your account and personal data at any time — either inside the app&apos;s Account screen or directly via our web deletion portal without reinstalling the app:
                </p>
                <ul>
                  <li>
                    Dedicated Account &amp; Data Deletion Portal:{" "}
                    <Link href={prefixHref(lang, "/data-deletion/")}>Account &amp; Data Deletion Request</Link>
                  </li>
                  <li>
                    Revoke Google Sign-In access anytime at:{" "}
                    <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">
                      Google Account Connections
                    </a>
                  </li>
                </ul>

                <h2>8. Contact the Developer</h2>
                <p>
                  If you have any questions regarding privacy, data safety, or Google Play compliance, contact <strong>{studio.name}</strong> directly at:{" "}
                  <a href={`mailto:${email}`}>{email}</a> or visit our <Link href={prefixHref(lang, "/support/")}>Developer Support Center</Link>.
                </p>
              </>
            ) : (
              <>
                <p>
                  Chính sách quyền riêng tư này giải thích cách <strong>{studio.name}</strong> thu thập, sử dụng và bảo vệ thông tin trên website chính thức (<code>{studio.url}</code>) cũng như toàn bộ ứng dụng di động và trò chơi do <strong>{studio.name}</strong> phát hành trên Google Play (CH Play), Apple App Store và trình duyệt Web — bao gồm{" "}
                  {games.map((g, i) => (
                    <span key={g.slug}>
                      {i > 0 ? ", " : ""}
                      <strong>{g.title}</strong>
                      {g.packageId ? <> (mã gói Android: <code>{g.packageId}</code>)</> : null}
                    </span>
                  ))}
                  .
                </p>

                <h2>1. Thông tin chúng tôi thu thập và xử lý</h2>
                <ul>
                  <li>
                    <strong>Chơi với tư cách Khách (Không cần tạo tài khoản):</strong> Người chơi có thể tham gia phòng và trải nghiệm trò chơi ngay mà không cần đăng ký tài khoản. Tên hiển thị tạm thời, linh vật đã chọn và mã khôi phục chỗ ngồi trong phòng được lưu cục bộ trên thiết bị của bạn để tự kết nối lại khi rớt mạng.
                  </li>
                  <li>
                    <strong>Tài khoản tùy chọn &amp; Đăng nhập Google:</strong> Khi bạn chủ động tạo tài khoản hoặc chọn Đăng nhập bằng Google (Google OAuth), hệ thống nhận mã định danh cơ bản, địa chỉ email, trạng thái xác minh email, tên hiển thị và ảnh đại diện hồ sơ (hoặc tên đăng nhập và mật khẩu đã băm mật mã nếu đăng ký trực tiếp). Mã xác thực OAuth được mã hóa khi lưu trữ và chỉ dùng để đăng nhập cũng như đồng bộ cài đặt cá nhân (linh vật yêu thích, âm thanh, ngôn ngữ, chế độ rung) giữa các thiết bị của bạn.
                  </li>
                  <li>
                    <strong>Dữ liệu phòng chơi nhiều người:</strong> Những người chơi cùng phòng có thể thấy tên hiển thị, linh vật và thao tác công khai trong ván của bạn. Máy chủ chỉ giữ trạng thái phòng tạm thời trong bộ nhớ RAM để vận hành trận đấu trực tiếp.
                  </li>
                </ul>

                <h2>2. Quyền truy cập trên thiết bị (Camera, Mạng &amp; Rung)</h2>
                <ul>
                  <li>
                    <strong>Quyền Camera (Quét mã QR vào phòng):</strong> Một số ứng dụng của {studio.name} (như PartyPad) chỉ hỏi quyền truy cập Camera khi bạn chủ động bấm nút &ldquo;Quét mã QR&rdquo; để vào bàn chơi nhanh. Hình ảnh từ camera được giải mã <strong>100% cục bộ theo thời gian thực ngay trên thiết bị của bạn</strong> chỉ để đọc mã phòng. <strong>Chúng tôi tuyệt đối không chụp ảnh, không quay video, không lưu trữ và không tải bất kỳ dữ liệu hình ảnh camera nào lên máy chủ.</strong> Bạn luôn có thể nhập mã phòng 4 chữ cái thủ công mà không cần cấp quyền Camera.
                  </li>
                  <li>
                    <strong>Kết nối mạng &amp; Rung phản hồi (Haptics):</strong> Quyền mạng dùng để đồng bộ trạng thái ván chơi theo thời gian thực qua kết nối mã hóa. Quyền rung chỉ dùng để tạo cảm giác tay cầm khi bấm nút và có thể tắt bất cứ lúc nào trong phần cài đặt.
                  </li>
                </ul>

                <h2>3. Thống kê truy cập, Chẩn đoán kỹ thuật &amp; Cookie</h2>
                <ul>
                  <li>
                    <strong>Bộ nhớ thiết yếu:</strong> Cookie phiên hoặc <code>localStorage</code> giúp duy trì trạng thái đăng nhập và ghi nhớ cấu hình âm thanh, đồ họa trên thiết bị.
                  </li>
                  <li>
                    <strong>Thống kê lượt xem (chỉ bật khi có sự đồng ý):</strong> Các trang công khai chỉ gửi số liệu lượt xem ẩn danh (như Google Analytics) khi bạn chủ động đồng ý trên trình duyệt đó. Mã phòng chơi, tham số nhạy cảm và dữ liệu tài khoản đều được lược bỏ trước khi gửi.
                  </li>
                  <li>
                    <strong>Bảo mật chống lạm dụng &amp; Phòng kiểm thử:</strong> Máy chủ xử lý tạm thời địa chỉ IP và thời điểm kết nối để giới hạn tần suất chống tấn công (rate-limiting). Trong các phòng có gắn nhãn kiểm thử kỹ thuật, chỉ số khung hình (FPS) và độ trễ mạng (không bao gồm tin nhắn, bài trên tay hay vai trò bí mật) có thể được lưu tối đa 7 ngày để khắc phục hiện tượng giật lag.
                  </li>
                </ul>

                <h2>4. Chia sẻ dữ liệu &amp; Quảng cáo</h2>
                <p>
                  <strong>{studio.name} cam kết không bán dữ liệu cá nhân của người dùng cho bất kỳ bên thứ ba nào.</strong> Dữ liệu chỉ được xử lý bởi hạ tầng máy chủ vận hành trò chơi và nhà cung cấp xác thực khi bạn yêu cầu (như Google OAuth). Trong trường hợp các tựa game miễn phí trên di động trong tương lai tích hợp mạng quảng cáo được ủy quyền (như Google AdMob), danh sách nhà cung cấp hợp lệ được công bố minh bạch tại tệp chuẩn IAB <a href="/app-ads.txt">/app-ads.txt</a> và tuân thủ nghiêm ngặt chính sách Quảng cáo &amp; Gia đình của Google Play.
                </p>

                <h2>5. Bảo mật &amp; Thời hạn lưu giữ dữ liệu</h2>
                <p>
                  Toàn bộ dữ liệu truyền tải giữa thiết bị của bạn và máy chủ của {studio.name} đều được mã hóa trên đường truyền bằng giao thức <strong>HTTPS / TLS (WSS)</strong>. Mật khẩu chỉ lưu ở dạng băm một chiều và khóa OAuth được mã hóa trong cơ sở dữ liệu. Dữ liệu phòng chơi trực tuyến bị xóa ngay lập tức khi phòng đóng; nhật ký bảo mật chống lạm dụng tự động xóa xoay vòng trong tối đa 30 ngày.
                </p>

                <h2>6. Quyền riêng tư của Trẻ em &amp; Gia đình</h2>
                <p>
                  Các trò chơi của {studio.name} hướng tới trải nghiệm giải trí lành mạnh cho bạn bè và gia đình. Chúng tôi không cố ý thu thập thông tin liên hệ cá nhân của trẻ em khi chưa có sự đồng ý của phụ huynh và không theo dõi hành vi của trẻ em. Nếu phụ huynh phát hiện trẻ đã cung cấp thông tin cá nhân khi tạo tài khoản, vui lòng liên hệ <a href={`mailto:${email}`}>{email}</a> để chúng tôi hỗ trợ xóa ngay lập tức.
                </p>

                <h2>7. Quyền của bạn &amp; Yêu cầu xóa Tài khoản / Dữ liệu</h2>
                <p>
                  Bạn có toàn quyền xem, chỉnh sửa, hủy liên kết hoặc yêu cầu xóa vĩnh viễn tài khoản và dữ liệu cá nhân bất cứ lúc nào — ngay trong mục Tài khoản của trò chơi hoặc gửi yêu cầu trực tiếp trên Web mà không cần cài lại ứng dụng:
                </p>
                <ul>
                  <li>
                    Trang yêu cầu xóa tài khoản &amp; dữ liệu chính thức:{" "}
                    <Link href={prefixHref(lang, "/data-deletion/")}>Yêu cầu xóa Tài khoản &amp; Dữ liệu</Link>
                  </li>
                  <li>
                    Thu hồi quyền đăng nhập Google bất cứ lúc nào tại:{" "}
                    <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">
                      Quản lý kết nối Tài khoản Google
                    </a>
                  </li>
                </ul>

                <h2>8. Thông tin liên hệ Nhà phát triển</h2>
                <p>
                  Mọi thắc mắc liên quan đến quyền riêng tư, an toàn dữ liệu trên Google Play hoặc yêu cầu hỗ trợ, vui lòng liên hệ trực tiếp với <strong>{studio.name}</strong> qua email:{" "}
                  <a href={`mailto:${email}`}>{email}</a> hoặc truy cập <Link href={prefixHref(lang, "/support/")}>Trung tâm Hỗ trợ Nhà phát triển</Link>.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
