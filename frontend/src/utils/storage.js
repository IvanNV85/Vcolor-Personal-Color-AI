export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'vcolor_accessToken',
  SESSION: 'vibeColor_authUser',
  PROFILE: 'vibeColor_userProfile',
  HISTORY: 'vibeColor_analysisHistory',
  SAVED_PRODUCTS: 'vibeColor_savedProducts',
  AFFILIATE_CLICKS: 'vibeColor_affiliateClicks',
  SUBSCRIPTION: 'vibeColor_subscription',
  SURVEY: 'vibeColor_surveyFeedback',
  GUEST_TRIAL: 'vcolor_guestTrial',
};

export function getAuthToken() {
  try {
    return (
      localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) ||
      sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) ||
      null
    );
  } catch {
    return null;
  }
}

export function setAuthToken(token, rememberMe = true) {
  try {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    sessionStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (!token) return;
    const target = rememberMe ? localStorage : sessionStorage;
    target.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  } catch {
    // Ignore storage errors
  }
}

export function clearAuthToken() {
  try {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    sessionStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  } catch {
    // Ignore storage errors
  }
}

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
