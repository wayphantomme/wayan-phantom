import { getAllPosts } from "../../data/posts";
import { blogCoverResponse, coverContentType, coverSize } from "../../lib/blogOg";

export const alt = "Wayan Phantom";
export const size = coverSize;
export const contentType = coverContentType;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return blogCoverResponse(slug);
}
