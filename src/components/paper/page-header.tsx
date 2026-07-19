import React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italicTitle?: string;
  intro?: string;
}

const PageHeader = ({ eyebrow, title, italicTitle, intro }: PageHeaderProps) => {
  return (
    <div className="border-b border-ink">
      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-40 sm:px-8 sm:pb-16 sm:pt-48">
        <p className="mono mb-8 text-[12px] uppercase tracking-[0.18em] text-ink-soft">
          <span className="text-[#ff3530]">✱</span> {eyebrow}
        </p>
        <h1>
          <span className="bricolage block text-[clamp(40px,6vw,92px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            {title}
          </span>
          {italicTitle && (
            <span className="instrument block text-[clamp(40px,6vw,92px)] italic leading-[1.08] tracking-[-0.01em] text-ink">
              {italicTitle}
            </span>
          )}
        </h1>
        {intro && (
          <p className="mt-10 max-w-[620px] text-[17px] leading-7 text-ink-soft">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
