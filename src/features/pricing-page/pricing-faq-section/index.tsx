"use client";
import React, { useState } from "react";
import { PricingFaqData } from "./data";

const PricingFaqSection = () => {
  const [shownId, setShownId] = useState<null | number>(null);

  const H5 = "text-h6 sm:text-h6-sm md:text-h6-md lg:text-h6-lg font-bold";
  const paragraphLg =
    "text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg";

  return (
    <section className="space-y-4">
      {PricingFaqData.map((faq) => {
        return (
          <div key={faq.id} className="navbar__style p-8 space-y-6">
            <h5
              className={`${H5} text-neutral-900 cursor-pointer flex items-center justify-between`}
              onClick={() => setShownId(shownId === faq.id ? null : faq.id)}
            >
              {faq.question}
              <span className="text-2xl">{shownId === faq.id ? "−" : "+"}</span>
            </h5>
            {shownId === faq.id && (
              <p className={`${paragraphLg} font-normal text-neutral-800`}>
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
};

export default PricingFaqSection;
