import TitleSection from "@/components/title-section/title";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | Aiming Records",
  description:
    "Learn how Aiming Records collects, uses, and protects your personal information. Your privacy is important to us.",
};

const PrivacyPolicy = () => {
  const H4 = "text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg font-bold text-neutral-900 mt-8 mb-4";
  const paragraph = "text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg text-neutral-800 mb-4 epilogue";

  return (
    <main className="linear_gradient__bg py-[240px]">
      <div className="app-layout flex flex-col gap-20 lg:gap-[120px]">
        <TitleSection
          redTextTitle1="Privacy Policy"
          title2="Your Privacy Matters to Us"
          title2ClassName="text-neutral-900 epilogue"
          caption="Last Updated: December 30, 2024"
        />

        <div className="max-w-4xl space-y-6">
          <p className={paragraph}>
            At Aiming Records (operated by Dopuu Ltd), we are committed to protecting your privacy and personal data.
            This Privacy Policy explains how we collect, use, store, and protect your information when you use our services.
          </p>

          <div className="bg-primary-lightest border-l-4 border-primary-main p-6 rounded-lg my-6">
            <p className={`${paragraph} !mb-0`}>
              <strong>Your Privacy Matters:</strong> We comply with UK GDPR and the Data Protection Act 2018.
              This policy applies to our website and distribution services. If you have any questions or wish to
              exercise your data rights, contact us at info@aimingrecords.com.
            </p>
          </div>

          <h4 className={H4}>1. Information We Collect</h4>

          <div className="pl-4 space-y-3">
            <p className={paragraph}>
              <strong>Information You Provide to Us:</strong>
            </p>
            <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
              <li><strong>Contact Form Data:</strong> Name, email address, and message content when you use our contact form</li>
              <li><strong>Account Information:</strong> Name, email address, password, phone number, date of birth (for age verification)</li>
              <li>
                <strong>Payment & Tax Information:</strong> Bank account details (account number, sort code/IBAN, SWIFT/BIC),
                PayPal email address, tax identification numbers (VAT, EIN, SSN/ITIN for US residents), W-8/W-9 tax forms
              </li>
              <li>
                <strong>Music Content & Metadata:</strong>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Audio files (WAV/FLAC format)</li>
                  <li>Track titles, album titles, artist names, featured artists</li>
                  <li>Album artwork and promotional images</li>
                  <li>Genre, language, explicit content flags</li>
                  <li>Release dates, copyright information (℗ and © lines)</li>
                  <li>ISRC and UPC codes (if you provide your own)</li>
                  <li>Lyrics and liner notes (if provided)</li>
                </ul>
              </li>
              <li><strong>Rights & Licensing:</strong> Documentation proving ownership or authorization to distribute (contracts, licenses, split sheets)</li>
              <li><strong>Communications:</strong> Support tickets, emails, and chat messages with our team</li>
            </ul>

            <p className={paragraph}>
              <strong>Information Collected from Third-Party Platforms:</strong>
            </p>
            <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
              <li>
                <strong>Royalty & Performance Data:</strong> Streams, downloads, and revenue reports from Spotify, Apple Music,
                Amazon Music, YouTube, and other platforms
              </li>
              <li><strong>Listener Analytics:</strong> Demographic data, geographic territories, playlist placements (aggregated, anonymized)</li>
              <li><strong>Content ID Claims:</strong> YouTube Content ID match data and claim statuses</li>
            </ul>

            <p className={paragraph}>
              <strong>Information Collected Automatically:</strong>
            </p>
            <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
              <li><strong>Google Analytics Data:</strong> Pages visited, time on site, traffic source, device type, browser, general location (city/country)</li>
              <li><strong>Device Information:</strong> Browser type, operating system, screen resolution</li>
              <li><strong>IP Address:</strong> Your internet protocol address for security, fraud detection, and geographic compliance</li>
              <li><strong>Login Activity:</strong> Timestamps and locations of account access for security monitoring</li>
            </ul>
          </div>

          <h4 className={H4}>2. How We Use Your Information</h4>
          <p className={paragraph}>
            We use the information we collect to:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>Provide and maintain our music distribution services</li>
            <li>Process your music releases and distribute them to streaming platforms</li>
            <li>Calculate and distribute royalty payments</li>
            <li>Communicate with you about your account, releases, and royalties</li>
            <li>Improve our services and develop new features</li>
            <li>Comply with legal obligations and prevent fraud</li>
          </ul>

          <h4 className={H4}>3. Data Sharing and Disclosure</h4>
          <p className={paragraph}>
            We share your information only in the following circumstances:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>
              <strong>Streaming Platforms & Digital Stores:</strong> When you distribute music through Aiming Records, we share:
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Audio files and cover artwork</li>
                <li>Metadata (artist name, track titles, album info, ISRC/UPC codes, copyright information)</li>
                <li>Your artist profile information (bio, images, social media links)</li>
                <li>Territory and language preferences</li>
              </ul>
              <p className="mt-2">
                Platforms we distribute to include: Spotify, Apple Music, Amazon Music, YouTube Music, Tidal, Deezer,
                Pandora, iHeartRadio, and 150+ other services worldwide. Each platform has its own privacy policy
                governing how they use your data.
              </p>
            </li>
            <li>
              <strong>Payment Processors:</strong> We share necessary information with:
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li><strong>Banks:</strong> Account holder name, account number, sort code/IBAN, SWIFT/BIC for wire transfers</li>
                <li><strong>PayPal:</strong> PayPal email address for electronic payments</li>
                <li><strong>Stripe:</strong> Banking details for direct deposit (if applicable)</li>
              </ul>
            </li>
            <li>
              <strong>Tax Authorities:</strong> We report earnings to HMRC (UK tax authority) and may report to
              IRS (US) for US-based artists. We collect and submit W-9/W-8 forms as legally required.
            </li>
            <li>
              <strong>Rights Management Organizations:</strong> If you opt-in, we may share your music with:
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>PPL (Phonographic Performance Limited) for UK airplay royalties</li>
                <li>SoundExchange for US digital performance royalties</li>
                <li>YouTube Content ID for copyright protection and monetization</li>
              </ul>
            </li>
            <li>
              <strong>Analytics Services:</strong> Google Analytics receives anonymized website usage data.
              We also receive aggregated listener analytics from streaming platforms (demographics, locations,
              listening habits) which we share with you in your dashboard.
            </li>
            <li>
              <strong>Email Service:</strong> EmailJS processes contact form submissions. Messages are delivered
              to us and deleted from their servers within 24 hours.
            </li>
            <li>
              <strong>Fraud Detection Services:</strong> To protect against streaming fraud, we share limited
              data (release IDs, streaming patterns, account information) with third-party fraud detection providers.
            </li>
            <li>
              <strong>Legal & Compliance:</strong> We disclose information when required by:
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Court orders, subpoenas, or legal process</li>
                <li>DMCA takedown notices or copyright claims</li>
                <li>Platform investigations into fraudulent activity</li>
                <li>Law enforcement requests (with valid legal basis)</li>
                <li>Protecting our rights, safety, or property</li>
              </ul>
            </li>
          </ul>

          <div className="bg-primary-lightest border-l-4 border-primary-main p-4 rounded-lg my-4">
            <p className={`${paragraph} font-bold !mb-2`}>We do NOT:</p>
            <ul className={`${paragraph} list-disc pl-6 space-y-1 !mb-0`}>
              <li>Sell your personal data to third parties</li>
              <li>Use your data for advertising or marketing to third parties</li>
              <li>Share your banking information with anyone except payment processors</li>
              <li>Disclose your royalty earnings to other artists or the public</li>
            </ul>
          </div>

          <h4 className={H4}>4. Data Security</h4>
          <p className={paragraph}>
            We implement industry-standard security measures to protect your personal information from unauthorized access,
            disclosure, alteration, or destruction. This includes encryption, secure servers, and regular security audits.
          </p>

          <h4 className={H4}>5. Your Rights (GDPR & UK GDPR)</h4>
          <p className={paragraph}>
            Under the General Data Protection Regulation (GDPR) and UK GDPR, you have the following rights:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>
              <strong>Right to Access:</strong> Request a copy of all personal data we hold about you
            </li>
            <li>
              <strong>Right to Rectification:</strong> Correct inaccurate or incomplete personal information
            </li>
            <li>
              <strong>Right to Erasure (Right to be Forgotten):</strong> Request deletion of your personal data,
              subject to legal retention requirements (e.g., tax records, contract obligations)
            </li>
            <li>
              <strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format
            </li>
            <li>
              <strong>Right to Object:</strong> Object to processing of your personal data for marketing purposes
            </li>
            <li>
              <strong>Right to Restrict Processing:</strong> Request limitation of how we use your data
            </li>
            <li>
              <strong>Right to Withdraw Consent:</strong> Withdraw consent for data processing at any time
            </li>
          </ul>
          <p className={paragraph}>
            To exercise any of these rights, please contact us at info@aimingrecords.com.
            We will respond within 30 days of receiving your request.
          </p>
          <p className={paragraph}>
            You also have the right to lodge a complaint with the UK Information Commissioner&apos;s Office (ICO)
            at <a href="https://ico.org.uk" className="text-primary-main underline" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
          </p>

          <h4 className={H4}>6. Cookies and Tracking Technologies</h4>
          <p className={paragraph}>
            We use cookies and similar technologies:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>
              <strong>Google Analytics:</strong> To track website usage and improve user experience.
              These cookies include _ga, _gid, _gat, and _ga_SXKD0SPDH8.
            </li>
            <li>
              <strong>Essential Cookies:</strong> For website functionality and security (Next.js framework cookies)
            </li>
          </ul>
          <p className={paragraph}>
            For detailed information about cookies we use and how to manage them,
            please see our <a href="/cookie-policy" className="text-primary-main underline">Cookie Policy</a>.
          </p>

          <h4 className={H4}>7. Data Retention</h4>
          <p className={paragraph}>
            We retain different types of data for varying periods:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>
              <strong>Account Information:</strong> Retained for the duration of your contract plus 7 years
              for tax and legal compliance (UK law requirement)
            </li>
            <li>
              <strong>Music Content & Metadata:</strong> Retained while distributed on platforms, plus archives
              as required by streaming platform agreements
            </li>
            <li>
              <strong>Royalty & Payment Data:</strong> Retained for 7 years for accounting and tax purposes
            </li>
            <li>
              <strong>Contact Form Messages:</strong> Deleted after resolution, typically within 90 days
            </li>
            <li>
              <strong>Google Analytics Data:</strong> Automatically deleted after 26 months
            </li>
          </ul>
          <p className={paragraph}>
            Upon contract termination, you may request deletion of your data, subject to legal retention requirements.
          </p>

          <h4 className={H4}>8. International Data Transfers</h4>
          <p className={paragraph}>
            As a UK-based company, your data may be transferred to and processed in countries outside your residence.
            We ensure appropriate safeguards are in place to protect your information during international transfers.
          </p>

          <h4 className={H4}>9. Children&apos;s Privacy</h4>
          <p className={paragraph}>
            Our services are not intended for individuals under 16 years of age. We do not knowingly collect
            personal information from children. If you believe we have collected information from a child,
            please contact us immediately.
          </p>

          <h4 className={H4}>10. Changes to This Policy</h4>
          <p className={paragraph}>
            We may update this Privacy Policy from time to time. We will notify you of significant changes by
            email or through a notice on our platform. Your continued use of our services after changes indicates
            your acceptance of the updated policy.
          </p>

          <h4 className={H4}>11. Contact Us</h4>
          <p className={paragraph}>
            If you have questions or concerns about this Privacy Policy or how we handle your data, please contact us at:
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

export default PrivacyPolicy;
