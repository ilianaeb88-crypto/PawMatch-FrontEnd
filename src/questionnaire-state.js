const COMPLETION_KEY_PREFIX = "pawmatchQuestionnaireCompleted:";
const RANKING_COMPLETION_KEY_PREFIX = "pawmatchRankingCompleted:";
const LEGACY_COMPLETION_KEY = "questionnaireCompleted";

function getCompletionKey() {
  const account = JSON.parse(localStorage.getItem("pawmatchAccount") || "null");
  const email = typeof account?.email === "string" ? account.email.trim().toLowerCase() : "";
  return `${COMPLETION_KEY_PREFIX}${encodeURIComponent(email || "guest")}`;
}

export function isQuestionnaireComplete() {
  const completionKey = getCompletionKey();
  const savedCompletion = localStorage.getItem(completionKey);
  if (savedCompletion !== null) return savedCompletion === "true";

  if (completionKey !== `${COMPLETION_KEY_PREFIX}guest`) return false;
  if (localStorage.getItem(LEGACY_COMPLETION_KEY) !== "true") return false;

  localStorage.setItem(completionKey, "true");
  localStorage.removeItem(LEGACY_COMPLETION_KEY);
  return true;
}

export function hasCompletedRanking() {
  const accountKey = getCompletionKey().slice(COMPLETION_KEY_PREFIX.length);
  return localStorage.getItem(`${RANKING_COMPLETION_KEY_PREFIX}${accountKey}`) === "true";
}

export function markRankingComplete() {
  const accountKey = getCompletionKey().slice(COMPLETION_KEY_PREFIX.length);
  localStorage.setItem(`${RANKING_COMPLETION_KEY_PREFIX}${accountKey}`, "true");
}

export function clearRankingCompletion() {
  const accountKey = getCompletionKey().slice(COMPLETION_KEY_PREFIX.length);
  localStorage.removeItem(`${RANKING_COMPLETION_KEY_PREFIX}${accountKey}`);
}

export function markQuestionnaireComplete() {
  localStorage.setItem(getCompletionKey(), "true");
  localStorage.removeItem(LEGACY_COMPLETION_KEY);
}
