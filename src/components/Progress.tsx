import React from "react";
import type { CampaignData } from "../types/campaign";
import styles from "./Progress.module.css";

interface ProgressProps {
  campaign: CampaignData;
}

export const Progress: React.FC<ProgressProps> = ({ campaign }) => {
  const percentage = Math.min(
    Math.round((campaign.raisedAmount / campaign.goalAmount) * 100),
    100
  );

  const formatAmount = (amount: number) => {
    return `${campaign.currencySymbol}${amount.toLocaleString()}`;
  };

  return (
    <section className={styles.progress} aria-labelledby="progress-title">
      <h2 id="progress-title" className={styles.title}>
        התקדמות הקמפיין
      </h2>

      <div className={styles.stats}>
        <div className={styles.raised}>
          נגבה: <strong>{formatAmount(campaign.raisedAmount)}</strong>
        </div>
        <div className={styles.goal}>
          יעד: <strong>{formatAmount(campaign.goalAmount)}</strong>
        </div>
      </div>

      <div
        className={styles.progressBarContainer}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percentage}% מהיעד נגבה`}
      >
        <div className={styles.progressBar} style={{ width: `${percentage}%` }}>
          {percentage >= 20 && (
            <span className={styles.progressPercentage}>{percentage}%</span>
          )}
        </div>
      </div>

      <p className={styles.updateNote}>
        מתעדכן באופן ידני פעם ביום · עדכון אחרון: {campaign.lastUpdated}
      </p>
    </section>
  );
};
