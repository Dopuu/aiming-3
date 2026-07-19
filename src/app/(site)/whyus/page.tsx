import PageHeader from "@/components/paper/page-header";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Why Choose Aiming Records | Leading UK Music Distribution Services",
  description:
    "Choose Aiming Records for unparalleled music distribution. Analytics, competitive payouts, claim assistance, quick distribution, expert support, rights protection, licensing guidance, and bulk uploads. Elevate your music career today.",
  keywords: [
    "Artist promotion services",
    "Music licensing services",
    "Music rights management",
    "Global music distribution",
    "Music distribution for beginners",
    "Music distribution pricing",
  ],
};

const reasons = [
  {
    no: "01",
    title: "You see the math",
    desc: "Streams, rates per store and country, recoupment status, payout history — the same numbers we see. No black box, no mystery deductions.",
  },
  {
    no: "02",
    title: "Real marketing money",
    desc: "We don't just deliver files. We put budgets behind releases — campaigns, ads, UGC pushes and playlist pitching, planned with you.",
  },
  {
    no: "03",
    title: "Fair deals",
    desc: "Advances and marketing spend recoup from your share only — never from your collaborators. Post-recoupment terms are agreed up front, in writing.",
  },
  {
    no: "04",
    title: "You talk to people",
    desc: "No ticket queues, no bots. You message us, we answer. The people running your releases are the people replying.",
  },
  {
    no: "05",
    title: "Label-grade tooling",
    desc: "The same royalty accounting system we run the label on — statements parsed, matched and split per track, automatically — works for your roster too.",
  },
  {
    no: "06",
    title: "Everything in one place",
    desc: "Distribution, splits, analytics, statements, payouts, rights — one dashboard instead of five services stitched together.",
  },
];

const WhyUs = () => {
  return (
    <main>
      <PageHeader
        eyebrow="Why us — London"
        title="Distribution is easy."
        italicTitle="Trust is the hard part."
        intro="Anyone can put a song on Spotify. We built Aiming Records around the part that usually goes wrong: the money, the math and the follow-through."
      />

      <section className="border-b border-ink">
        <div className="mx-auto max-w-[1400px]">
          {reasons.map((r) => (
            <div
              key={r.no}
              className="grid grid-cols-1 gap-3 border-t border-ink px-5 py-8 first:border-t-0 sm:grid-cols-[80px_minmax(0,420px)_1fr] sm:gap-8 sm:px-8"
            >
              <span className="mono text-[12px] leading-7 text-[#ff3530]">
                {r.no}
              </span>
              <h3 className="bricolage text-[24px] font-extrabold leading-tight tracking-[-0.01em] text-ink sm:text-[30px]">
                {r.title}
              </h3>
              <p className="max-w-[560px] text-[16px] leading-7 text-ink-soft">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
          <Link href="/contactus" className="group block w-fit">
            <span className="bricolage block text-[clamp(32px,5vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink transition-colors group-hover:text-[#ff3530]">
              Convinced? Start a release&nbsp;→
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default WhyUs;
