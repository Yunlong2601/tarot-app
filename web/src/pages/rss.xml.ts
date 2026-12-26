import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE_URL } from "../config.ts";
import { i18n } from "../i18n/index.ts";

export const GET: APIRoute = async (context) => {
  const posts = (await getCollection("blog", ({ data }) => data.lang === "en"))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const F = i18n("en").funnel;
  return rss({
    title: F.blogTitle,
    description: F.blogDescription,
    site: context.site ?? SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.data.route}`,
    })),
    customData: "<language>en</language>",
    trailingSlash: false,
  });
};
