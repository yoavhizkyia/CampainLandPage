import { useState, useEffect, useRef } from "react";
import { Hero } from "./components/Hero";
import { DonationWidget } from "./components/DonationWidget";
import { Progress } from "./components/Progress";
import { Story } from "./components/Story";
import { Trust } from "./components/Trust";
import { FAQ } from "./components/FAQ";
import { Share } from "./components/Share";
import { Footer } from "./components/Footer";
import { StickyDonateBar } from "./components/StickyDonateBar";
import { campaign, faqs } from "./config/campaign";
import { getUTMParams, storeUTMParams } from "./utils/utm";
import { trackPageView } from "./utils/analytics";
import "./App.css";

function App() {
  const [selectedAmount] = useState<number | null>(null);
  const [isCustom] = useState(false);
  const donateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Track UTM parameters on mount
    const utmParams = getUTMParams();
    if (Object.keys(utmParams).length > 0) {
      storeUTMParams(utmParams);
    }

    // Track page view
    trackPageView();
  }, []);

  const scrollToDonate = () => {
    donateRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="app">
      <Hero campaign={campaign} onDonateClick={scrollToDonate} />

      <main>
        <div ref={donateRef}>
          <DonationWidget campaign={campaign} />
        </div>

        <Progress campaign={campaign} />

        <Story campaign={campaign} />

        <Trust campaign={campaign} />

        <FAQ items={faqs} />

        <Share campaign={campaign} />
      </main>

      <Footer campaign={campaign} />

      <StickyDonateBar
        campaign={campaign}
        selectedAmount={selectedAmount}
        isCustom={isCustom}
      />
    </div>
  );
}

export default App;
