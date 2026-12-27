import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { computeHumanDesign, humanDesignMarkdown, parseChartInput, SAMPLE_CHART } from "../src/lib/human-design.ts";
import { utcFromOffset } from "../src/lib/human-design-places.ts";
import { renderBodyGraphSvg } from "../src/lib/bodygraph.ts";

test("sample Human Design chart is a 5/1 Manifesting Generator with Sacral authority", () => {
  const chart = computeHumanDesign(SAMPLE_CHART);
  assert.equal(chart.engine, "astronomy-engine");
  assert.equal(chart.bodies.length, 13);
  assert.equal(chart.personalitySun.g, 32);
  assert.equal(chart.personalitySun.l, 5);
  assert.equal(chart.designSun.g, 56);
  assert.equal(chart.designSun.l, 1);
  assert.equal(chart.profile, "5/1");
  assert.equal(chart.type, "manifestingGenerator");
  assert.equal(chart.authority, "sacral");
  assert.deepEqual(chart.definedCenters, ["throat", "sacral", "spleen", "root"]);
  assert.deepEqual(
    chart.channels.map((ch) => `${ch.a}-${ch.b}`).sort(),
    ["20-34", "32-54", "42-53"],
  );
  assert.equal(chart.bodies.every((row) => row.personality.g >= 1 && row.design.l >= 1), true);
});

test("custom UTC offset matches the Pensacola sample when the offset is CDT", () => {
  const city = computeHumanDesign(SAMPLE_CHART);
  const custom = computeHumanDesign({
    date: "1993-10-18",
    time: "01:30",
    placeId: "custom",
    offsetHours: -5,
    offsetMinutes: 0,
  });
  assert.equal(custom.profile, city.profile);
  assert.equal(custom.type, city.type);
  assert.deepEqual(custom.channels.map((ch) => `${ch.a}-${ch.b}`), city.channels.map((ch) => `${ch.a}-${ch.b}`));
});

test("invalid birth details are rejected before calculation", () => {
  assert.equal(parseChartInput({ date: "1993-13-01", time: "01:30", placeId: "pensacola" }), null);
  assert.equal(parseChartInput({ date: "1799-01-01", time: "01:30", placeId: "pensacola" }), null);
  assert.equal(parseChartInput({ date: "1993-10-18", time: "25:00", placeId: "pensacola" }), null);
  assert.equal(parseChartInput({ date: "1993-10-18", time: "01:30", placeId: "custom", offsetHours: 20 }), null);
  assert.equal(parseChartInput({ date: "1993-10-18", time: "01:30:00", placeId: "pensacola" })?.time, "01:30");
  assert.deepEqual(utcFromOffset("1993-10-18", "01:30", -5), { date: "1993-10-18", time: "06:30" });
});

test("markdown export and BodyGraph SVG include the derived chart", () => {
  const chart = computeHumanDesign(SAMPLE_CHART);
  const md = humanDesignMarkdown(chart, {
    title: "Human Design chart",
    disclaimer: "Entertainment only.",
    type: "Type",
    strategy: "Strategy",
    authority: "Authority",
    profile: "Profile",
    definition: "Definition",
    defined: "Defined",
    open: "Open",
    channels: "Channels",
    personality: "Personality",
    design: "Design",
    body: "Body",
    gate: "Gate",
    prompts: "Prompts",
    typeName: "Manifesting Generator",
    strategyName: "Wait to respond, then inform",
    authorityName: "Sacral",
    definitionName: "Split definition",
    centerName: (id) => id,
    channelName: (ch) => ch.name,
    bodyName: (id) => id,
    promptLines: ["Pause before you start."],
    birthLine: "1993-10-18 01:30 · Pensacola",
  });
  assert.match(md, /Manifesting Generator/);
  assert.match(md, /32\.5/);
  const svg = renderBodyGraphSvg(chart, { defined: "Defined", open: "Open", center: (id) => id });
  assert.match(svg, /hd-bodygraph/);
  assert.match(svg, /is-defined/);
  assert.match(svg, /20/);
});

test("website sources never import the GPL moshier subpath", () => {
  const roots = ["src/lib", "src/scripts", "src/pages", "src/i18n"];
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (/\.(ts|js|astro|mjs)$/.test(entry.name)) {
        const text = readFileSync(path, "utf8");
        if (/from\s+['"]hd-chart-engine\/moshier['"]/.test(text) || /import\s*\(\s*['"]hd-chart-engine\/moshier['"]/.test(text)) hits.push(path);
      }
    }
  };
  for (const root of roots) walk(root);
  assert.deepEqual(hits, []);
});
