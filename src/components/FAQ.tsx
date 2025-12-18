import React, { useState } from "react";
import type { FAQItem } from "../types/campaign";
import { trackFAQInteraction } from "../utils/analytics";
import styles from "./FAQ.module.css";

interface FAQProps {
  items: FAQItem[];
}

export const FAQ: React.FC<FAQProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number, question: string) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);
    trackFAQInteraction(question, isOpening ? "open" : "close");
  };

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <h2 id="faq-title" className={styles.title}>
        שאלות נפוצות
      </h2>

      <div className={styles.accordion}>
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className={styles.item}>
              <button
                className={styles.question}
                onClick={() => toggleItem(index, item.question)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span>{item.question}</span>
                <svg
                  className={`${styles.icon} ${isOpen ? styles.open : ""}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <div
                id={`faq-answer-${index}`}
                className={`${styles.answer} ${isOpen ? styles.open : ""}`}
                aria-labelledby={`faq-question-${index}`}
                role="region"
              >
                <p className={styles.answerText}>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
