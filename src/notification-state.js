const SEEN_PETS_KEY = "pawmatchNotificationSeenPetIds";

export function readSeenPetIds(storage) {
  const saved = storage.getItem(SEEN_PETS_KEY);
  if (saved === null) return null;
  const ids = JSON.parse(saved);
  if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string" && id.length > 0)) {
    throw new Error("Invalid saved pet notification state");
  }
  return ids;
}

export function petIds(pets) {
  if (!Array.isArray(pets) || !pets.every((pet) => typeof pet?.id === "string" && pet.id.length > 0)) {
    throw new Error("Invalid pet list received for notifications");
  }
  return pets.map((pet) => pet.id);
}

export function unseenPets(pets, seenIds) {
  const seen = new Set(seenIds);
  return pets.filter((pet) => !seen.has(pet.id));
}

export function saveSeenPetIds(storage, ids) {
  storage.setItem(SEEN_PETS_KEY, JSON.stringify([...new Set(ids)]));
}

export { SEEN_PETS_KEY };
