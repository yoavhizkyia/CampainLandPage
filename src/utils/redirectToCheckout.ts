import type { CampaignData } from "../types/campaign";
import { appendUTMToURL, getStoredUTMParams } from "./utm";
import { trackDonationEvent } from "./analytics";

/**
 * Redirect to hosted checkout with amount and UTM params
 */
export function redirectToCheckout(
  campaign: CampaignData,
  amount: number,
  amountType: "preset" | "custom"
): void {
  // Find if there's a specific checkout URL for this amount
  const specificAmount = campaign.donationAmounts.find(
    (a) => a.value === amount
  );
  let checkoutUrl = specificAmount?.checkoutUrl || campaign.defaultCheckoutUrl;

  if (!checkoutUrl) {
    console.error("No checkout URL configured");
    alert("מערכת התשלום לא מוגדרת. אנא צרו איתנו קשר ישירות.");
    return;
  }

  // Append amount if template exists
  if (campaign.checkoutUrlWithAmountParam && !specificAmount?.checkoutUrl) {
    const amountParam = campaign.checkoutUrlWithAmountParam.replace(
      "{AMOUNT}",
      amount.toString()
    );
    checkoutUrl += amountParam;
  }

  // Append UTM parameters
  const utmParams = getStoredUTMParams();
  const finalUrl = appendUTMToURL(checkoutUrl, utmParams);

  // Track the event
  trackDonationEvent("checkout_redirected", amount, amountType);

  // Redirect
  window.location.href = finalUrl;
}

/**
 * Validate donation amount
 */
export function validateAmount(value: string): {
  valid: boolean;
  error?: string;
  amount?: number;
} {
  const trimmed = value.trim();

  if (!trimmed) {
    return { valid: false, error: "אנא הזינו סכום" };
  }

  const num = Number(trimmed);

  if (isNaN(num)) {
    return { valid: false, error: "אנא הזינו מספר תקין" };
  }

  if (num <= 0) {
    return { valid: false, error: "הסכום חייב להיות גדול מ-0" };
  }

  if (num > 100000) {
    return {
      valid: false,
      error: "לתרומות מעל ₪100,000, אנא צרו איתנו קשר ישירות",
    };
  }

  return { valid: true, amount: num };
}
