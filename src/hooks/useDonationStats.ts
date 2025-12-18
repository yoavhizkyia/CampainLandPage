import { useState, useEffect } from "react";
import {
  fetchDonationTotal,
  type DonationStats,
} from "../utils/fetchDonationTotal";

/**
 * Hook to fetch and manage live donation statistics
 */
export function useDonationStats(staticAmount: number) {
  const [stats, setStats] = useState<DonationStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadStats() {
      try {
        setIsLoading(true);
        const data = await fetchDonationTotal();

        if (mounted) {
          if (data) {
            setStats(data);
          }
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError(err as Error);
          setIsLoading(false);
        }
      }
    }

    loadStats();

    // Optional: Auto-refresh every 5 minutes
    const interval = setInterval(loadStats, 5 * 60 * 1000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  // Return live data if available, otherwise fall back to static config
  return {
    raisedAmount: stats?.totalRaised ?? staticAmount,
    donationCount: stats?.donationCount,
    lastUpdated: stats?.lastUpdated,
    isLoading,
    error,
    isLive: stats !== null,
  };
}
