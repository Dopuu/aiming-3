import React from "react";
import Link from "next/link";
import Image from "next/image";
import pillSpotify from "@/assets/homepage/whyus/pill_spotify.svg";
import pillApple from "@/assets/homepage/whyus/pill_apple.svg";
import pillYt from "@/assets/homepage/whyus/pill_yt.svg";
import pillAmazon from "@/assets/homepage/whyus/pill_amazon.svg";
import pillTiktok from "@/assets/homepage/whyus/pill_tiktok.svg";
import pillIg from "@/assets/homepage/whyus/pill_ig.svg";
import pillVevo from "@/assets/homepage/whyus/pill_vevo.svg";
import pillPandora from "@/assets/homepage/whyus/pill_pandora.svg";

const stats = [
  { value: "€500K+", label: "Paid out to artists" },
  { value: "10,000+", label: "Tracks distributed" },
  { value: "600+", label: "Artists & collaborators" },
  { value: "150+", label: "Stores worldwide" },
];

const pills = [
  { img: pillSpotify, name: "Spotify" },
  { img: pillApple, name: "Apple Music" },
  { img: pillYt, name: "YouTube" },
  { img: pillAmazon, name: "Amazon Music" },
  { img: pillTiktok, name: "TikTok" },
  { img: pillIg, name: "Instagram" },
  { img: pillVevo, name: "Vevo" },
  { img: pillPandora, name: "Pandora" },
];

const Hero = () => {
  return (
    <section className="border-b border-ink">
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-40 sm:px-8 sm:pb-20 sm:pt-48">
        <p className="mono mb-8 text-[12px] uppercase tracking-[0.18em] text-ink-soft">
          <span className="text-[#ff3530]">✱</span> Independent label &amp;
          distribution — London
        </p>

        <h1>
          <span className="bricolage block text-[clamp(44px,7vw,108px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
            Your music{" "}
            <span className="inline-block bg-[#ff3530] px-3 text-white sm:px-5">
              everywhere.
            </span>
          </span>
          <span className="instrument block text-[clamp(44px,7vw,108px)] italic leading-[1.08] tracking-[-0.01em] text-ink">
            Your money in{" "}
            <span className="text-[#ff3530]">plain sight.</span>
          </span>
        </h1>

        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[540px] text-[17px] leading-7 text-ink-soft">
            Aiming Records is a London label and distribution company — for
            artists and for labels. We put releases on every major store, run
            real marketing behind them, and show you the math: streams, rates,
            recoupment, payouts.
          </p>
          <div className="flex shrink-0 items-center gap-6">
            <Link
              href="/contactus"
              className="bg-[#ff3530] px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-[#141412]"
            >
              Start a release →
            </Link>
            <Link href="/whyus" className="link-rule text-[15px] font-medium text-ink">
              What we do
            </Link>
          </div>
        </div>
      </div>

      {/* Masthead stats strip */}
      <div className="border-t border-ink">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-ink px-5 py-6 sm:px-8 ${i > 0 ? "md:border-l" : ""} ${i % 2 === 1 ? "border-l md:border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""}`}
            >
              <div className="bricolage text-[30px] font-extrabold leading-none tracking-tight text-[#ff3530] sm:text-[36px]">
                {s.value}
              </div>
              <div className="mono mt-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform pills strip */}
      <div className="border-t border-ink bg-white/60">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-6 gap-y-4 px-5 py-6 sm:px-8">
          <span className="mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Live on
          </span>
          {pills.map((p) => (
            <Image
              key={p.name}
              src={p.img}
              alt={p.name}
              width={0}
              height={0}
              sizes="100vw"
              className="h-[34px] w-auto object-contain"
            />
          ))}
          <span className="mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            + 140 more
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
