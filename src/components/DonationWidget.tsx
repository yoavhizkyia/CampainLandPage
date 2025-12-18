import React, { useState, useMemo } from "react";
import type { CampaignData } from "../types/campaign";
import {
  validateAmount,
  redirectToCheckout,
} from "../utils/redirectToCheckout";
import { trackDonationEvent } from "../utils/analytics";
import styles from "./DonationWidget.module.css";

interface DonationWidgetProps {
  campaign: CampaignData;
}

export const DonationWidget: React.FC<DonationWidgetProps> = ({ campaign }) => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState(false);

  const { error, validatedAmount } = useMemo(() => {
    if (isCustom && customAmount) {
      const validation = validateAmount(customAmount);
      return {
        error: validation.valid ? "" : validation.error || "",
        validatedAmount: validation.valid ? validation.amount || null : null,
      };
    }
    return { error: "", validatedAmount: null };
  }, [customAmount, isCustom]);

  const handlePresetAmountClick = (amount: number) => {
    setIsCustom(false);
    setSelectedAmount(amount);
    setCustomAmount("");
    trackDonationEvent("amount_selected", amount, "preset");
  };

  const handleOtherClick = () => {
    setIsCustom(true);
    setSelectedAmount(null);
    trackDonationEvent("amount_selected", undefined, "custom");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
  };

  const handleDonateClick = () => {
    const amount = isCustom ? validatedAmount : selectedAmount;
    if (!amount) return;

    trackDonationEvent(
      "donate_clicked",
      amount,
      isCustom ? "custom" : "preset"
    );
    redirectToCheckout(campaign, amount, isCustom ? "custom" : "preset");
  };

  const displayAmount = isCustom ? validatedAmount : selectedAmount;
  const canDonate = displayAmount && displayAmount > 0 && !error;

  return (
    <div className={styles.donationWidget} id="donate">
      <h2 className={styles.title}>בחרו את סכום התרומה</h2>

      <div
        className={styles.amountSelector}
        role="group"
        aria-label="בחירת סכום תרומה"
      >
        {campaign.donationAmounts.map((amount) => (
          <button
            key={amount.value}
            className={`${styles.amountButton} ${
              !isCustom && selectedAmount === amount.value
                ? styles.selected
                : ""
            }`}
            onClick={() => handlePresetAmountClick(amount.value)}
            aria-pressed={!isCustom && selectedAmount === amount.value}
          >
            {amount.label}
          </button>
        ))}
        <button
          className={`${styles.amountButton} ${
            isCustom ? styles.selected : ""
          }`}
          onClick={handleOtherClick}
          aria-pressed={isCustom}
        >
          אחר
        </button>
      </div>

      {isCustom && (
        <div className={styles.customAmountSection}>
          <label htmlFor="customAmount" className={styles.customAmountLabel}>
            הכניסו סכום מותאם ({campaign.currencySymbol})
          </label>
          <input
            id="customAmount"
            type="number"
            inputMode="numeric"
            className={`${styles.customAmountInput} ${
              error ? styles.error : ""
            }`}
            value={customAmount}
            onChange={handleCustomAmountChange}
            placeholder="הכניסו סכום"
            aria-invalid={!!error}
            aria-describedby={error ? "amount-error" : undefined}
            autoFocus
          />
          {error && (
            <div className={styles.errorMessage} id="amount-error" role="alert">
              ⚠ {error}
            </div>
          )}
        </div>
      )}

      <button
        className={styles.donateButton}
        onClick={handleDonateClick}
        disabled={!canDonate}
        aria-disabled={!canDonate}
      >
        {displayAmount
          ? `תרמו ${campaign.currencySymbol}${displayAmount.toLocaleString()}`
          : "בחרו סכום"}
      </button>

      <div className={styles.secureNote}>
        <svg
          className={styles.lockIcon}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
            clipRule="evenodd"
          />
        </svg>
        <span>תשלום מאובטח באמצעות ספק תשלומים מהימן</span>
      </div>
    </div>
  );
};
