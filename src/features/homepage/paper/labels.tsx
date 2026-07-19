import React from "react";
import Link from "next/link";

const points = [
  "Distribution & catalogue management for your whole roster",
  "Royalty accounting system — statements, splits & payouts, automated",
  "Recoupable advances & marketing budgets, tracked transparently",
  "Your artists get their own dashboards, you keep the overview",
];

const Labels = () => {
  return (
    <section className="border-b border-ink">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-2">
        <div className="border-ink px-5 py-16 sm:px-8 sm:py-20 lg:border-r">
          <p className="mono mb-6 text-[13px] uppercase tracking-[0.14em] text-[#ff3530]">
            (03) For labels
          </p>
          <h2 className="bricolage text-[clamp(30px,3.8vw,56px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            Run a label?
            <br />
            <span className="instrument font-normal italic">
              We take on labels too.
            </span>
          </h2>
          <p className="mt-8 max-w-[480px] text-[17px] leading-7 text-ink-soft">
            We sign and manage entire labels — from delivery to the money. Our
            royalty accounting system does the hard part: every statement is
            parsed, matched and split per track, per artist, automatically.
          </p>
          <Link
            href="/contactus"
            className="mt-10 inline-block bg-[#ff3530] px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-[#141412]"
          >
            Talk to us about your label →
          </Link>
        </div>

        <div className="flex flex-col justify-center">
          {points.map((p, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 px-5 py-6 sm:px-8 ${i > 0 ? "border-t border-ink" : "border-t border-ink lg:border-t-0"}`}
            >
              <span className="mono mt-1 text-[12px] text-[#ff3530]">✱</span>
              <p className="text-[16px] leading-7 text-ink">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Labels;
