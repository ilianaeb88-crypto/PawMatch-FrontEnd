import test from "node:test";
import assert from "node:assert/strict";
import { profileSize } from "./profile-size.js";

test("formats a weight range without losing either endpoint", () => {
  assert.equal(profileSize({ weight: "7-11", size: "Small" }), "7-11lb");
  assert.equal(profileSize({ weight: " 7.5 – 11.5 lbs " }), "7.5-11.5lb");
  assert.equal(profileSize({ size: "7 - 11 lb" }), "7-11lb");
  assert.equal(profileSize({ size: "7-11lb" }), "7-11lb");
});

test("preserves existing non-range sizes and missing-value behavior", () => {
  assert.equal(profileSize({ weight: 7, size: "7 lb" }), "7 lb");
  assert.equal(profileSize({ size: "Small (10-30lb)" }), "Small (10-30lb)");
  assert.equal(profileSize({ size: "Unknown" }), "N/A");
  assert.equal(profileSize({ size: "  " }), "N/A");
  assert.equal(profileSize({}), "N/A");
});
