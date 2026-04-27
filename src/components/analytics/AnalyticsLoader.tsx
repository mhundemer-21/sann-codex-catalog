import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import { trackEvent } from "@/lib/analytics";

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined;
const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

const loadScript = (id: string, src: string) => {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

export const AnalyticsLoader = () => {
  const { consent } = useCookieConsent();
  const location = useLocation();

  useEffect(() => {
    if (consent !== "accepted") return;
    if (GA_MEASUREMENT_ID) {
      loadScript("ga4-loader", `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);
      window.gtag = window.gtag ?? ((...args) => {
        window.dataLayer = window.dataLayer ?? [];
        window.dataLayer.push(args);
      });
      window.gtag("js", new Date());
      window.gtag("config", GA_MEASUREMENT_ID, { page_path: location.pathname });
    }
    if (META_PIXEL_ID && !window.fbq) {
      window.fbq = (command, eventName, payload) => {
        window.dataLayer = window.dataLayer ?? [];
        window.dataLayer.push(["fbq", command, eventName, payload]);
      };
      window.fbq("init", META_PIXEL_ID);
    }
  }, [consent, location.pathname]);

  useEffect(() => {
    if (consent === "accepted") trackEvent("page_view", { path: location.pathname });
  }, [consent, location.pathname]);

  return null;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}
