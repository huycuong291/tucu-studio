# TuCu Studio — Official Website

Website giới thiệu danh mục game chính thức của **TuCu Studio**, xuất hoàn toàn ra HTML tĩnh (`Next.js 15 App Router` · `output: "export"`), hỗ trợ song ngữ **Tiếng Việt (`/`)** và **Tiếng Anh (`/en/`)**.

- **Nhận diện thương hiệu:** Nền đen Obsidian (`#050505`), chữ trắng tinh khiết (`#FFFFFF`) và chấm tròn vàng đặc trưng (`#FFD433`). Không sử dụng linh vật riêng của từng game làm linh vật đại diện studio.
- **Định hướng:** Website chỉ giới thiệu sản phẩm, hiển thị trailer, hình ảnh, tin tức và bộ Press Kit. Mọi nút **Chơi / Tải** đều mở trang sản phẩm hoặc cửa hàng chính thức (Web, Steam, App Store, Google Play, itch.io…) trong tab mới.

---

## 1. Chạy thử trên máy

```bash
npm install
npm run dev          # http://localhost:3100
```

Kiểm tra nội dung, xuất bản tĩnh và chạy bộ kiểm thử tự động:

```bash
npm run validate     # Kiểm tra schema game.json, bài viết & đồng bộ media
npm run build        # Xuất toàn bộ website tĩnh ra thư mục out/
npm test             # Kiểm thử schema, i18n, SEO & rà soát toàn bộ link/ảnh trong out/
npm run preview      # Xem thử bản build tĩnh tại http://127.0.0.1:3180
```

---

## 2. Cách thêm (upload) một game mới lên website

Chỉ cần chạy 1 lệnh để tạo khung thư mục chuẩn:

```bash
npm run new:game -- ten-game "Tên Game Hiển Thị"
```

Lệnh trên sẽ tạo `content/games/ten-game/` gồm:
- `game.json` — khai báo trạng thái (`released`, `early-access`, `coming-soon`, `in-development`), màu `accent`, nền tảng (`web`, `android`, `ios`, `steam`, `windows`, `mac`, `switch`…), số người chơi và các đường dẫn `links` (`play`, `steam`, `ios`, `android`, `itch`, `epic`, `notify`). Có sẵn JSON Schema gợi ý tự động trong VS Code.
- `body.vi.md` & `body.en.md` — bài giới thiệu chi tiết viết bằng Markdown.
- `media/` — đặt `cover.webp` (tỉ lệ 16:9 hoặc 2:1), `key-art.webp`, thư mục ảnh chụp và trailer `.mp4` (hoặc điền ID YouTube trong `game.json`).

Sau khi chỉnh xong, chạy `npm run build`: hệ thống sẽ tự kiểm tra lỗi dữ liệu, tự đóng dấu logo TuCu Studio để tạo thẻ chia sẻ mạng xã hội (`public/og/games/ten-game.jpg`), tự sinh trang `/games/ten-game/`, `/en/games/ten-game/`, thẻ trên trang chủ, trang Press Kit và `sitemap.xml`.

### Đồng bộ lại dữ liệu PartyPad (nếu PartyPad có thêm trò mới)

```bash
PARTYPAD_DIR=/đường/dẫn/tới/party-pad npm run import:partypad
```

---

## 3. Cập nhật thông tin Studio, Domain & Mạng xã hội

Mở `content/studio.json` và điền:
- `url`: domain chính thức (ví dụ `https://tucu.studio` hoặc `https://tucustudio.com`). Cũng có thể ghi đè lúc build bằng biến môi trường `SITE_URL=https://... npm run build`.
- `email`, `pressEmail`: email liên hệ.
- `socials`: điền URL `facebook`, `tiktok`, `youtube`, `discord`, `x`, `instagram` — link nào có giá trị sẽ tự hiện ở Footer và dữ liệu có cấu trúc Google (`Organization` JSON-LD).

---

## 4. Triển khai (Deploy)

Vì thư mục đầu ra `out/` là **100% file tĩnh**, bạn có thể deploy miễn phí và chịu tải cực lớn trên bất kỳ CDN nào:

### Phương án A — Cloudflare Pages (Khuyên dùng, miễn phí & CDN toàn cầu)
1. Đẩy thư mục `tucu-studio` lên một repo GitHub riêng (đã khởi tạo sẵn `git` bên trong thư mục này).
2. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Cấu hình build:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variable:** `NODE_VERSION = 22`, `SITE_URL = https://domain-cua-ban`
4. Gắn custom domain trong tab **Custom domains**. File `public/_headers` đã cấu hình sẵn cache dài hạn cho tài nguyên tĩnh và header bảo mật.

### Phương án B — Vercel / Netlify
- Chọn framework **Next.js** (hoặc Static Site), lệnh build `npm run build`, thư mục xuất `out`.

### Phương án C — Nginx / Dokku trên VPS riêng
- Serve trực tiếp thư mục `out/` qua Nginx với `try_files $uri $uri/ /404.html;`.
