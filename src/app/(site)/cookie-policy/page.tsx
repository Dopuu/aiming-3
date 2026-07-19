import TitleSection from "@/components/title-section/title";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Cookie Policy | Aiming Records",
  description:
    "Learn about how Aiming Records uses cookies and similar technologies to improve your experience on our platform.",
};

const CookiePolicy = () => {
  const H4 = "text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg font-bold text-neutral-900 mt-8 mb-4";
  const paragraph = "text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg text-neutral-800 mb-4 epilogue";

  return (
    <main className="linear_gradient__bg py-[240px]">
      <div className="app-layout flex flex-col gap-20 lg:gap-[120px]">
        <TitleSection
          redTextTitle1="Cookie Policy"
          title2="How We Use Cookies"
          title2ClassName="text-neutral-900 epilogue"
          caption="Last Updated: December 30, 2024"
        />

        <div className="max-w-4xl space-y-6">
          <p className={paragraph}>
            This Cookie Policy explains how Aiming Records (operated by Dopuu Ltd) uses cookies and similar
            tracking technologies on our website and platform. By using our services, you consent to the use
            of cookies as described in this policy.
          </p>

          <div className="bg-primary-lightest border-l-4 border-primary-main p-6 rounded-lg my-6">
            <p className={`${paragraph} !mb-0`}>
              <strong>Quick Summary:</strong> We use Google Analytics to understand website usage and essential
              cookies for site functionality. You can opt-out of analytics cookies at any time using your browser
              settings or the Google Analytics opt-out add-on.
            </p>
          </div>

          <h4 className={H4}>1. What Are Cookies?</h4>
          <p className={paragraph}>
            Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when
            you visit a website. They help websites remember your preferences, understand how you use the site,
            and improve your overall experience.
          </p>

          <h4 className={H4}>2. Types of Cookies We Use</h4>

          <div className="pl-4 space-y-4">
            <div>
              <h5 className="font-bold text-neutral-900 mb-2 epilogue text-lg">Essential Cookies</h5>
              <p className={paragraph}>
                These cookies are necessary for the website to function properly. They are set by Next.js
                and enable core functionality such as page navigation and security.
              </p>
              <ul className={`${paragraph} list-disc pl-8 space-y-1`}>
                <li><strong>__Host-next-auth.csrf-token:</strong> Security token for form submissions</li>
                <li><strong>__Secure-next-auth.callback-url:</strong> Stores redirect URL after authentication</li>
                <li><strong>next-auth.session-token:</strong> Session management (if logged in features added)</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-neutral-900 mb-2 epilogue text-lg">Analytics Cookies (Google Analytics)</h5>
              <p className={paragraph}>
                We use Google Analytics (Measurement ID: G-SXKD0SPDH8) to understand how visitors interact
                with our website. This helps us improve our services and user experience.
              </p>
              <ul className={`${paragraph} list-disc pl-8 space-y-1`}>
                <li><strong>_ga:</strong> Distinguishes unique users (expires after 2 years)</li>
                <li><strong>_ga_SXKD0SPDH8:</strong> Stores session state (expires after 2 years)</li>
                <li><strong>_gid:</strong> Distinguishes users (expires after 24 hours)</li>
                <li><strong>_gat:</strong> Used to throttle request rate (expires after 1 minute)</li>
              </ul>
              <p className={paragraph}>
                These cookies collect information such as:
              </p>
              <ul className={`${paragraph} list-disc pl-8 space-y-1`}>
                <li>Pages visited and time spent on each page</li>
                <li>Traffic source (how you found our site)</li>
                <li>Device and browser information</li>
                <li>General geographic location (country/city level)</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-neutral-900 mb-2 epilogue text-lg">Local Storage</h5>
              <p className={paragraph}>
                We use browser local storage (not cookies) for:
              </p>
              <ul className={`${paragraph} list-disc pl-8 space-y-1`}>
                <li><strong>Toast notifications:</strong> Temporary user feedback messages (react-hot-toast)</li>
              </ul>
            </div>
          </div>

          <h4 className={H4}>3. Third-Party Services</h4>
          <p className={paragraph}>
            We use the following third-party services that may set cookies or collect data:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>
              <strong>Google Analytics:</strong> For website analytics and performance monitoring.
              View Google&apos;s privacy policy at{" "}
              <a href="https://policies.google.com/privacy" className="text-primary-main underline" target="_blank" rel="noopener noreferrer">
                policies.google.com/privacy
              </a>
            </li>
            <li>
              <strong>EmailJS:</strong> For processing contact form submissions. No cookies are set by this service.
              View EmailJS privacy policy at{" "}
              <a href="https://www.emailjs.com/legal/privacy-policy/" className="text-primary-main underline" target="_blank" rel="noopener noreferrer">
                emailjs.com/legal/privacy-policy
              </a>
            </li>
          </ul>

          <h4 className={H4}>4. Cookie Duration</h4>
          <p className={paragraph}>
            Cookies can be classified by how long they remain on your device:
          </p>
          <ul className={`${paragraph} list-disc pl-8 space-y-2`}>
            <li>
              <strong>Session Cookies:</strong> Temporary cookies that are deleted when you close your browser
            </li>
            <li>
              <strong>Persistent Cookies:</strong> Remain on your device for a set period or until you delete them manually
            </li>
          </ul>

          <h4 className={H4}>5. Managing Cookies</h4>
          <p className={paragraph}>
            You have the right to accept or reject cookies. Most web browsers automatically accept cookies,
            but you can modify your browser settings to decline cookies if you prefer.
          </p>

          <div className="pl-4 space-y-3">
            <p className={paragraph}>
              <strong>Opt-Out of Google Analytics:</strong>
            </p>
            <ul className={`${paragraph} list-disc pl-8 space-y-1`}>
              <li>
                Install the{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary-main underline" target="_blank" rel="noopener noreferrer">
                  Google Analytics Opt-out Browser Add-on
                </a>
              </li>
              <li>Enable &quot;Do Not Track&quot; in your browser settings</li>
            </ul>

            <p className={paragraph}>
              <strong>Browser Cookie Settings:</strong>
            </p>
            <ul className={`${paragraph} list-disc pl-8 space-y-1`}>
              <li><strong>Chrome:</strong> Settings &gt; Privacy and Security &gt; Cookies and other site data</li>
              <li><strong>Firefox:</strong> Settings &gt; Privacy & Security &gt; Cookies and Site Data</li>
              <li><strong>Safari:</strong> Preferences &gt; Privacy &gt; Manage Website Data</li>
              <li><strong>Edge:</strong> Settings &gt; Cookies and site permissions &gt; Cookies and site data</li>
            </ul>
          </div>

          <p className={paragraph}>
            <strong>Note:</strong> Disabling all cookies may affect your ability to use certain features
            of our website. Essential cookies are necessary for the site to function properly.
          </p>

          <h4 className={H4}>6. Do Not Track Signals</h4>
          <p className={paragraph}>
            Some browsers include a &quot;Do Not Track&quot; feature. Currently, our platform does not respond to
            Do Not Track signals. We will continue to monitor developments in this area.
          </p>

          <h4 className={H4}>7. Updates to This Policy</h4>
          <p className={paragraph}>
            We may update this Cookie Policy from time to time to reflect changes in technology or legal requirements.
            Any changes will be posted on this page with an updated revision date.
          </p>

          <h4 className={H4}>8. Contact Us</h4>
          <p className={paragraph}>
            If you have questions about our use of cookies, please contact us at:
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

export default CookiePolicy;
