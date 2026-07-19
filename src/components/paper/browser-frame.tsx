import React from "react";

interface BrowserFrameProps {
  src: string;
  alt: string;
  url: string;
  /** Crop the screenshot to this height (top-anchored). */
  height?: number;
}

const BrowserFrame = ({ src, alt, url, height = 520 }: BrowserFrameProps) => {
  return (
    <div className="border border-ink bg-white shadow-[10px_10px_0_0_#141412]">
      <div className="flex items-center gap-2 border-b border-ink bg-[#f3f1ec] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff3530]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#141412]/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#141412]/20" />
        <span className="mono ml-3 truncate text-[11px] text-ink-soft">
          {url}
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="w-full object-cover object-top"
        style={{ height }}
        loading="lazy"
      />
    </div>
  );
};

export default BrowserFrame;
