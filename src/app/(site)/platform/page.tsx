import PageHeader from "@/components/paper/page-header";
import BrowserFrame from "@/components/paper/browser-frame";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "The Platform | Aiming Records Artist & Label Dashboard",
  description:
    "Tour the Aiming Records platform — catalogue management, real-time analytics, automated royalty statements, splits and payouts for artists and labels.",
};

const blocks = [
  {
    no: "01",
    title: "Dashboard",
    lead: "Everything that matters, the moment you log in.",
    desc: "Releases, streams, revenue and your available balance — live. No waiting for a quarterly PDF to find out how your music is doing.",
    bullets: ["Total streams & revenue at a glance", "Available balance, always current", "Release calendar & top tracks"],
    src: "/screenshots/dashboard.png",
    url: "artists.aimingrecords.com/dashboard",
  },
  {
    no: "02",
    title: "Analytics",
    lead: "Filter by artist, store, territory and time.",
    desc: "Streams and revenue per store and per country, down to the track. The same numbers we see — that's the point.",
    bullets: ["Per-store & per-territory breakdowns", "Track-level performance", "Export-ready reports"],
    src: "/screenshots/analytics.png",
    url: "artists.aimingrecords.com/analytics",
  },
  {
    no: "03",
    title: "Catalogue",
    lead: "Your releases, managed properly.",
    desc: "Create releases, manage tracks and metadata, set royalty splits with collaborators and follow every release from draft to live.",
    bullets: ["Unlimited releases & tracks", "Royalty splits per track", "Status tracking from draft to delivered"],
    src: "/screenshots/releases.png",
    url: "artists.aimingrecords.com/releases",
  },
  {
    no: "04",
    title: "Royalty accounting",
    lead: "Built for labels. Loved by accountants.",
    desc: "Distributor statements are parsed, matched and split per track automatically. Revenue per statement, label cut, rates per 1K streams — the full math.",
    bullets: ["Statements parsed & matched automatically", "Splits computed per artist & track", "Label cut and rates, transparent"],
    src: "/screenshots/insights.png",
    url: "admin.aimingrecords.com/insights",
  },
];

const Platform = () => {
  return (
    <main>
      <PageHeader
        eyebrow="The platform — built in-house"
        title="One login."
        italicTitle="Everything visible."
        intro="This is the actual product — not mockups. The same dashboard our artists and labels use every day."
      />

      {blocks.map((b, i) => (
        <section key={b.no} className="border-b border-ink">
          <div
            className={`mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.35fr] ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div>
              <p className="mono mb-4 text-[13px] uppercase tracking-[0.14em] text-[#ff3530]">
                ({b.no}) {b.title}
              </p>
              <h2 className="bricolage text-[clamp(24px,2.8vw,40px)] font-extrabold leading-[1.15] tracking-[-0.01em] text-ink">
                {b.lead}
              </h2>
              <p className="mt-5 max-w-[480px] text-[16px] leading-7 text-ink-soft">
                {b.desc}
              </p>
              <div className="mt-6 flex flex-col">
                {b.bullets.map((x, j) => (
                  <div
                    key={j}
                    className={`flex items-start gap-3 py-3 ${j > 0 ? "border-t border-ink/15" : ""}`}
                  >
                    <span className="mono mt-1 text-[11px] text-[#ff3530]">✦</span>
                    <p className="text-[15px] leading-6 text-ink">{x}</p>
                  </div>
                ))}
              </div>
            </div>
            <BrowserFrame src={b.src} alt={b.title} url={b.url} height={440} />
          </div>
        </section>
      ))}

      <section>
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
          <Link href="/contactus" className="group block w-fit">
            <span className="bricolage block text-[clamp(32px,5vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink transition-colors group-hover:text-[#ff3530]">
              Get your login&nbsp;→
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Platform;
