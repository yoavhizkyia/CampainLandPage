/**
 * Fetch total donations from payment provider API
 *
 * Integration options:
 * 1. PayPlus API
 * 2. Tranzila API
 * 3. Custom backend endpoint
 */

export interface DonationStats {
  totalRaised: number;
  donationCount: number;
  lastUpdated: string;
}

/**
 * Fetch donation statistics from your backend or payment provider
 */
export async function fetchDonationTotal(): Promise<DonationStats | null> {
  try {
    // OPTION 1: Fetch from your own backend API
    // const response = await fetch('https://your-backend.com/api/campaign/sarah/stats');

    // OPTION 2: Fetch from payment provider (requires CORS-enabled API or backend proxy)
    // const response = await fetch('https://api.payplus.co.il/v1/campaigns/YOUR_CAMPAIGN_ID/stats', {
    //   headers: {
    //     'Authorization': 'Bearer YOUR_API_KEY'
    //   }
    // });

    // OPTION 3: For now, return null (use static config value)
    return null;

    // Example response format:
    // const data = await response.json();
    // return {
    //   totalRaised: data.total,
    //   donationCount: data.count,
    //   lastUpdated: new Date().toISOString()
    // };
  } catch (error) {
    console.error("Failed to fetch donation total:", error);
    return null;
  }
}

/**
 * Fetch with retry logic
 */
export async function fetchDonationTotalWithRetry(
  maxRetries = 3
): Promise<DonationStats | null> {
  for (let i = 0; i < maxRetries; i++) {
    const result = await fetchDonationTotal();
    if (result) return result;

    // Wait before retry
    await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
  }
  return null;
}
