// Per-visitor localStorage flags. Every access is wrapped: storage can throw
// (private mode, blocked site data) and these are conveniences only.

export const FORM_SUBMITTED_KEY = "om:form-submitted";
export const PROMO_SEEN_KEY = "om:promo-seen";

export function getFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

export function setFlag(key: string) {
  try {
    window.localStorage.setItem(key, new Date().toISOString());
  } catch {
    // Ignore — worst case the visitor sees the promo again.
  }
}

/** Call after any successful form submission; suppresses the homepage promo. */
export function markFormSubmitted() {
  setFlag(FORM_SUBMITTED_KEY);
}
