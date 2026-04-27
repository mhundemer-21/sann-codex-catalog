import { useEffect, useState } from "react";

const COOKIE_CONSENT_KEY = "sann_codex_cookie_consent";

export type CookieConsentState = "accepted" | "declined" | "unset";

export const useCookieConsent = () => {
  const [consent, setConsent] = useState<CookieConsentState>("unset");

  useEffect(() => {
    const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (saved === "accepted" || saved === "declined") setConsent(saved);
  }, []);

  const updateConsent = (nextConsent: Exclude<CookieConsentState, "unset">) => {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, nextConsent);
    setConsent(nextConsent);
  };

  return { consent, accept: () => updateConsent("accepted"), decline: () => updateConsent("declined") };
};
