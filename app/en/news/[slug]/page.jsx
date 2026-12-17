import { notFound } from "next/navigation";
import NewsPostView from "@/components/views/NewsPostView.jsx";
import { getNewsSlugs, getPost } from "@/lib/content.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost("en", slug);
  if (!post) return {};
  return buildMetadata({
    lang: "en",
    path: `/en/news/${slug}/`,
    title: post.title,
    description: post.excerpt,
    image: post.cover || "/og/studio.jpg",
    type: "article",
  });
}

export default async function EnNewsPostPage({ params }) {
  const { slug } = await params;
  const post = getPost("en", slug);
  if (!post) notFound();
  return <NewsPostView post={post} lang="en" />;
}
