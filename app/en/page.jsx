import HomeView from "@/components/views/HomeView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({ lang: "en", path: "/en/" });

export default function EnHomePage() {
  return <HomeView lang="en" />;
}
