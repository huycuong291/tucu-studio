import NewsListView from "@/components/views/NewsListView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "vi",
  path: "/news/",
  title: UI.vi.news.heading,
});

export default function NewsPage() {
  return <NewsListView lang="vi" />;
}
