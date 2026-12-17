import { notFound } from "next/navigation";
import NewsPostView from "@/components/views/NewsPostView.jsx";
import { getNewsSlugs, getPost } from "@/lib/content.mjs";
import { buildMetadata } from "@/lib/seo.mjs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsSlugs("vi").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost("vi", slug);
  if (!post) return {};
  return buildMetadata({
    lang: "vi",
    path: `/news/${slug}/`,
    title: post.title,
    description: post.excerpt,
    image: post.cover || "/og/studio.jpg",
    type: "article",
  });
}

export default async function NewsPostPage({ params }) {
  const { slug } = await params;
  const post = getPost("vi", slug);
  if (!post) notFound();
  return <NewsPostView post={post} lang="vi" />;
}
