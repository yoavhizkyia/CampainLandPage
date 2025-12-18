import type { UTMParams } from "../types/campaign";

/**
 * Parse UTM parameters from current URL
 */
export function getUTMParams(): UTMParams {
  const params = new URLSearchParams(window.location.search);
  const utmParams: UTMParams = {};

  const utmKeys: (keyof UTMParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ];

  utmKeys.forEach((key) => {
    const value = params.get(key);
    if (value) {
      utmParams[key] = value;
    }
  });

  return utmParams;
}

/**
 * Store UTM params in sessionStorage for later use
 */
export function storeUTMParams(params: UTMParams): void {
  sessionStorage.setItem("utm_params", JSON.stringify(params));
}

/**
 * Retrieve stored UTM params from sessionStorage
 */
export function getStoredUTMParams(): UTMParams {
  const stored = sessionStorage.getItem("utm_params");
  return stored ? JSON.parse(stored) : {};
}

/**
 * Append UTM params to a URL
 */
export function appendUTMToURL(url: string, utmParams: UTMParams): string {
  const urlObj = new URL(url, window.location.origin);

  Object.entries(utmParams).forEach(([key, value]) => {
    if (value) {
      urlObj.searchParams.set(key, value);
    }
  });

  return urlObj.toString();
}

/**
 * Build a shareable URL with UTM parameters
 */
export function buildShareURL(
  baseUrl?: string,
  campaign: string = "share"
): string {
  const url = baseUrl || window.location.origin + window.location.pathname;
  const currentUTM = getStoredUTMParams();

  // Add share-specific UTM
  const shareUTM: UTMParams = {
    ...currentUTM,
    utm_medium: "social",
    utm_campaign: campaign,
  };

  return appendUTMToURL(url, shareUTM);
}
