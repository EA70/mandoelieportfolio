import { connection } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Media, Post } from "@/payload-types";

export type BlogLocale = "fr" | "de";

export type BlogCard = {
  id: number;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingMinutes: number;
  category?: string;
  image: string;
  imageAlt: string;
  slug: string;
};

function getMedia(post: Post): Media | undefined {
  return typeof post.coverImage === "object" && post.coverImage
    ? post.coverImage
    : undefined;
}

function toBlogCard(post: Post): BlogCard {
  const media = getMedia(post);
  return {
    id: post.id,
    title: post.title,
    excerpt: post.excerpt ?? "",
    publishedAt: post.publishedAt ?? post.createdAt,
    readingMinutes: post.readingMinutes ?? 5,
    category: post.category ?? undefined,
    image: media?.url ?? post.coverImageURL ?? "/architectureLogiciel.jpg",
    imageAlt: media?.alt ?? post.title,
    slug: post.slug,
  };
}

export async function getPublishedBlogCards(
  locale: BlogLocale,
  limit?: number,
): Promise<BlogCard[]> {
  await connection();
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "posts",
      locale,
      depth: 1,
      ...(limit === undefined ? { pagination: false } : { limit }),
      overrideAccess: false,
      sort: "-publishedAt",
      where: {
        _status: {
          equals: "published",
        },
      },
    });

    return result.docs.filter((post) => post.title?.trim()).map(toBlogCard);
  } catch (error) {
    console.error("Could not load published posts from Payload CMS:", error);
    return [];
  }
}

export async function getPublishedBlogPost(
  slug: string,
  locale: BlogLocale,
): Promise<Post | undefined> {
  await connection();
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "posts",
      locale,
      depth: 1,
      limit: 1,
      overrideAccess: false,
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: "published" } },
        ],
      },
    });

    const post = result.docs[0];
    return post?.title?.trim() ? post : undefined;
  } catch (error) {
    console.error("Could not load a published Payload CMS post:", error);
    return undefined;
  }
}
