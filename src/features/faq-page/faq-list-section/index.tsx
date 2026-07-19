"use client";
import React, { useState } from "react";
import { FaqData } from "./data";

const FaqSection = () => {
  const [shownId, setShownId] = useState<null | number>(null);

  return (
    <section className="border-t border-ink">
      {FaqData.map((faq, i) => {
        const open = shownId === faq.id;
        return (
          <div key={faq.id} className="border-b border-ink">
            <button
              onClick={() => setShownId(open ? null : faq.id)}
              className="grid w-full grid-cols-[52px_1fr_40px] items-baseline gap-4 px-5 py-6 text-left sm:grid-cols-[80px_1fr_40px] sm:px-8"
            >
              <span className="mono text-[12px] text-[#ff3530]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="bricolage text-[18px] font-extrabold leading-snug tracking-[-0.01em] text-ink sm:text-[22px]">
                {faq.question}
              </span>
              <span className="mono text-right text-[18px] leading-none text-ink-soft">
                {open ? "–" : "+"}
              </span>
            </button>
            {open && (
              <div className="grid grid-cols-[52px_1fr] gap-4 px-5 pb-8 sm:grid-cols-[80px_1fr] sm:px-8">
                <span />
                <p className="max-w-[720px] text-[16px] leading-7 text-ink-soft">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
};

export default FaqSection;
