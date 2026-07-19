import TitleSection from "@/components/title-section/title";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "DMCA Policy | Aiming Records",
  description:
    "Learn how to file a DMCA takedown notice with Aiming Records, our counter-notice procedures, and copyright infringement reporting process.",
};

const DMCAPolicy = () => {
  const H4 = "text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg font-bold text-neutral-900 mt-8 mb-4";
  const paragraph = "text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg text-neutral-800 mb-4 epilogue";

  return (
    <main className="linear_gradient__bg py-[240px]">
      <div className="app-layout flex flex-col gap-20 lg:gap-[120px]">
        <TitleSection
          redTextTitle1="DMCA Policy"
          title2="Copyright Infringement Procedures"
          title2ClassName="text-neutral-900 epilogue"
          caption="Last Updated: December 30, 2024"
        />

        <div className="max-w-4xl space-y-6">
          <p className={paragraph}>
            Aiming Records respects intellectual property rights. This policy outlines our procedures for addressing
            copyright infringement claims under the DMCA and UK copyright law.
          </p>

          <h4 className={H4}>1. Copyright Agent</h4>
          <p className={paragraph}>
            To report copyright infringement, contact us at info@aimingrecords.com with subject "Copyright Claim".
          </p>
          <div className={`${paragraph} pl-4`}>
            <p><strong>Aiming Records (Dopuu Ltd)</strong></p>
            <p>85 Great Portland St, London W1W 7LT, UK</p>
            <p>Email: info@aimingrecords.com</p>
          </div>

          <h4 className={H4}>2. Filing a Copyright Claim</h4>
          <p className={paragraph}>
            To file a copyright infringement claim, provide your signature, identification of your copyrighted work,
            identification of the infringing material (artist name, release title, track names, URLs), your contact
            information, a statement that you have a good faith belief the use is not authorized, and a statement
            under penalty of perjury that the information is accurate.
          </p>

          <h4 className={H4}>3. Our Response</h4>
          <p className={paragraph}>
            Upon receiving a valid copyright claim, we will investigate, contact the user who uploaded the content,
            and if the claim is valid, remove or disable access to the infringing material, initiate takedown from
            streaming platforms, and withhold related royalties. If the user files a counter-notice, we will forward
            it to you.
          </p>

          <h4 className={H4}>4. Counter-Notice</h4>
          <p className={paragraph}>
            If you believe your content was removed by mistake, you may file a counter-notice to info@aimingrecords.com
            with your signature, identification of the removed material, a statement under penalty of perjury that it
            was removed by mistake, your contact information, and consent to jurisdiction. We will forward your
            counter-notice to the complainant. If they do not file a lawsuit, we may restore your content. If a lawsuit
            is filed, the content remains down until resolved by court.
          </p>

          <h4 className={H4}>5. Repeat Infringers</h4>
          <p className={paragraph}>
            We may issue warnings, suspend accounts, or permanently terminate accounts for repeat copyright
            infringement. Repeated violations may result in forfeiture of unpaid royalties.
          </p>

          <h4 className={H4}>6. Contact Us</h4>
          <p className={paragraph}>
            For copyright claims and questions, contact us at info@aimingrecords.com.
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

export default DMCAPolicy;
