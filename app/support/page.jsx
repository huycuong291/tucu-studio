import SupportView from "@/components/views/SupportView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/support/",
  title: "Hỗ trợ & Liên hệ Nhà phát triển",
  description: "Trung tâm hỗ trợ người chơi và thông tin xác minh nhà phát triển TuCu Studio trên Google Play.",
});

export default function SupportPage() {
  return <SupportView lang="vi" />;
}
