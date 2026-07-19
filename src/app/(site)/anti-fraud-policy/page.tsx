import TitleSection from "@/components/title-section/title";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Anti-Fraud Policy | Aiming Records",
  description:
    "Learn about Aiming Records' anti-fraud policy, including our stance on streaming manipulation, artificial streaming, and enforcement procedures.",
};

const AntiFraudPolicy = () => {
  const H4 = "text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg font-bold text-neutral-900 mt-8 mb-4";
  const paragraph = "text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg text-neutral-800 mb-4 epilogue";

  return (
    <main className="linear_gradient__bg py-[240px]">
      <div className="app-layout flex flex-col gap-20 lg:gap-[120px]">
        <TitleSection
          redTextTitle1="Anti-Fraud Policy"
          title2="Protecting the Music Ecosystem"
          title2ClassName="text-neutral-900 epilogue"
          caption="Last Updated: December 30, 2024"
        />

        <div className="max-w-4xl space-y-6">
          <p className={paragraph}>
            Aiming Records is committed to maintaining the integrity of the music distribution ecosystem.
            Streaming fraud harms artists, platforms, and the entire industry. This policy outlines what
            constitutes fraud and our enforcement approach.
          </p>

          <h4 className={H4}>1. Prohibited Activities</h4>
          <p className={paragraph}>
            You may not use bots, click farms, or automated tools to generate artificial streams. You may not
            purchase streams, plays, followers, or playlist placements from third-party services. You may not
            create multiple accounts, coordinate inauthentic streaming, or manipulate playlists to inflate numbers.
          </p>

          <h4 className={H4}>2. Detection and Enforcement</h4>
          <p className={paragraph}>
            We monitor for fraudulent activity through platform reports, automated systems that detect anomalous
            streaming patterns, and manual review of flagged accounts. Streaming platforms also independently
            monitor for fraud and may penalize accounts without our involvement.
          </p>

          <p className={paragraph}>
            If fraud is detected, we may issue warnings, suspend your account, remove content from platforms,
            withhold royalties, terminate your account, or forfeit unpaid earnings. We reserve the right to
            take action at our sole discretion based on the severity of the violation. We are obligated to
            cooperate with platform investigations and must comply with their enforcement actions.
          </p>

          <h4 className={H4}>3. Platform Consequences</h4>
          <p className={paragraph}>
            Streaming platforms impose their own penalties for fraud, including content removal, profile suspension,
            withholding of royalties, and bans from future uploads. Platforms may also pursue legal action for fraud
            and contract violations. We have no control over platform enforcement decisions and must comply with
            their actions.
          </p>

          <h4 className={H4}>4. Appeals and Reporting</h4>
          <p className={paragraph}>
            If you believe you were flagged in error, you may submit a written appeal to info@aimingrecords.com
            with supporting evidence. Appeals do not guarantee reinstatement, and our decision is final. You may
            also appeal directly to affected streaming platforms.
          </p>

          <p className={paragraph}>
            If you suspect another artist is engaged in streaming fraud, you can report it to info@aimingrecords.com
            with the artist name, release URLs, and description of suspicious activity. All reports are investigated
            confidentially.
          </p>

          <h4 className={H4}>5. Contact Us</h4>
          <p className={paragraph}>
            For questions about this policy or to report fraud concerns, contact us at info@aimingrecords.com.
          </p>
          <div className={`${paragraph} pl-4`}>
            <p><strong>Aiming Records (Dopuu Ltd)</strong></p>
            <p>85 Great Portland St, London W1W 7LT, UK</p>
            <p>Email: info@aimingrecords.com</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AntiFraudPolicy;
