import { getDemoPet } from "./demo-pets.js";

export const compatibilityProfiles = {
  milo: { name: "Milo", traits: { Breed: "Border Collie Mix", Age: "3 Years Old", Gender: "Male", Weight: "45 Pounds", Activity: "Very Active", Trained: "Yes", Disability: "Not Disabled", Sociability: "Social", Path: "Adoption", Children: "Good with children", Cats: "Good with cats", Dogs: "Good with dogs", Exercise: "high" } },
  luna: { name: "Luna", traits: { Breed: "Domestic Shorthair", Age: "2 Years Old", Gender: "Female", Weight: "8 Pounds", Activity: "Moderately Active", Trained: "Yes", Disability: "Not Disabled", Sociability: "Reserved", Path: "Adoption", Children: "Good with children", Cats: "Good with cats", Dogs: "Good with dogs", Exercise: "low" } },
  bear: { name: "Bear", traits: { Breed: "Corgi Mix", Age: "5 Years Old", Gender: "Male", Weight: "35 Pounds", Activity: "Moderately Active", Trained: "Yes", Disability: "Not Disabled", Sociability: "Social", Path: "Foster", Children: "Good with children", Cats: "Not good with cats", Dogs: "Good with dogs", Exercise: "low" } },
  cleo: { name: "Cleo", traits: { Breed: "Calico", Age: "4 Years Old", Gender: "Female", Weight: "9 Pounds", Activity: "Non-Active", Trained: "Yes", Disability: "Not Disabled", Sociability: "Reserved", Path: "Adoption", Children: "Not good with children", Cats: "Good with cats", Dogs: "Not good with dogs", Exercise: "low" } },
  sayana: { name: "Sayana", traits: { Breed: "Pug", Age: "2 Years Old", Gender: "Female", Weight: "16 Pounds", Activity: "Moderately Active", Trained: "Yes", Disability: "Not Disabled", Sociability: "Social", Path: "Adoption", Children: "Good with children", Cats: "Good with cats", Dogs: "Good with dogs", Exercise: "low" } },
  genesis: { name: "Genesis", traits: { Breed: "Labrador Retriever Mix", Age: "5 Years Old", Gender: "Female", Weight: "60 Pounds", Trained: "No", Path: "Adoption" } },
};

const DOG_GROUPS = {
  Hound: ["Afghan Hound", "Basenji", "Basset Hound", "Beagle", "Bloodhound", "Borzoi", "Dachshund", "Greyhound", "Irish Wolfhound", "Norwegian Elkhound", "Otterhound", "Portuguese Podengo", "Rhodesian Ridgeback", "Saluki", "Sloughi", "Thai Ridgeback", "Whippet"],
  Terrier: ["Terrier", "Miniature Schnauzer", "Pit Bull"],
  Herding: ["Australian Cattle Dog", "Australian Shepherd", "Belgian Malinois", "Border Collie", "Collie", "Corgi", "German Shepherd", "Old English Sheepdog", "Puli", "Shetland Sheepdog"],
  Working: ["Akita", "Alaskan Malamute", "Bernese Mountain Dog", "Boxer", "Bullmastiff", "Cane Corso", "Doberman", "Dogue de Bordeaux", "German Pinscher", "Giant Schnauzer", "Great Dane", "Great Pyrenees", "Greater Swiss Mountain Dog", "Komondor", "Leonberger", "Mastiff", "Newfoundland", "Portuguese Water Dog", "Rottweiler", "Saint Bernard", "Samoyed", "Siberian Husky", "Standard Schnauzer"],
  Sporting: ["Brittany", "Chesapeake Bay Retriever", "Cocker Spaniel", "English Setter", "English Springer Spaniel", "German Shorthaired Pointer", "Golden Retriever", "Gordon Setter", "Irish Setter", "Labrador Retriever", "Lagotto Romagnolo", "Nova Scotia Duck Tolling Retriever", "Pointer", "Sussex Spaniel", "Vizsla", "Weimaraner", "Welsh Springer Spaniel", "Wirehaired Pointing Griffon", "Retriever"],
  Toy: ["Bichon Frise", "Brussels Griffon", "Cavalier King Charles Spaniel", "Chihuahua", "Chinese Crested", "Coton de Tulear", "Havanese", "Italian Greyhound", "Japanese Chin", "Lhasa Apso", "Maltese", "Miniature Pinscher", "Papillon", "Pekingese", "Pomeranian", "Poodle", "Pug", "Shih Tzu", "Tibetan Spaniel"],
};

export function getDogGroup(breed) {
  const name = String(breed || "").toLowerCase();
  if (!name) return undefined;
  const matches = Object.entries(DOG_GROUPS).flatMap(([group, breeds]) => breeds.filter((entry) => name.includes(entry.toLowerCase())).map((entry) => ({ group, length: entry.length })));
  return matches.sort((first, second) => second.length - first.length)[0]?.group;
}
const HOUSEHOLD_POINTS = 4;
const slug = (text) => String(text || "").trim().toLowerCase().replaceAll(" ", "-");
const rankPoints = (rank) => (rank >= 10 ? 2 : 16 - rank);

function buildAnswerDefinitions(petPrefix) {
  return [
    { label: "Gender", key: "selectedGender", values: { male: "Male", female: "Female", any: "No Preference" }, trait: "Gender" },
    { label: "Age", key: "selectedAge", values: { "less-than-6-months": "0-1 (Baby)", "1-3": "1-3 (Young)", "3-7": "3-7 (Adult)", "greater-than-7": "Greater than 7 (Senior)" }, trait: "Age" },
    { label: "Weight", key: petPrefix === "Cat" ? "selectedCatWeight" : "selectedWeight", format: (value) => `${value.replaceAll("greater-than-", "Greater than ")} Pounds`, trait: "Weight" },
    { label: "Breed", key: `selected${petPrefix}Breed`, trait: "Breed" },
    { label: "Hair Length", key: `selected${petPrefix}HairLength`, values: { "long-hair": "Long-Hair", "short-hair": "Short-Hair" }, trait: "Hair Length" },
    { label: "Activity Level", key: `selected${petPrefix}Activity`, values: { "very-active": "Very Active", "moderately-active": "Moderately Active", "non-active": "Non-Active", "no-preference": "No Preference" }, trait: "Activity" },
    { label: "House Training", key: `selected${petPrefix}HouseTraining`, values: { yes: "House Trained", no: "No Preference" }, trait: "Trained" },
    { label: "Disability", key: `selected${petPrefix}Disability`, values: { "not-disabled": "Not Disabled", "any-disability": "Any Disability" }, trait: "Disability" },
    ...(petPrefix === "Dog" ? [
      { label: "Dog Group", key: "selectedDogType", format: (value) => value.charAt(0).toUpperCase() + value.slice(1), trait: "Dog Group" },
      { label: "Protectivity", key: "selectedDogProtective", values: { protective: "Protective", "not-protective": "Not Protective" }, trait: "Protectivity" },
      { label: "Barking", key: "selectedDogBarking", values: { "does-not-matter": "Barking Does Not Matter", "does-not-bark": "Low Barking" }, trait: "Barking" },
      { label: "Shedding", key: "selectedDogShedding", values: { "does-not-shed": "Does Not Shed", "shedding-does-not-matter": "Shedding Does Not Matter" }, trait: "Shedding" },
    ] : []),
    { label: "Personality", key: `selected${petPrefix}Personality`, values: { social: "Social", reserved: "Reserved", "no-preference": "No Preference" }, trait: "Sociability" },
  ];
}

function getAnswerLabel(definition, value) {
  if (definition.values && definition.values[value]) return definition.values[value];
  if (definition.format) return definition.format(value);
  return value.replaceAll("-", " ");
}

function isNoPreferenceAnswer(definition, value) {
  const normalizedValue = value.trim().toLowerCase();
  return normalizedValue === "any"
    || normalizedValue === "no-preference"
    || normalizedValue === "any-disability"
    || normalizedValue === "not-protective"
    || normalizedValue.endsWith("does-not-matter")
    || getAnswerLabel(definition, value).trim().toLowerCase() === "no preference";
}

function matchesAnswer(profile, comparison) {
  const { key, value } = comparison;
  const trait = profile.traits[comparison.trait];
  if (!trait) return false;
  if (key === "selectedGender") return slug(trait) === value;
  if (key === "selectedAge") {
    const age = parseFloat(trait);
    if (value === "less-than-6-months") return age < 0.5;
    if (value === "1-3") return age >= 1 && age < 3;
    if (value === "3-7") return age >= 3 && age <= 7;
    return age > 7;
  }
  if (key === "selectedCatWeight") {
    const weight = parseFloat(trait);
    if (Number.isNaN(weight)) return false;
    if (value === "greater-than-25") return weight > 25;
    const [minimum, maximum] = value.split("-").map(Number);
    return weight >= minimum && weight <= maximum;
  }
  if (key === "selectedWeight") {
    const sizeByRange = { "0-10": "small", "10-30": "small", "30-70": "medium", "30-50": "medium", "50-70": "medium", "70-90": "large", "90-110": "large", "greater-than-110": "large" };
    const pounds = parseFloat(trait);
    const size = pounds <= 30 ? "small" : pounds <= 70 ? "medium" : "large";
    return sizeByRange[value] === size;
  }
  // Form breeds are free text ("German Shepherd and Husky Mix"), so a mention of the breed counts.
  if (key.endsWith("Breed")) return trait.toLowerCase().includes(value.toLowerCase());
  if (key.endsWith("HouseTraining")) return value !== "yes" || trait === "Yes";
  if (key.endsWith("Disability")) return value !== "not-disabled" || trait === "Not Disabled";
  return slug(trait) === value;
}

const CAT_DEMO_IDS = ["luna", "cleo"];
const ACTIVITY_LABELS = { "very-active": "Very Active", "moderately-active": "Moderately Active", "non-active": "Non-Active" };
const boolTrait = (value, yes, no) => (value === true ? yes : value === false ? no : undefined);

// Turns a pet from the API into the same trait shape as the hand-written profiles above.
// Traits the pet doesn't have are left out, and show as "Not provided" (half points).
export function compatibilityProfileFromPet(pet) {
  const species = pet.animal === "Cat" ? "Cat" : "Dog";
  const weight = Number(pet.weight) > 0 ? Number(pet.weight) : parseFloat(String(pet.size || "").replace(/[^\d.]+/g, " "));
  const coat = String(pet.coat || "").toLowerCase();
  const group = pet.akcGroup && pet.akcGroup !== "Unknown" ? pet.akcGroup : getDogGroup(pet.breed);
  const traits = {
    Breed: pet.breed || undefined,
    Age: Number(pet.age) > 0 ? `${pet.age} Years Old` : undefined,
    Gender: pet.gender || undefined,
    Weight: weight > 0 ? `${weight} Pounds` : undefined,
    "Hair Length": coat.includes("long") ? "Long-Hair" : coat.includes("short") ? "Short-Hair" : undefined,
    Activity: ACTIVITY_LABELS[pet.activity],
    Trained: boolTrait(pet.trained, "Yes", "No"),
    Disability: boolTrait(pet.disabled, "Disabled", "Not Disabled"),
    Sociability: pet.personality ? pet.personality.charAt(0).toUpperCase() + pet.personality.slice(1) : undefined,
    Path: pet.path || undefined,
    Children: boolTrait(pet.friendlyWithChildren, "Good with children", "Not good with children"),
    Cats: boolTrait(pet.friendlyWithCats, "Good with cats", "Not good with cats"),
    Dogs: boolTrait(pet.friendlyWithDogs, "Good with dogs", "Not good with dogs"),
    ...(species === "Dog" ? {
      "Dog Group": group,
      Protectivity: boolTrait(pet.protective, "Protective", "Not Protective"),
      Barking: boolTrait(pet.barking, "Barks", "Does Not Bark"),
      Shedding: boolTrait(pet.shedding, "Sheds", "Does Not Shed"),
    } : {}),
  };
  Object.keys(traits).forEach((key) => traits[key] === undefined && delete traits[key]);
  return { name: pet.name, species, traits };
}

// Accepts a demo pet id (e.g. "milo") or a pet object from the API.
export function getCompatibility(petOrId) {
  const isPetObject = petOrId && typeof petOrId === "object";
  const requestedId = isPetObject ? petOrId.id : petOrId;
  const demoProfileId = getDemoPet(requestedId)?.demoProfileId || requestedId;
  // The demo pets keep their richer hand-written profiles (children, cats, dogs...).
  const useDemo = Boolean(compatibilityProfiles[demoProfileId]) || !isPetObject;
  const profileId = useDemo ? (compatibilityProfiles[demoProfileId] ? demoProfileId : "milo") : requestedId;
  const petId = getDemoPet(requestedId) ? requestedId : profileId;
  const baseProfile = useDemo ? compatibilityProfiles[profileId] : compatibilityProfileFromPet(petOrId);
  const petPrefix = baseProfile.species || (CAT_DEMO_IDS.includes(profileId) ? "Cat" : "Dog");
  const dogGroup = petPrefix === "Dog" ? baseProfile.traits["Dog Group"] || getDogGroup(baseProfile.traits.Breed) : undefined;
  const profile = { ...baseProfile, traits: { ...baseProfile.traits, ...(dogGroup ? { "Dog Group": dogGroup } : {}) } };
  const savedRanks = JSON.parse(localStorage.getItem("answerRanks") || "{}");
  const answerOf = (key) => localStorage.getItem(key);

  const comparisons = buildAnswerDefinitions(petPrefix)
    .map((definition) => ({ ...definition, value: answerOf(definition.key) }))
    .filter((comparison) => comparison.value
      && Object.prototype.hasOwnProperty.call(savedRanks, comparison.key)
      && !isNoPreferenceAnswer(comparison, comparison.value))
    .sort((first, second) => savedRanks[first.key] - savedRanks[second.key]);

  const pathAnswer = answerOf("selectedPath");
  const speciesAnswer = answerOf("selectedPet");
  const rows = [
    {
      answer: pathAnswer === "foster" ? "Foster" : "Adopt",
      points: 15,
      matched: slug(profile.traits.Path) === (pathAnswer === "adopt" ? "adoption" : "foster"),
      characteristic: profile.traits.Path,
      hidden: true,
    },
    {
      answer: speciesAnswer === "cat" ? "Cat" : "Dog",
      points: 15,
      matched: speciesAnswer === petPrefix.toLowerCase(),
      characteristic: petPrefix,
      hidden: true,
    },
  ];
  comparisons.forEach((comparison) => {
    rows.push({
      answer: getAnswerLabel(comparison, comparison.value),
      points: rankPoints(savedRanks[comparison.key]),
      ranked: true,
      matched: matchesAnswer(profile, comparison),
      characteristic: comparison.trait === "Trained" && profile.traits.Trained === "Yes" ? "House Trained" : profile.traits[comparison.trait],
    });
  });
  if (answerOf("selectedChildrenUnderTwelve") === "yes") {
    rows.push({ points: HOUSEHOLD_POINTS, matched: profile.traits.Children?.startsWith("Good"), answer: "Has Children 12 or Under", characteristic: profile.traits.Children });
  }
  const otherPets = answerOf("selectedOtherPets");
  if (otherPets === "cat" || otherPets === "dog-and-cat") {
    rows.push({ points: HOUSEHOLD_POINTS, matched: profile.traits.Cats?.startsWith("Good"), answer: "Owns a Cat", characteristic: profile.traits.Cats });
  }
  if (otherPets === "dog" || otherPets === "dog-and-cat") {
    rows.push({ points: HOUSEHOLD_POINTS, matched: profile.traits.Dogs?.startsWith("Good"), answer: "Owns a Dog", characteristic: profile.traits.Dogs });
  }
  const yardAnswer = answerOf("selectedYardOrWalks");
  if (yardAnswer && petPrefix === "Dog") {
    const yardLabels = { "500-or-greater": "500sqft or Greater Yard", "less-than-500": "Less than 500sqft Yard", "daily-walks": "Daily Walks", "weekly-walks": "Weekly Walks", both: "Large Yard and Frequent Walks", neither: "No Large Yard or Daily Walks" };
    const canExercise = ["500-or-greater", "daily-walks", "both"].includes(yardAnswer);
    const needsExercise = profile.traits.Exercise === "high" || profile.traits.Activity === "Very Active" || parseFloat(profile.traits.Weight) > 70;
    let characteristic = "Low exercise needs";
    if (needsExercise) characteristic = canExercise ? "Hyper/Large - Your Space or Walks Are a Match" : "Hyper/Large - Needs More Space or Daily Walks";
    rows.push({ points: HOUSEHOLD_POINTS, matched: !needsExercise || canExercise, answer: yardLabels[yardAnswer] || yardAnswer, characteristic });
  }

  rows.forEach((row) => {
    if (!row.characteristic) row.earned = row.points / 2;
    else row.earned = row.matched ? row.points : 0;
  });
  const earnedPoints = rows.reduce((sum, row) => sum + row.earned, 0);
  const totalPoints = rows.reduce((sum, row) => sum + row.points, 0);
  const percent = totalPoints ? Math.round((earnedPoints / totalPoints) * 100) : 0;

  return { petId, profile, rows, earnedPoints, totalPoints, percent };
}
