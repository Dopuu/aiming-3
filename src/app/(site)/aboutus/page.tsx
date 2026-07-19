import PageHeader from "@/components/paper/page-header";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "About Aiming Records | Empowering UK Independent Artists",
  description:
    "Discover Aiming Records, the UK's premier music distribution platform for independent artists. Global reach, highest payouts, and expert support. Join us today!",
};

const facts = [
  { label: "Based in", value: "London, UK" },
  { label: "Operated by", value: "Dopuu Ltd" },
  { label: "Works with", value: "Artists & labels" },
  { label: "Reach", value: "150+ stores worldwide" },
];

const AboutUs = () => {
  return (
    <main>
      <PageHeader
        eyebrow="About — Aiming Records"
        title="A label built by people"
        italicTitle="who release music too."
        intro="Aiming Records started the way most good labels do — artists releasing their own records and getting tired of how the industry treats independents. So we built the machine we wished existed."
      />

      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-2">
          <div className="border-ink px-5 py-16 sm:px-8 sm:py-20 lg:border-r">
            <p className="mono mb-6 text-[13px] uppercase tracking-[0.14em] text-[#ff3530]">
              (01) What we are
            </p>
            <p className="bricolage text-[clamp(24px,2.6vw,36px)] font-extrabold leading-[1.25] tracking-[-0.01em] text-ink">
              A London label and distribution company for artists and labels —
              global delivery, real marketing, rights management, publishing
              and a royalty accounting system that shows every number.
            </p>
          </div>
          <div className="flex flex-col justify-center">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-baseline justify-between gap-4 px-5 py-6 sm:px-8 ${i > 0 ? "border-t border-ink" : "border-t border-ink lg:border-t-0"}`}
              >
                <span className="mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                  {f.label}
                </span>
                <span className="bricolage text-[20px] font-extrabold tracking-tight text-ink sm:text-[24px]">
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="mono mb-6 text-[13px] uppercase tracking-[0.14em] text-[#ff3530]">
            (02) How we work
          </p>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <h3 className="bricolage mb-3 text-[22px] font-extrabold tracking-tight text-ink">
                Small roster, real attention
              </h3>
              <p className="text-[16px] leading-7 text-ink-soft">
                We&apos;d rather do more for fewer artists than nothing for
                thousands. Every release gets a plan, not just a delivery date.
              </p>
            </div>
            <div>
              <h3 className="bricolage mb-3 text-[22px] font-extrabold tracking-tight text-ink">
                Transparent by default
              </h3>
              <p className="text-[16px] leading-7 text-ink-soft">
                Every statement is parsed, matched and split per track. You see
                what came in, what was recouped, and what&apos;s yours.
              </p>
            </div>
            <div>
              <h3 className="bricolage mb-3 text-[22px] font-extrabold tracking-tight text-ink">
                Built in-house
              </h3>
              <p className="text-[16px] leading-7 text-ink-soft">
                The platform — distribution, splits, analytics, payouts — is
                ours, built and improved every week by the people who use it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
          <Link href="/contactus" className="group block w-fit">
            <span className="bricolage block text-[clamp(32px,5vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink transition-colors group-hover:text-[#ff3530]">
              Work with us&nbsp;→
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;
