import { test } from "node:test";
import assert from "node:assert/strict";
import { computeNatal, computeSynastry, natalMarkdown, parseNatalInput, SAMPLE_BIRTH, SAMPLE_PARTNER } from "../src/lib/natal-chart.ts";
import { natalWheelSvg } from "../src/lib/natal-wheel.ts";

test("sample Singapore chart has Cancer Sun, houses, nodes and major aspects", () => {
  const chart = computeNatal(SAMPLE_BIRTH);
  const sun = chart.planets.find((p) => p.key === "sun")!;
  const moon = chart.planets.find((p) => p.key === "moon")!;
  assert.equal(sun.signKey, "cancer");
  assert.equal(moon.signKey, "aries");
  assert.equal(chart.ascendant.signKey, "scorpio");
  assert.equal(chart.houses.length, 12);
  assert.ok(chart.planets.some((p) => p.key === "northnode"));
  assert.ok(chart.aspects.length > 0);
  assert.equal(chart.timezone, "Asia/Singapore");
});

test("sidereal toggle shifts the sample Sun out of tropical Cancer", () => {
  const tropical = computeNatal(SAMPLE_BIRTH);
  const sidereal = computeNatal({ ...SAMPLE_BIRTH, zodiac: "sidereal" });
  assert.equal(tropical.planets.find((p) => p.key === "sun")!.signKey, "cancer");
  assert.notEqual(sidereal.planets.find((p) => p.key === "sun")!.signKey, "cancer");
});

test("synastry lists Sun Moon Venus Mars contacts without a score", () => {
  const a = computeNatal(SAMPLE_BIRTH);
  const b = computeNatal(SAMPLE_PARTNER);
  const hits = computeSynastry(a, b);
  assert.ok(hits.every((h) => ["sun", "moon", "venus", "mars"].includes(h.a) && ["sun", "moon", "venus", "mars"].includes(h.b)));
  const md = natalMarkdown(a, {
    title: "Natal chart",
    disclaimer: "Entertainment only.",
    big3: "Big 3",
    sun: "Sun",
    moon: "Moon",
    rising: "Rising",
    planets: "Planets",
    houses: "Houses",
    aspects: "Aspects",
    prompts: "Prompts",
    timezone: "Timezone",
    body: (k) => k,
    sign: (k) => k,
    aspect: (k) => k,
    promptLines: ["Reflect."],
  }, { title: "Synastry", chart: b, hits });
  assert.match(md, /Entertainment only/);
  assert.match(md, /Synastry/);
  assert.doesNotMatch(md, /score/i);
});

test("invalid birth details and coordinates are rejected", () => {
  assert.equal(parseNatalInput({ ...SAMPLE_BIRTH, month: 13 }), null);
  assert.equal(parseNatalInput({ ...SAMPLE_BIRTH, latitude: 120 }), null);
  assert.equal(parseNatalInput({ ...SAMPLE_BIRTH, day: 31, month: 2 }), null);
});

test("SVG wheel includes sign glyphs and the sample Ascendant", () => {
  const svg = natalWheelSvg(computeNatal(SAMPLE_BIRTH), { title: "Natal wheel" });
  assert.match(svg, /<svg /);
  assert.match(svg, /ASC /);
  assert.match(svg, /SCO/);
});
