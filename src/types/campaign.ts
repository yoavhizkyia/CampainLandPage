export interface DonationAmount {
  value: number;
  label: string;
  checkoutUrl?: string;
}

export interface CampaignData {
  childName: string;
  headline: string;
  summary: string;
  story: string;
  goalAmount: number;
  raisedAmount: number;
  currency: string;
  currencySymbol: string;
  donationAmounts: DonationAmount[];
  defaultCheckoutUrl: string;
  checkoutUrlWithAmountParam?: string; // e.g., "?amount={AMOUNT}"

  nonprofitName: string;
  nonprofitRegistration: string;

  fundUsagePolicy: string;
  excessFundsPolicy: string;
  impossibleSurgeryPolicy: string;

  photoUrl?: string;
  photoConsent: string;

  contactPhone: string;
  contactWhatsApp: string;
  contactEmail: string;

  bankAccountNote: string;
  bankTransferDetails?: string;

  taxDeductibleInfo: string;

  shareMessage: string;

  lastUpdated: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export interface AnalyticsEvent {
  event: string;
  data?: Record<string, unknown>;
  timestamp: number;
}
