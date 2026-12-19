import { getPets } from "./api.js";
import { ageText, esc, fallbackImage, imagesFor, useFallbackImages as enableFallbackImages, withSlowNotice } from "./pet-data.js";
import { petIds, readSeenPetIds, saveSeenPetIds, SEEN_PETS_KEY, unseenPets } from "./notification-state.js";

const link = document.querySelector('.profile-settings-sidebar a[href="notifications.html"]');
const grid = document.querySelector("#notifications-grid");
const status = document.querySelector("#notifications-status");
let loadedPets;

if (grid) enableFallbackImages(grid);

function showBadge() {
  link.querySelector(".notification-badge")?.remove();
  const count = unseenPets(loadedPets, readSeenPetIds(localStorage)).length;
  if (!count) return;
  const badge = document.createElement("span");
  badge.className = "notification-badge";
  badge.textContent = count;
  badge.setAttribute("aria-label", `${count} new ${count === 1 ? "pet" : "pets"}`);
  link.append(badge);
}

function cardHtml(pet) {
  return `
    <a class="profile-card" href="pet-profile.html?pet=${encodeURIComponent(pet.id)}&amp;from=notifications">
      <div class="profile-image-wrap"><img src="${esc(imagesFor(pet)[0])}" alt="${esc(pet.name)}, ${esc(pet.breed)}" class="profile-image" data-fallback="${esc(fallbackImage(pet))}" loading="lazy" referrerpolicy="no-referrer" /></div>
      <div class="profile-details">
        <h2>${esc(pet.name)}</h2>
        <p class="profile-type">${esc(pet.breed)}</p>
        <dl class="profile-facts"><div><dt>Gender</dt><dd>${esc(pet.gender)}</dd></div><div><dt>Age</dt><dd>${esc(ageText(pet.age))}</dd></div></dl>
      </div>
    </a>`;
}

async function init() {
  try {
    const seen = readSeenPetIds(localStorage);
    if (!link && seen !== null) return;

    loadedPets = status ? await withSlowNotice(status, getPets()) : await getPets();
    const ids = petIds(loadedPets);
    // Re-read after the request in case another tab initialized or cleared notifications.
    const currentSeen = readSeenPetIds(localStorage);
    if (currentSeen === null) {
      saveSeenPetIds(localStorage, ids);
      if (status) status.textContent = "There are no new pets right now.";
      return;
    }

    if (grid) {
      const newPets = unseenPets(loadedPets, currentSeen);
      grid.innerHTML = newPets.map(cardHtml).join("");
      saveSeenPetIds(localStorage, [...currentSeen, ...ids]);
      status.textContent = newPets.length ? "" : "There are no new pets right now.";
      return;
    }
    if (link) showBadge();
  } catch (error) {
    console.error("Could not load pet notifications:", error);
    if (status) {
      status.textContent = "We couldn't load new pet notifications. Please refresh the page to try again.";
    } else if (link) {
      const message = document.createElement("span");
      message.textContent = " (unavailable)";
      link.append(message);
    }
  }
}

window.addEventListener("storage", (event) => {
  if (event.key !== SEEN_PETS_KEY || !link || grid || !loadedPets) return;
  try {
    const seen = readSeenPetIds(localStorage);
    if (seen !== null) showBadge();
  } catch (error) {
    console.error("Could not update pet notifications:", error);
  }
});

init();
