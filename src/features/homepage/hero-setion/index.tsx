import React from "react";
import HeroText from "./hero-text";
import HeroCollab from "./hero-collab";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen flex-col bg-black">
      {/* Masthead meta row */}
      <div className="mt-[73px] flex items-center justify-between border-y border-white/15 px-5 py-3 sm:px-8">
        <span className="mono text-[11px] uppercase tracking-[2px] text-white/50">
          Independent Music Distribution
        </span>
        <span className="mono text-[11px] uppercase tracking-[2px] text-white/50">
          London — UK
        </span>
      </div>

      {/* Headline */}
      <div className="flex flex-1 items-center px-5 py-16 sm:px-8">
        <HeroText />
      </div>

      {/* Scroll cue */}
      <div className="flex items-center justify-between border-t border-white/15 px-5 py-4 sm:px-8">
        <span className="mono text-[11px] uppercase tracking-[2px] text-white/50">
          [ Scroll to enter ]
        </span>
        <span className="mono animate-pulse text-[13px] leading-none text-white/70">
          ↓
        </span>
      </div>

      {/* Platform marquee */}
      <HeroCollab />
    </section>
  );
};

export default HeroSection;
