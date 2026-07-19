import React from "react";
import Link from "next/link";

const Cta = () => {
  return (
    <section>
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="mono mb-6 text-[13px] uppercase tracking-[0.14em] text-[#ff3530]">
          (04) Work with us
        </p>
        <Link href="/contactus" className="group block w-fit">
          <span className="bricolage block text-[clamp(38px,6vw,92px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink transition-colors group-hover:text-[#ff3530]">
            Send us your music&nbsp;→
          </span>
        </Link>
        <p className="mono mt-8 text-[12px] uppercase tracking-[0.16em] text-ink-soft">
          Demos &amp; distribution — info@aimingrecords.com
        </p>
      </div>
    </section>
  );
};

export default Cta;
