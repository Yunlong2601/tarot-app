import { test } from "node:test";
import assert from "node:assert/strict";
import { computeBazi, parseBirthInput, SAMPLE_BIRTH, todayAlmanac } from "../src/lib/bazi.ts";

test("sample BaZi chart has four pillars, nayin, ten gods and five-element counts", () => {
  const chart = computeBazi(SAMPLE_BIRTH);
  assert.equal(chart.pillars.length, 4);
  assert.equal(chart.pillars[0]!.ganZhi, "庚午");
  assert.equal(chart.pillars[2]!.gan, "庚");
  assert.equal(chart.dayMaster, "庚");
  assert.equal(chart.zodiac, "马");
  assert.ok(chart.pillars.every((p) => p.naYin && p.wuXing && p.shiShenGan));
  const total = Object.values(chart.elements).reduce((a, b) => a + b, 0);
  assert.equal(total, 8);
});

test("lunar birth input converts to the same solar day as the sample", () => {
  const lunar = computeBazi({ calendar: "lunar", year: 1990, month: 4, day: 21, hour: 10, minute: 30 });
  const solar = computeBazi(SAMPLE_BIRTH);
  assert.equal(lunar.pillars.map((p) => p.ganZhi).join(""), solar.pillars.map((p) => p.ganZhi).join(""));
});

test("invalid birth details are rejected before calculation", () => {
  assert.equal(parseBirthInput({ year: 1990, month: 13, day: 1 }), null);
  assert.equal(parseBirthInput({ year: 1800, month: 1, day: 1 }), null);
});

test("today's almanac includes yi and ji lists", () => {
  const day = todayAlmanac(new Date("2026-12-26T12:00:00Z"));
  assert.ok(day.yi.length > 0);
  assert.ok(day.ji.length > 0);
  assert.ok(day.lunarChinese);
});
