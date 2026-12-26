import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/index.ts";

export type BlogPost = CollectionEntry<"blog">;

/** Article language for a site locale. Simplified and Traditional Chinese
 * share the Simplified Chinese articles; every other locale falls back to English. */
export const blogLang = (locale: Locale): "en" | "zh-hans" =>
  locale === "zh-hans" || locale === "zh-hant" ? "zh-hans" : "en";

export async function blogPosts(locale: Locale): Promise<BlogPost[]> {
  const lang = blogLang(locale);
  const posts = await getCollection("blog", ({ data }) => data.lang === lang);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function blogPost(locale: Locale, slug: string): Promise<BlogPost | undefined> {
  const posts = await blogPosts(locale);
  return posts.find((post) => post.data.route === slug);
}

export async function blogSlugs(): Promise<string[]> {
  const posts = await getCollection("blog");
  return [...new Set(posts.map((post) => post.data.route))];
}

export const blogPath = (slug?: string) => (slug ? `blog/${slug}` : "blog");
