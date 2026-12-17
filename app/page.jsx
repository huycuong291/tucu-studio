import HomeView from "@/components/views/HomeView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({ lang: "vi", path: "/" });

export default function HomePage() {
  return <HomeView lang="vi" />;
}
