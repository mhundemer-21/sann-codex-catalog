import { useMemo } from "react";
import { useLocation } from "react-router-dom";

export type UtmParams = Record<string, string>;

let capturedUtmParams: UtmParams = {};

const TRACKED_QUERY_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export const useUtmParams = (): UtmParams => {
  const location = useLocation();

  return useMemo(() => {
    const params = new URLSearchParams(location.search);
    const nextParams: UtmParams = {};
    TRACKED_QUERY_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) nextParams[key] = value;
    });
    if (Object.keys(nextParams).length > 0) capturedUtmParams = nextParams;
    return capturedUtmParams;
  }, [location.search]);
};
