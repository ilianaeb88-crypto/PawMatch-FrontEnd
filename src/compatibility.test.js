import test from "node:test";
import assert from "node:assert/strict";
import { getCompatibility } from "./compatibility.js";

const answers = new Map([
  ["selectedPath", "adopt"],
  ["selectedPet", "dog"],
]);
globalThis.localStorage = { getItem: (key) => answers.get(key) ?? null };

const pet = { id: "sheet-test", name: "Test", animal: "Dog", path: "Adoption" };

test("household compatibility scores imported friendliness independently", () => {
  for (const [ownership, cats, dogs, expected] of [
    ["cat", true, false, [["Owns a Cat", 4, "Good with cats"]]],
    ["cat", false, true, [["Owns a Cat", 0, "Not good with cats"]]],
    ["dog", false, true, [["Owns a Dog", 4, "Good with dogs"]]],
    ["dog", true, false, [["Owns a Dog", 0, "Not good with dogs"]]],
    ["dog-and-cat", true, true, [["Owns a Cat", 4, "Good with cats"], ["Owns a Dog", 4, "Good with dogs"]]],
    ["dog-and-cat", false, true, [["Owns a Cat", 0, "Not good with cats"], ["Owns a Dog", 4, "Good with dogs"]]],
    ["dog-and-cat", null, undefined, [["Owns a Cat", 2, undefined], ["Owns a Dog", 2, undefined]]],
    ["neither", true, true, []],
  ]) {
    answers.set("selectedOtherPets", ownership);
    const result = getCompatibility({ ...pet, friendlyWithCats: cats, friendlyWithDogs: dogs });
    const householdRows = result.rows.filter((row) => row.answer.startsWith("Owns a "));
    assert.deepEqual(householdRows.map((row) => [row.answer, row.earned, row.characteristic]), expected);
    assert.equal(result.earnedPoints, 30 + expected.reduce((sum, row) => sum + row[1], 0));
    assert.equal(result.totalPoints, 30 + expected.length * 4);
    assert.equal(result.percent, Math.round(result.earnedPoints / result.totalPoints * 100));
  }
});

test("demo profiles retain their existing household traits", () => {
  answers.set("selectedOtherPets", "dog-and-cat");
  const rows = getCompatibility("bear").rows.filter((row) => row.answer.startsWith("Owns a "));
  assert.deepEqual(rows.map((row) => row.earned), [0, 4]);
});
