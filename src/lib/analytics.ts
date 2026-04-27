export type AnalyticsEventName = "page_view" | "select_item" | "view_item" | "begin_checkout" | "purchase" | "notify_signup";

export type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event" | "config" | "js", target: string | Date, payload?: AnalyticsPayload) => void;
    fbq?: (command: "track" | "init", eventName: string, payload?: AnalyticsPayload) => void;
  }
}

export const trackEvent = (eventName: AnalyticsEventName, payload: AnalyticsPayload = {}) => {
  window.gtag?.("event", eventName, payload);
  if (eventName === "page_view") window.fbq?.("track", "PageView", payload);
  if (eventName === "begin_checkout") window.fbq?.("track", "InitiateCheckout", payload);
  if (eventName === "purchase") window.fbq?.("track", "Purchase", payload);
  if (eventName === "view_item") window.fbq?.("track", "ViewContent", payload);
};
