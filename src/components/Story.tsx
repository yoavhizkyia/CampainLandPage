import React from "react";
import type { CampaignData } from "../types/campaign";
import styles from "./Story.module.css";

interface StoryProps {
  campaign: CampaignData;
}

export const Story: React.FC<StoryProps> = ({ campaign }) => {
  return (
    <section className={styles.story} aria-labelledby="story-title">
      <h2 id="story-title" className={styles.title}>
        הסיפור של {campaign.childName}
      </h2>

      {campaign.photoUrl && (
        <div className={styles.photoContainer}>
          <img
            src={campaign.photoUrl}
            alt={`${campaign.childName}`}
            className={styles.photo}
          />
          <p className={styles.photoConsent}>{campaign.photoConsent}</p>
        </div>
      )}

      <div className={styles.content}>{campaign.story}</div>
    </section>
  );
};
