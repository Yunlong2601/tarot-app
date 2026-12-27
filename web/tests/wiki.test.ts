import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  PRACTICES,
  PRACTICE_IDS,
  WIKI_ARTICLES,
  articleByPath,
  articlesFor,
  relatedArticles,
  wikiSearchDocs,
  wikiSitemapPaths,
} from "../src/data/wiki/index.ts";

describe("wiki catalog", () => {
  it("covers the seven practices in English and Simplified Chinese", () => {
    assert.deepEqual(PRACTICES.map((item) => item.id), [...PRACTICE_IDS]);
    for (const practice of PRACTICES) {
      assert.ok(practice.en.name && practice.zh.name);
      assert.ok(articlesFor(practice.id).length > 0, practice.id);
    }
  });

  it("keeps unique practice/slug pairs and complete bilingual copy", () => {
    const keys = new Set<string>();
    for (const item of WIKI_ARTICLES) {
      const key = `${item.practice}/${item.slug}`;
      assert.equal(keys.has(key), false, key);
      keys.add(key);
      for (const copy of [item.en, item.zh]) {
        assert.ok(copy.title.trim());
        assert.ok(copy.summary.trim());
        assert.ok(copy.keywords.length > 0);
        assert.ok(copy.overview.length > 0);
        assert.ok(copy.meaning.length > 0);
        assert.equal(copy.prompts.length, 3);
        assert.ok(copy.faq.length >= 2);
      }
    }
  });

  it("resolves every related wiki link", () => {
    for (const item of WIKI_ARTICLES) {
      for (const key of item.related) {
        const [practice, slug] = key.split("/");
        assert.ok(articleByPath(practice!, slug!), `${item.practice}/${item.slug} -> ${key}`);
      }
      assert.equal(relatedArticles(item).length, item.related.filter((key) => articleByPath(...(key.split("/") as [string, string]))).length);
    }
  });

  it("searches English and Chinese titles, keywords and summaries", () => {
    const docs = wikiSearchDocs("en");
    const hay = (q: string) => docs.filter((doc) => [doc.title, doc.titleAlt, doc.summary, doc.summaryAlt, ...doc.keywords].join(" ").toLowerCase().includes(q.toLowerCase()));
    assert.ok(hay("Five Elements").length + hay("五行").length > 0);
    assert.ok(hay("紫微").length > 0);
    assert.ok(hay("Life Path 11").length > 0);
    assert.ok(hay("乾").length > 0);
  });

  it("lists hub, practice and article paths for the sitemap", () => {
    const paths = wikiSitemapPaths();
    assert.ok(paths.includes("wiki"));
    assert.ok(paths.includes("wiki/bazi"));
    assert.ok(paths.includes("wiki/bazi/wood"));
    assert.equal(paths.length, 1 + PRACTICES.length + WIKI_ARTICLES.length);
  });

  it("points live tools at existing routes and unfinished tools at /tools", () => {
    const tools = Object.fromEntries(PRACTICES.map((item) => [item.id, item.toolPath]));
    assert.equal(tools.tarot, "read");
    assert.equal(tools.bazi, "tools/bazi");
    assert.equal(tools.ziwei, "tools/ziwei");
    assert.equal(tools.numerology, "tools/life-path");
    assert.equal(tools["western-astrology"], "tools/natal-chart");
    assert.equal(tools["human-design"], "tools/human-design");
    assert.equal(tools["i-ching"], "tools/i-ching");
  });
});
