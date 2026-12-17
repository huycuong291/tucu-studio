# Thêm game mới vào website

Thư mục `_template` bị website bỏ qua vì tên bắt đầu bằng `_`. Để thêm game:

1. Copy thư mục này thành `content/games/<slug>`. `slug` viết thường, không dấu, nối bằng `-`, ví dụ `dao-vang`. Nó sẽ thành đường dẫn `/games/dao-vang/`.
2. Sửa `game.json`:
   - `status`: `released` (đã ra mắt), `early-access`, `coming-soon` (sắp ra mắt) hoặc `in-development`.
   - `featured`: `true` để game xuất hiện ở khu nổi bật trang chủ.
   - `order`: số nhỏ đứng trước.
   - `accent`: màu chủ đạo của game (mã hex), dùng cho viền phát sáng.
   - `platforms`: chọn trong `web`, `android`, `ios`, `windows`, `mac`, `steam`, `switch`, `playstation`, `xbox`.
   - `links`: điền link nào có, để trống link nào chưa có. Nút sẽ tự ẩn/hiện. `notify` là link đăng ký nhận tin cho game sắp ra mắt.
   - Trailer: dùng `"youtube": "ID"` hoặc `"file": "media/trailer.mp4"` kèm `"poster"`.
3. Đặt ảnh vào `media/`:
   - `cover.webp`: tỉ lệ 2:1 hoặc 16:9, rộng khoảng 1200px (dùng cho thẻ game).
   - `key-art.webp`: ảnh ngang lớn, rộng ≥ 1920px nếu có (dùng cho hero).
   - `shots/*.webp`: ảnh chụp trong game.
4. Viết giới thiệu chi tiết trong `body.vi.md` và `body.en.md` (Markdown).
5. Chạy `npm run validate` để kiểm tra, rồi `npm run dev` để xem thử.
