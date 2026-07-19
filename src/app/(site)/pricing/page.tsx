import PageHeader from "@/components/paper/page-header";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Pricing Plans | Aiming Records Music Distribution Services",
  description:
    "Explore Aiming Records' flexible pricing plans for music distribution. From indie artists to established labels, we offer transparent, competitive pricing with dedicated support and premium features.",
};

const tiers = [
  {
    no: "01",
    title: "Artists",
    caption: "For independent artists ready to release properly.",
    features: [
      "Distribution to 150+ stores",
      "Unlimited releases",
      "Royalty splits for collaborators",
      "Analytics, statements & payouts",
      "Playlist pitching",
      "Fast review & delivery",
    ],
    cta: "Get started",
  },
  {
    no: "02",
    title: "Labels & distributors",
    caption: "For labels managing a roster and a catalogue.",
    features: [
      "Everything in Artists",
      "Catalogue & roster management",
      "Royalty accounting system",
      "Automated statements & splits per artist",
      "Advances & marketing budgets, tracked",
      "Dedicated contact",
    ],
    cta: "Talk to us",
    highlight: true,
  },
  {
    no: "03",
    title: "Full service",
    caption: "For projects that want the whole machine behind them.",
    features: [
      "Everything in Labels",
      "Marketing campaigns & budgets",
      "Sync licensing & publishing admin",
      "MCN & Content ID",
      "Physical distribution",
      "Release strategy, planned together",
    ],
    cta: "Apply",
  },
];

const Pricing = () => {
  return (
    <main>
      <PageHeader
        eyebrow="Pricing — no fine print"
        title="Deals, not plans."
        italicTitle="Every artist is different."
        intro="We don't do one-size-fits-all subscriptions. Tell us what you're releasing and we'll agree terms that fit — transparent splits, everything in writing."
      />

      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-3">
          {tiers.map((t, i) => (
            <div
              key={t.no}
              className={`flex flex-col border-ink px-5 py-10 sm:px-8 ${i > 0 ? "border-t md:border-l md:border-t-0" : ""} ${t.highlight ? "bg-[#141412] text-[#f3f1ec]" : ""}`}
            >
              <span className={`mono text-[12px] ${t.highlight ? "text-[#ff3530]" : "text-[#ff3530]"}`}>
                {t.no}
              </span>
              <h2 className="bricolage mt-4 text-[28px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[34px]">
                {t.title}
              </h2>
              <p className={`mt-3 text-[15px] leading-6 ${t.highlight ? "text-white/70" : "text-ink-soft"}`}>
                {t.caption}
              </p>
              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] leading-6">
                    <span className="mono mt-0.5 text-[11px] text-[#ff3530]">✱</span>
                    <span className={t.highlight ? "text-white/85" : "text-ink"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contactus"
                className={`mt-10 inline-block w-fit px-7 py-4 text-[15px] font-bold transition-colors ${
                  t.highlight
                    ? "bg-[#ff3530] text-white hover:bg-[#f3f1ec] hover:text-[#141412]"
                    : "bg-[#ff3530] text-white hover:bg-[#141412]"
                }`}
              >
                {t.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-16 sm:px-8 sm:py-20">
          <p className="mono text-[12px] uppercase tracking-[0.16em] text-ink-soft">
            Questions about terms, royalties or rights?
          </p>
          <Link href="/faq" className="group block w-fit">
            <span className="bricolage block text-[clamp(28px,4vw,56px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink transition-colors group-hover:text-[#ff3530]">
              Read the FAQ&nbsp;→
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
