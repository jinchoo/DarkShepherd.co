export const COOKIE_CONSENT_STORAGE_KEY = "ds-cookie-consent";
export const COOKIE_CONSENT_VERSION = 2;
export const COOKIE_CONSENT_EVENT = "ds-cookie-consent-change";
export const COOKIE_PREFERENCES_OPEN_EVENT = "ds-cookie-preferences-open";
export const APOLLO_SCRIPT_ID = "apollo-website-tracker";
export const APOLLO_APP_ID = "6b2a0fdd8f073c00141d7540";

export type CookieConsentRecord = {
  version: number;
  essential: true;
  apollo: boolean;
  decidedAt: string;
};

export type StoredConsent = CookieConsentRecord | "legacy" | null;

function isConsentRecord(value: unknown): value is CookieConsentRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<CookieConsentRecord>;
  return (
    record.version === COOKIE_CONSENT_VERSION &&
    record.essential === true &&
    typeof record.apollo === "boolean" &&
    typeof record.decidedAt === "string"
  );
}

export function parseConsentRaw(raw: string | null): StoredConsent {
  if (!raw) return null;
  if (raw === "accepted" || raw === "declined" || raw === "preferences") {
    return "legacy";
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return isConsentRecord(parsed) ? parsed : "legacy";
  } catch {
    return "legacy";
  }
}

export function readStoredConsent(): StoredConsent {
  try {
    return parseConsentRaw(localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function getConsentStorageSnapshot(): string {
  try {
    return localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function getConsentServerSnapshot(): null {
  return null;
}

export function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, onStoreChange);

  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, onStoreChange);
  };
}

export function hasCurrentConsent(consent: StoredConsent = readStoredConsent()): boolean {
  return consent !== null && consent !== "legacy";
}

export function isApolloConsented(consent: StoredConsent = readStoredConsent()): boolean {
  return consent !== null && consent !== "legacy" && consent.apollo === true;
}

export function writeConsent(apollo: boolean): CookieConsentRecord {
  const record: CookieConsentRecord = {
    version: COOKIE_CONSENT_VERSION,
    essential: true,
    apollo,
    decidedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage failures (private mode, etc.).
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  }

  return record;
}

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(COOKIE_PREFERENCES_OPEN_EVENT));
  }
}

export function isApolloTrackerPresent(): boolean {
  if (typeof document === "undefined") return false;
  return Boolean(
    document.getElementById(APOLLO_SCRIPT_ID) ||
      document.querySelector('script[src*="assets.apollo.io/micro/website-tracker"]') ||
      window.trackingFunctions,
  );
}

export function clearApolloTrackingArtifacts() {
  if (typeof document === "undefined") return;

  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const cookie of cookies) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !/apollo/i.test(name)) continue;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
  }

  try {
    const keys = Object.keys(localStorage);
    for (const key of keys) {
      if (/apollo/i.test(key) && key !== COOKIE_CONSENT_STORAGE_KEY) {
        localStorage.removeItem(key);
      }
    }
  } catch {
    // Ignore storage failures (private mode, etc.).
  }
}

export function persistConsentChoice(apollo: boolean): { reloadRequired: boolean } {
  const previouslyAllowed = isApolloConsented();
  const trackerPresent = isApolloTrackerPresent();

  writeConsent(apollo);

  if (!apollo) {
    clearApolloTrackingArtifacts();
  }

  return {
    reloadRequired: previouslyAllowed && !apollo && trackerPresent,
  };
}
