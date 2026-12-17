import PrivacyView from "@/components/views/PrivacyView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/privacy/",
  title: "Chính sách quyền riêng tư",
  description: "Chính sách quyền riêng tư và an toàn dữ liệu của TuCu Studio dành cho Google Play, App Store và Web.",
});

export default function PrivacyPage() {
  return <PrivacyView lang="vi" />;
}
