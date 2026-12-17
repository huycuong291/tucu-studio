import DataDeletionView from "@/components/views/DataDeletionView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/data-deletion/",
  title: "Yêu cầu xóa Tài khoản & Dữ liệu",
  description: "Hướng dẫn và biểu mẫu yêu cầu xóa tài khoản, dữ liệu cá nhân cho các trò chơi của TuCu Studio trên Google Play và Web.",
});

export default function DataDeletionPage() {
  return <DataDeletionView lang="vi" />;
}
