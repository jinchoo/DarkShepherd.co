"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  COOKIE_PREFERENCES_OPEN_EVENT,
  getConsentServerSnapshot,
  getConsentStorageSnapshot,
  hasCurrentConsent,
  isApolloConsented,
  parseConsentRaw,
  persistConsentChoice,
  subscribeToConsent,
} from "@/lib/cookieConsent";

function notifyBannerLayoutChange() {
  window.dispatchEvent(new Event("resize"));
}

export function CookieConsent() {
  const snapshot = useSyncExternalStore(
    subscribeToConsent,
    getConsentStorageSnapshot,
    getConsentServerSnapshot,
  );
  const ready = snapshot !== null;
  const stored = ready ? parseConsentRaw(snapshot) : null;
  const currentConsent = hasCurrentConsent(stored);
  const needsUpdatedConsent = stored === "legacy";

  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [canDismissPreferences, setCanDismissPreferences] = useState(false);
  const [apolloEnabled, setApolloEnabled] = useState(false);

  const bannerVisible = ready && (!currentConsent || preferencesOpen);

  useEffect(() => {
    const openPreferences = () => {
      const latest = parseConsentRaw(getConsentStorageSnapshot());
      setApolloEnabled(isApolloConsented(latest));
      setCanDismissPreferences(hasCurrentConsent(latest));
      setPreferencesOpen(true);
    };

    window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, openPreferences);
    return () => {
      window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, openPreferences);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    notifyBannerLayoutChange();
  }, [ready, bannerVisible, preferencesOpen]);

  function applyChoice(apollo: boolean) {
    const { reloadRequired } = persistConsentChoice(apollo);
    setApolloEnabled(apollo);
    setCanDismissPreferences(false);
    setPreferencesOpen(false);

    if (reloadRequired) {
      window.location.reload();
    }
  }

  if (!bannerVisible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 rounded-2xl border border-amber-300/20 bg-[#0a0f1f]/95 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-6">
        {preferencesOpen ? (
          <>
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-slate-100">Cookie Preferences</p>
              <p className="text-sm leading-relaxed text-slate-300/90">
                Choose whether DarkShepherd may use Apollo.io to identify visiting
                companies. Essential cookies stay on because they are required for
                the website to function. See our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-amber-300 underline-offset-2 hover:underline"
                >
                  Privacy & Data Protection
                </Link>{" "}
                and{" "}
                <Link
                  href="/cookie-policy"
                  className="font-medium text-amber-300 underline-offset-2 hover:underline"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-slate-100">Essential cookies</p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Required for website functionality and security.
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
                  Always on
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-slate-100">
                    Apollo visitor identification
                  </span>
                  <span className="text-xs leading-relaxed text-slate-400">
                    Allows Apollo.io to identify companies visiting this marketing
                    website. This stays off unless you turn it on.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={apolloEnabled}
                  onChange={(event) => setApolloEnabled(event.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-amber-400"
                />
              </label>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              {canDismissPreferences ? (
                <button
                  type="button"
                  onClick={() => {
                    setPreferencesOpen(false);
                    setCanDismissPreferences(false);
                  }}
                  className="order-3 rounded-full px-5 py-2 text-sm font-medium text-slate-300 transition hover:text-amber-300 sm:order-1"
                >
                  Cancel
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => applyChoice(false)}
                className="order-2 rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => applyChoice(apolloEnabled)}
                className="order-1 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.45)] transition hover:brightness-110 sm:order-3"
              >
                Save Preferences
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm leading-relaxed text-slate-300/90">
              {needsUpdatedConsent
                ? "We updated our cookie practices to include Apollo.io visitor identification. Previously saved choices do not cover this tracking, so please review your consent. "
                : null}
              We use cookies and similar technologies to improve site performance
              and, with your consent, to identify visiting companies through
              Apollo.io. By clicking “Accept All,” you consent to the use of
              cookies as described in our{" "}
              <Link
                href="/privacy"
                className="font-medium text-amber-300 underline-offset-2 hover:underline"
              >
                Privacy & Data Protection
              </Link>{" "}
              and{" "}
              <Link
                href="/cookie-policy"
                className="font-medium text-amber-300 underline-offset-2 hover:underline"
              >
                Cookie Policy
              </Link>
              .
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setApolloEnabled(false);
                  setCanDismissPreferences(false);
                  setPreferencesOpen(true);
                }}
                className="order-3 rounded-full px-5 py-2 text-sm font-medium text-slate-300 transition hover:text-amber-300 sm:order-1"
              >
                Manage Preferences
              </button>
              <button
                type="button"
                onClick={() => applyChoice(false)}
                className="order-2 rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => applyChoice(true)}
                className="order-1 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.45)] transition hover:brightness-110 sm:order-3"
              >
                Accept All
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
