"use client";

import { useEffect } from "react";
import { readConsent, removeAnalyticsCookies, startAnalytics } from "@/lib/analytics";

/** Starts analytics for visitors who allowed it on an earlier visit. */
export function AnalyticsTracker() {
  useEffect(() => {
    if (readConsent() === "granted") startAnalytics();
    else removeAnalyticsCookies();
  }, []);

  return null;
}
