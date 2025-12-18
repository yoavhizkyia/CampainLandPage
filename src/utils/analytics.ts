import type { AnalyticsEvent } from "../types/campaign";

/**
 * Track an analytics event
 * TODO: Integrate with GA4, Meta Pixel, or other analytics providers
 */
export function track(eventName: string, data?: Record<string, unknown>): void {
  const event: AnalyticsEvent = {
    event: eventName,
    data,
    timestamp: Date.now(),
  };

  // Current implementation: console log
  console.log("[Analytics Event]", event);

  // TODO: Integrate with real analytics
  // Example for GA4:
  // if (window.gtag) {
  //   window.gtag('event', eventName, data);
  // }

  // Example for Meta Pixel:
  // if (window.fbq) {
  //   window.fbq('track', eventName, data);
  // }

  // Store in dataLayer for GTM
  if (typeof window !== "undefined") {
    const w = window as Window & { dataLayer?: unknown[] };
    if (w.dataLayer) {
      w.dataLayer.push({
        event: eventName,
        ...data,
      });
    }
  }
}

/**
 * Track page view
 */
export function trackPageView(path?: string): void {
  track("page_view", {
    page_path: path || window.location.pathname,
    page_location: window.location.href,
  });
}

/**
 * Track donation flow events
 */
export function trackDonationEvent(
  action: "amount_selected" | "donate_clicked" | "checkout_redirected",
  amount?: number,
  amountType?: "preset" | "custom"
): void {
  track(`donation_${action}`, {
    amount,
    amount_type: amountType,
    currency: "ILS",
  });
}

/**
 * Track social share events
 */
export function trackShareEvent(platform: "whatsapp" | "copy_link"): void {
  track("share", {
    platform,
    content_type: "campaign",
  });
}

/**
 * Track FAQ interaction
 */
export function trackFAQInteraction(
  question: string,
  action: "open" | "close"
): void {
  track("faq_interaction", {
    question,
    action,
  });
}
