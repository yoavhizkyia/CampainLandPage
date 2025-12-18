import React, { useState, useEffect } from "react";
import type { CampaignData } from "../types/campaign";
import { redirectToCheckout } from "../utils/redirectToCheckout";
import { trackDonationEvent } from "../utils/analytics";
import styles from "./StickyDonateBar.module.css";

interface StickyDonateBarProps {
  campaign: CampaignData;
  selectedAmount: number | null;
  isCustom: boolean;
}

export const StickyDonateBar: React.FC<StickyDonateBarProps> = ({
  campaign,
  selectedAmount,
  isCustom,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling down 400px
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDonateClick = () => {
    if (!selectedAmount) return;

    trackDonationEvent(
      "donate_clicked",
      selectedAmount,
      isCustom ? "custom" : "preset"
    );
    redirectToCheckout(
      campaign,
      selectedAmount,
      isCustom ? "custom" : "preset"
    );
  };

  if (!selectedAmount) return null;

  return (
    <div
      className={`${styles.stickyBar} ${isVisible ? styles.visible : ""}`}
      role="complementary"
      aria-label="Sticky donation bar"
    >
      <div className={styles.container}>
        <div className={styles.info}>
          <span className={styles.label}>התרומה שלכם</span>
          <span className={styles.amount}>
            {campaign.currencySymbol}
            {selectedAmount.toLocaleString()}
          </span>
        </div>
        <button
          className={styles.donateButton}
          onClick={handleDonateClick}
          aria-label={`תרמו ${
            campaign.currencySymbol
          }${selectedAmount.toLocaleString()}`}
        >
          תרמו עכשיו
        </button>
      </div>
    </div>
  );
};
