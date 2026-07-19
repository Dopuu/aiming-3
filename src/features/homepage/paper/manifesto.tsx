import React from "react";

const Manifesto = () => {
  return (
    <section className="border-b border-ink bg-[#ff3530]">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="bricolage text-[clamp(30px,4.6vw,64px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
          We answer messages.
          <br />
          We pay on time.
          <br />
          We show the math.
        </p>
        <p className="mono mt-8 text-[12px] uppercase tracking-[0.18em] text-white/75">
          — that&apos;s the pitch.
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
