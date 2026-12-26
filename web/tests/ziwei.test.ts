import { test } from "node:test";
import assert from "node:assert/strict";
import { computeZiwei, parseZiweiInput, SAMPLE_ZIWEI, ziweiExportMarkdown } from "../src/lib/ziwei.ts";

test("sample Zi Wei chart has 12 palaces and major stars", () => {
  const chart = computeZiwei(SAMPLE_ZIWEI, "zh-CN");
  assert.equal(chart.palaces.length, 12);
  assert.ok(chart.palaces.some((p) => p.name === "命宫"));
  assert.ok(chart.palaces.some((p) => p.majorStars.length > 0));
  assert.ok(chart.palaces.flatMap((p) => p.majorStars).some((s) => s.brightness));
  assert.match(chart.markdown, /紫微|命宫|十二/);
});

test("English chart export includes the disclaimer and palace prompts", () => {
  const chart = computeZiwei(SAMPLE_ZIWEI, "en-US");
  const md = ziweiExportMarkdown(chart, "Entertainment only.", { soul: "Reflect." }, (name) => name);
  assert.match(md, /Entertainment only/);
  assert.match(md, /Reflection prompts/);
});

test("invalid Zi Wei input is rejected", () => {
  assert.equal(parseZiweiInput({ ...SAMPLE_ZIWEI, timeIndex: 13 }), null);
  assert.equal(parseZiweiInput({ ...SAMPLE_ZIWEI, gender: "female", month: 0 }), null);
});
