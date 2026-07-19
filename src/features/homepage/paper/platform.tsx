import React from "react";
import Link from "next/link";
import BrowserFrame from "@/components/paper/browser-frame";

const bullets = [
  "Streams, revenue & balance — live, per release and per track",
  "Statements parsed, matched and split automatically",
  "Payouts, recoupment and splits in one place",
];

const Platform = () => {
  return (
    <section className="border-b border-ink bg-white/50">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="bricolage text-[clamp(28px,3.4vw,48px)] font-extrabold tracking-[-0.02em] text-ink">
            <span className="mono mr-4 align-middle text-[13px] font-normal tracking-[0.14em] text-[#ff3530]">
              (02)
            </span>
            The platform
          </h2>
          <Link
            href="/platform"
            className="link-rule w-fit text-[15px] font-medium text-ink"
          >
            Tour the platform →
          </Link>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <BrowserFrame
            src="/screenshots/dashboard.png"
            alt="Aiming Records artist dashboard"
            url="artists.aimingrecords.com/dashboard"
            height={460}
          />
          <div>
            <p className="bricolage text-[24px] font-extrabold leading-tight tracking-[-0.01em] text-ink sm:text-[30px]">
              Your whole catalogue,
              <br />
              <span className="instrument font-normal italic">
                one dashboard.
              </span>
            </p>
            <div className="mt-8 flex flex-col">
              {bullets.map((b, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 py-4 ${i > 0 ? "border-t border-ink/20" : ""}`}
                >
                  <span className="mono mt-1 text-[12px] text-[#ff3530]">✦</span>
                  <p className="text-[16px] leading-7 text-ink">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Platform;
