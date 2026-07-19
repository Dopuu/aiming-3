import PageHeader from "@/components/paper/page-header";
import FormSection from "@/features/contact-page/contact-form-section/form-section";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact Aiming Records | UK Music Distribution Support",
  description:
    "Get in touch with Aiming Records for expert music distribution support. Visit our London office, email us, or use our contact form for personalized assistance with your music career.",
};

const details = [
  { label: "Demos & distribution", value: "info@aimingrecords.com", href: "mailto:info@aimingrecords.com" },
  { label: "Artist platform", value: "artists.aimingrecords.com", href: "https://artists.aimingrecords.com" },
  { label: "Office", value: "85 Great Portland Street, London W1W 7LT" },
  { label: "Company", value: "Dopuu Ltd — No. 15665928" },
];

const ContactUs = () => {
  return (
    <main>
      <PageHeader
        eyebrow="Contact — London"
        title="Say hi."
        italicTitle="We actually reply."
        intro="Send a demo, pitch your label, or ask about a release. Direct line, no ticket system."
      />

      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
          <div className="border-ink px-5 py-14 sm:px-8 lg:border-r">
            <p className="mono mb-8 text-[13px] uppercase tracking-[0.14em] text-[#ff3530]">
              (01) Write to us
            </p>
            <FormSection />
          </div>

          <div className="flex flex-col">
            <p className="mono border-b border-ink px-5 py-6 text-[13px] uppercase tracking-[0.14em] text-[#ff3530] sm:px-8">
              (02) Or find us here
            </p>
            {details.map((d) => (
              <div
                key={d.label}
                className="border-b border-ink px-5 py-7 sm:px-8"
              >
                <span className="mono block text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                  {d.label}
                </span>
                {d.href ? (
                  <a
                    href={d.href}
                    className="bricolage mt-2 block text-[20px] font-extrabold tracking-tight text-ink transition-colors hover:text-[#ff3530] sm:text-[24px]"
                  >
                    {d.value}
                  </a>
                ) : (
                  <span className="bricolage mt-2 block text-[20px] font-extrabold tracking-tight text-ink sm:text-[24px]">
                    {d.value}
                  </span>
                )}
              </div>
            ))}
            <div className="flex-1 px-5 py-7 sm:px-8">
              <span className="mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                Response time
              </span>
              <span className="bricolage mt-2 block text-[20px] font-extrabold tracking-tight text-ink sm:text-[24px]">
                Usually within 24h <span className="text-[#ff3530]">✱</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactUs;
