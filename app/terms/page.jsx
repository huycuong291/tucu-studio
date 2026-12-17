import TermsView from "@/components/views/TermsView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/terms/",
  title: "Điều khoản dịch vụ",
  description: "Điều khoản dịch vụ và quy tắc sử dụng các trò chơi của TuCu Studio.",
});

export default function TermsPage() {
  return <TermsView lang="vi" />;
}
