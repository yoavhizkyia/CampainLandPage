import React, { useState } from "react";
import type { CampaignData } from "../types/campaign";
import { buildShareURL } from "../utils/utm";
import { trackShareEvent } from "../utils/analytics";
import styles from "./Share.module.css";

interface ShareProps {
  campaign: CampaignData;
}

export const Share: React.FC<ShareProps> = ({ campaign }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = buildShareURL();

  const handleWhatsAppShare = () => {
    const message = encodeURIComponent(
      `${campaign.shareMessage}\n\n${shareUrl}`
    );
    const whatsappUrl = `https://wa.me/?text=${message}`;
    window.open(whatsappUrl, "_blank");
    trackShareEvent("whatsapp");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      trackShareEvent("copy_link");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      trackShareEvent("copy_link");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className={styles.share} aria-labelledby="share-title">
      <h2 id="share-title" className={styles.title}>
        עזרו להפיץ את המסר
      </h2>
      <p className={styles.subtitle}>
        כל שיתוף יכול לעשות את ההבדל. עזרו לנו להגיע ליותר אנשים שיכולים לעזור ל
        {campaign.childName}.
      </p>

      <div className={styles.buttons}>
        <button
          className={`${styles.shareButton} ${styles.whatsapp}`}
          onClick={handleWhatsAppShare}
          aria-label="שתפו בוואטסאפ"
        >
          <svg
            className={styles.icon}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          שתפו בוואטסאפ
        </button>

        <button
          className={`${styles.shareButton} ${copied ? styles.copied : ""}`}
          onClick={handleCopyLink}
          aria-label={copied ? "הקישור הועתק" : "העתיקו קישור"}
        >
          {copied ? (
            <>
              <svg
                className={styles.icon}
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              הקישור הועתק!
            </>
          ) : (
            <>
              <svg
                className={styles.icon}
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
              </svg>
              העתיקו קישור
            </>
          )}
        </button>
      </div>
    </section>
  );
};
