import { test } from "node:test";
import assert from "node:assert/strict";
import { NEWSLETTER_FORM_ACTION, PRO_CHECKOUT_URL } from "../src/config.ts";
import { checkoutConfigured, checkoutHref, newsletterConfigured, readingSheetPdf } from "../src/lib/funnel.ts";
import { reflectionMarkdown } from "../src/lib/workspace-export.ts";

test("newsletter and checkout stay unconfigured until the owner adds URLs", () => {
  assert.equal(NEWSLETTER_FORM_ACTION, "");
  assert.equal(PRO_CHECKOUT_URL, "");
  assert.equal(newsletterConfigured(), false);
  assert.equal(checkoutConfigured(), false);
  assert.equal(checkoutHref("en"), "/pro");
  assert.equal(checkoutHref("zh-hans"), "/zh-hans/pro");
});

test("reading sheet PDFs follow language", () => {
  assert.equal(readingSheetPdf("en"), "/downloads/reading-sheet-en.pdf");
  assert.equal(readingSheetPdf("zh-hans"), "/downloads/reading-sheet-zh-hans.pdf");
  assert.equal(readingSheetPdf("fr"), "/downloads/reading-sheet-en.pdf");
});

test("markdown export is Notion-friendly and keeps the disclaimer", () => {
  const md = reflectionMarkdown(
    {
      title: "Interpret my cards",
      question: "Your question (optional)",
      impression: "What do you notice first? (optional)",
      reflection: "My reflection",
      selectCard: "Choose a card",
      practiceHint: "These are reference meanings.",
      disclaimer: "For entertainment and self-reflection only.",
      upright: "Upright",
      reversed: "Reversed",
    },
    "Three cards",
    ["Situation", "Challenge", "Way forward"],
    {
      question: "What can I try?",
      impression: "A raised wand",
      reflection: "Start small.",
      cards: [
        { id: "major_01_magician", reversed: false },
        { id: "pentacles_02", reversed: true },
        { id: null, reversed: false },
      ],
    },
    {
      major_01_magician: { name: "The Magician", up: "Skill and tools.", rev: "Scattered effort." },
      pentacles_02: { name: "Two of Pentacles", up: "Juggling.", rev: "A rhythm that is hard to keep." },
    },
    ["Connect the cards"],
  );
  assert.match(md, /^# Interpret my cards/m);
  assert.match(md, /\*\*The Magician\*\* · Upright/);
  assert.match(md, /Two of Pentacles\*\* · Reversed/);
  assert.match(md, /_Choose a card_/);
  assert.match(md, /For entertainment and self-reflection only/);
});
