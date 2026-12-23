"use client";

import { useEffect, useId, useSyncExternalStore } from "react";
import Script from "next/script";
import {
  APOLLO_APP_ID,
  APOLLO_SCRIPT_ID,
  getConsentServerSnapshot,
  getConsentStorageSnapshot,
  isApolloConsented,
  isApolloTrackerPresent,
  parseConsentRaw,
  subscribeToConsent,
} from "@/lib/cookieConsent";

export function ApolloTracker() {
  const snapshot = useSyncExternalStore(
    subscribeToConsent,
    getConsentStorageSnapshot,
    getConsentServerSnapshot,
  );
  const allowed = snapshot !== null && isApolloConsented(parseConsentRaw(snapshot));
  const cacheBust = useId().replace(/:/g, "");

  useEffect(() => {
    if (!allowed && isApolloTrackerPresent()) {
      window.location.reload();
    }
  }, [allowed]);

  if (!allowed) return null;

  return (
    <Script
      id={APOLLO_SCRIPT_ID}
      src={`https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=${cacheBust}`}
      strategy="afterInteractive"
      onLoad={() => {
        window.trackingFunctions?.onLoad({ appId: APOLLO_APP_ID });
      }}
    />
  );
}
