import NewsListView from "@/components/views/NewsListView.jsx";
import { UI } from "@/lib/i18n.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/news/",
  title: UI.en.news.heading,
});

export default function EnNewsPage() {
  return <NewsListView lang="en" />;
}
