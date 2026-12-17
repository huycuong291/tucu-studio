"use client";

import { useState } from "react";
import { playStudioSfx } from "@/lib/studio-sound.js";
import CopyTextButton from "./CopyTextButton.jsx";

export default function DataDeletionForm({ email = "huycuong2912001@gmail.com", games = [], lang = "vi" }) {
  const [identifier, setIdentifier] = useState("");
  const [appName, setAppName] = useState(games[0]?.title || "PartyPad");
  const [scope, setScope] = useState("full");

  const isEn = lang === "en";
  const scopeText =
    scope === "full"
      ? isEn
        ? "Delete my entire account and all associated personal data"
        : "Xóa toàn bộ tài khoản và tất cả dữ liệu cá nhân liên quan"
      : isEn
        ? "Delete synced game preferences/history only (keep my account active)"
        : "Chỉ xóa dữ liệu tùy chọn / lịch sử đồng bộ (giữ lại tài khoản)";

  const subject = isEn
    ? `[Data Deletion Request] ${appName} — TuCu Studio`
    : `[Yêu cầu xóa dữ liệu] ${appName} — TuCu Studio`;

  const body = isEn
    ? `Hello TuCu Studio Support,\n\nI would like to submit a data deletion request under Google Play / App Store privacy policy:\n- App / Game: ${appName}\n- Account Email or Username: ${identifier || "<your email or username>"}\n- Request Scope: ${scopeText}\n\nPlease confirm once my data has been permanently removed.\nThank you.`
    : `Xin chào bộ phận hỗ trợ TuCu Studio,\n\nTôi muốn gửi yêu cầu xóa dữ liệu người dùng theo chính sách Google Play / App Store:\n- Ứng dụng / Trò chơi: ${appName}\n- Email hoặc Tên đăng nhập cần xóa: ${identifier || "<điền email hoặc username của bạn>"}\n- Phạm vi yêu cầu: ${scopeText}\n\nVui lòng xác nhận lại giúp tôi sau khi hoàn tất xóa dữ liệu.\nXin cảm ơn.`;

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="spec-card" style={{ marginTop: 24 }}>
      <h3 className="pillar-title" style={{ marginTop: 0 }}>
        {isEn ? "Submit a Web Deletion Request" : "Tạo yêu cầu xóa dữ liệu ngay trên Web"}
      </h3>
      <p style={{ margin: "6px 0 18px", fontSize: "0.92rem", color: "var(--muted)" }}>
        {isEn
          ? "You do not need to reinstall the app. Fill in your account identifier below to open a pre-filled deletion request to our support team."
          : "Bạn không cần cài lại ứng dụng. Điền email hoặc tên tài khoản bên dưới để tạo yêu cầu xóa gửi thẳng tới bộ phận hỗ trợ của TuCu Studio."}
      </p>

      <div style={{ display: "grid", gap: 14 }}>
        <label style={{ display: "grid", gap: 6, fontSize: "0.88rem", fontWeight: 600 }}>
          <span>{isEn ? "Game / Application" : "Trò chơi / Ứng dụng"}</span>
          <select
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            style={{
              padding: "11px 14px",
              borderRadius: "var(--r-sm)",
              background: "var(--surface-2)",
              color: "var(--white)",
              border: "1px solid var(--line-strong)",
              fontFamily: "inherit",
              fontSize: "1rem",
              width: "100%",
            }}
          >
            {games.map((g) => (
              <option key={g.slug} value={`${g.title}${g.packageId ? ` (${g.packageId})` : ""}`}>
                {g.title}
                {g.packageId ? ` · ${g.packageId}` : ""}
              </option>
            ))}
            <option value="All TuCu Studio Games">
              {isEn ? "All TuCu Studio Games" : "Tất cả sản phẩm của TuCu Studio"}
            </option>
          </select>
        </label>

        <label style={{ display: "grid", gap: 6, fontSize: "0.88rem", fontWeight: 600 }}>
          <span>{isEn ? "Account Email or Username" : "Email hoặc Tên đăng nhập của bạn"}</span>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder={isEn ? "e.g. player@example.com" : "Ví dụ: player@gmail.com"}
            style={{
              padding: "11px 14px",
              borderRadius: "var(--r-sm)",
              background: "var(--surface-2)",
              color: "var(--white)",
              border: "1px solid var(--line-strong)",
              fontFamily: "inherit",
              fontSize: "1rem",
              width: "100%",
            }}
          />
        </label>

        <label style={{ display: "grid", gap: 6, fontSize: "0.88rem", fontWeight: 600 }}>
          <span>{isEn ? "Deletion Type" : "Loại yêu cầu xóa"}</span>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            style={{
              padding: "11px 14px",
              borderRadius: "var(--r-sm)",
              background: "var(--surface-2)",
              color: "var(--white)",
              border: "1px solid var(--line-strong)",
              fontFamily: "inherit",
              fontSize: "1rem",
              width: "100%",
            }}
          >
            <option value="full">
              {isEn
                ? "Delete entire account & all associated data"
                : "Xóa toàn bộ tài khoản và dữ liệu cá nhân liên quan"}
            </option>
            <option value="partial">
              {isEn
                ? "Delete synced preferences/data only (keep account)"
                : "Chỉ xóa dữ liệu tùy chọn đã đồng bộ (giữ lại tài khoản)"}
            </option>
          </select>
        </label>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
          <a
            href={mailtoHref}
            className="btn btn-primary"
            onClick={() => playStudioSfx("launch")}
          >
            {isEn ? `Send Request to ${email}` : `Gửi yêu cầu tới ${email}`}
          </a>
          <CopyTextButton
            text={`To: ${email}\nSubject: ${subject}\n\n${body}`}
            label={isEn ? "Copy Request Template" : "Sao chép nội dung mẫu"}
            copiedLabel={isEn ? "Copied!" : "Đã sao chép!"}
          />
        </div>
      </div>
    </div>
  );
}
