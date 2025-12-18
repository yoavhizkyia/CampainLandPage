import React from "react";
import type { CampaignData } from "../types/campaign";
import styles from "./Hero.module.css";

interface HeroProps {
  campaign: CampaignData;
  onDonateClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ campaign, onDonateClick }) => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.headline}>{campaign.headline}</h1>
        <p className={styles.summary}>{campaign.summary}</p>

        <div className={styles.trustIndicators}>
          <div className={styles.trustItem}>
            <svg
              className={styles.trustIcon}
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>עמותה רשומה</span>
          </div>
          <div className={styles.trustItem}>
            <svg
              className={styles.trustIcon}
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>תשלום מאובטח</span>
          </div>
          <div className={styles.trustItem}>
            <svg
              className={styles.trustIcon}
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path
                fillRule="evenodd"
                d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                clipRule="evenodd"
              />
            </svg>
            <span>שקיפות מלאה</span>
          </div>
        </div>

        <button
          className={styles.ctaPrimary}
          onClick={onDonateClick}
          aria-label="גלול לטופס תרומה"
        >
          תרמו עכשיו
        </button>
      </div>
    </section>
  );
};
