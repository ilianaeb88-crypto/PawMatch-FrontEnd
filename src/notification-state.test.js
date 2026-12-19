import test from "node:test";
import assert from "node:assert/strict";
import { petIds, readSeenPetIds, saveSeenPetIds, SEEN_PETS_KEY, unseenPets } from "./notification-state.js";

function storage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test("existing pets form a baseline and only additions remain unseen until acknowledged", () => {
  const store = storage();
  const existing = [{ id: "old" }];
  assert.equal(readSeenPetIds(store), null);
  saveSeenPetIds(store, petIds(existing));
  assert.deepEqual(unseenPets(existing, readSeenPetIds(store)), []);

  const updated = [...existing, { id: "new" }, { id: "newer" }];
  assert.deepEqual(unseenPets(updated, readSeenPetIds(store)).map((pet) => pet.id), ["new", "newer"]);
  saveSeenPetIds(store, [...readSeenPetIds(store), ...petIds(updated)]);
  assert.deepEqual(unseenPets(updated, readSeenPetIds(store)), []);

  const later = [{ id: "old" }, { id: "newer" }, { id: "latest" }];
  assert.deepEqual(unseenPets(later, readSeenPetIds(store)).map((pet) => pet.id), ["latest"]);
  assert.deepEqual(readSeenPetIds(store), ["old", "new", "newer"]);
});

test("invalid saved state or pet data is reported instead of marking pets seen", () => {
  const store = storage();
  store.setItem(SEEN_PETS_KEY, "{}");
  assert.throws(() => readSeenPetIds(store), /Invalid saved/);
  assert.throws(() => petIds([{ name: "Missing ID" }]), /Invalid pet list/);
  assert.throws(() => petIds(null), /Invalid pet list/);
});
