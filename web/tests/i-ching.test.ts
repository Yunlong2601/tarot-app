import { test } from "node:test";
import assert from "node:assert/strict";
import {
  hexagramByBits,
  hexagramByNumber,
  interpretCast,
  lineFromCoins,
  nuclearBits,
  relatingBits,
  linesFromValues,
} from "../src/lib/i-ching.ts";
import { HEXAGRAMS } from "../src/lib/i-ching-hexagrams.ts";

test("every King Wen hexagram has English and Chinese reflection notes", () => {
  assert.equal(HEXAGRAMS.length, 64);
  HEXAGRAMS.forEach((h, i) => {
    assert.equal(h.n, i + 1);
    assert.ok(h.en && h.zh && h.enGuide && h.zhGuide);
  });
});

test("King Wen lookup covers all 64 unique hexagrams", () => {
  const seen = new Set<number>();
  for (let n = 0; n < 64; n++) {
    const bits = n.toString(2).padStart(6, "0");
    const hex = hexagramByBits(bits);
    assert.equal(hex.bits, bits);
    assert.equal(hexagramByNumber(hex.number).bits, bits);
    seen.add(hex.number);
  }
  assert.equal(seen.size, 64);
  assert.equal(hexagramByBits("111111").number, 1);
  assert.equal(hexagramByBits("000000").number, 2);
  assert.equal(hexagramByBits("101010").number, 63);
  assert.equal(hexagramByBits("010101").number, 64);
});

test("three-coin totals map to old/young yin and yang", () => {
  assert.equal(lineFromCoins([2, 2, 2]), 6);
  assert.equal(lineFromCoins([3, 2, 2]), 7);
  assert.equal(lineFromCoins([3, 3, 2]), 8);
  assert.equal(lineFromCoins([3, 3, 3]), 9);
});

test("changing lines produce the relating hexagram and nuclear lines 2-5", () => {
  // Six young yang lines: Qian, no change, nuclear Qian.
  const still = interpretCast([7, 7, 7, 7, 7, 7]);
  assert.equal(still.primary.number, 1);
  assert.equal(still.relating.number, 1);
  assert.equal(still.nuclear.number, 1);
  assert.deepEqual(still.changing, []);

  // Bottom line old yang: Qian → Gou (44).
  const moving = interpretCast([9, 7, 7, 7, 7, 7]);
  assert.equal(moving.primary.number, 1);
  assert.equal(moving.relating.number, 44);
  assert.deepEqual(moving.changing, [1]);

  const lines = linesFromValues([8, 7, 8, 7, 8, 7]);
  assert.equal(relatingBits(lines), "010101");
  assert.equal(nuclearBits("111111"), "111111");
  assert.equal(nuclearBits("101010"), "010101");
});
