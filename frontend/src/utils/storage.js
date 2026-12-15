export const STORAGE_KEYS = {
  ACCOUNTS: 'vibeColor_accounts',
  SESSION: 'vibeColor_authUser',
  PROFILE: 'vibeColor_userProfile',
  HISTORY: 'vibeColor_analysisHistory',
  SAVED_PRODUCTS: 'vibeColor_savedProducts',
  AFFILIATE_CLICKS: 'vibeColor_affiliateClicks',
  SUBSCRIPTION: 'vibeColor_subscription',
  SURVEY: 'vibeColor_surveyFeedback',
};

export function readStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}
