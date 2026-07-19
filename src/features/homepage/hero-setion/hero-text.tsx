import React from "react";
import Link from "next/link";

const HeroText = () => {
  return (
    <div className="w-full">
      <h1 className="bricolage text-[52px] font-extrabold uppercase leading-[0.85] tracking-[-0.02em] text-white sm:text-[92px] md:text-[128px] lg:text-[168px]">
        Get your
        <br />
        music
        <br />
        <span className="text-primary-main">everywhere.</span>
      </h1>

      <div className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
        <p className="mono max-w-[460px] text-[13px] uppercase leading-6 tracking-[1px] text-white/60">
          Put your releases on every major platform. Split earnings fairly.
          Keep 100% ownership. Get paid transparently.
        </p>
        <Link
          href="/contactus"
          className="mono shrink-0 border border-white px-8 py-4 text-[13px] font-medium uppercase tracking-[2px] text-white transition-colors hover:bg-white hover:text-black"
        >
          Start distributing →
        </Link>
      </div>
    </div>
  );
};

export default HeroText;
