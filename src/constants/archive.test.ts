import assert from "node:assert/strict";
import { test } from "node:test";
import { ordinal } from "./archive.ts";

test("ordinal은 영어 서수 접미사를 붙인다", () => {
  for (const [n, expected] of [
    [33, "33rd"],
    [34, "34th"],
    [41, "41st"],
    [42, "42nd"],
    [11, "11th"],
    [12, "12th"],
    [13, "13th"],
    [111, "111th"],
    [101, "101st"],
  ] as const) {
    assert.equal(ordinal(n), expected);
  }
});
