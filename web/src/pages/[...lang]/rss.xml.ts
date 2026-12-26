import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { SITE_URL } from "../../config.ts";
import { blogPosts } from "../../lib/blog.ts";
import { i18n, LOCALES, prefix, type Locale } from "../../i18n/index.ts";

export function getStaticPaths() {
  return LOCALES.filter((lang) => lang !== "en").map((lang) => ({ params: { lang }, props: { lang } }));
}

export const GET: APIRoute = async (context) => {
  const lang = ((context.props as { lang?: Locale }).lang ?? context.params.lang) as Locale;
  const posts = await blogPosts(lang);
  const F = i18n(lang).funnel;
  return rss({
    title: F.blogTitle,
    description: F.blogDescription,
    site: context.site ?? SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/${prefix(lang)}blog/${post.data.route}`.replace(/\/+/g, "/"),
    })),
    customData: `<language>${i18n(lang).tag}</language>`,
    trailingSlash: false,
  });
};
