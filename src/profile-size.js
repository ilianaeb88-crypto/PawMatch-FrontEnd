function formatWeightRange(value) {
  if (typeof value !== "string") return null;
  const match = value.trim().match(/^(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)\s*(?:lbs?|pounds?)?$/i);
  return match ? `${match[1]}-${match[2]}lb` : null;
}

export function profileSize(pet) {
  const range = formatWeightRange(pet.weight) || formatWeightRange(pet.size);
  if (range) return range;
  return (pet.size !== "Unknown" && pet.size && String(pet.size).trim()) || "N/A";
}
