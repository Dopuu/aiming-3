import React from "react";

const releases = [
  { no: "01", title: "Montagem Sem Parar", artist: "RNRX" },
  { no: "02", title: "Part of Me", artist: "prodArvee" },
  { no: "03", title: "Pyrite", artist: "dopuu & aurelia" },
  { no: "04", title: "Element", artist: "Tr3n Motivation" },
  { no: "05", title: "We R Who We R", artist: "OneLastLight" },
  { no: "06", title: "Just Dance", artist: "HussinBeats" },
  { no: "07", title: "Sky Like Dreams", artist: "aurelia & evrythnghurtz" },
  { no: "08", title: "Legendary Lovers", artist: "PXSEIDON, prodArvee & PHARAØH" },
];

const ReleaseIndex = () => {
  return (
    <section className="border-b border-ink">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
          <h2 className="bricolage text-[clamp(28px,3.4vw,48px)] font-extrabold tracking-[-0.02em] text-ink">
            <span className="mono mr-4 align-middle text-[13px] font-normal tracking-[0.14em] text-[#ff3530]">
              (01)
            </span>
            Recently distributed
          </h2>
          <span className="mono hidden text-[11px] uppercase tracking-[0.14em] text-ink-soft sm:block">
            Selected releases — 2026
          </span>
        </div>

        <div>
          {releases.map((r) => (
            <div
              key={r.no}
              className="row-invert grid grid-cols-[52px_1fr_auto] items-baseline gap-4 border-t border-ink px-5 py-5 sm:grid-cols-[80px_1.1fr_1fr_92px] sm:px-8"
            >
              <span className="mono row-dim text-[12px] text-ink-soft">
                AR—{r.no}
              </span>
              <span className="bricolage text-[clamp(18px,2.4vw,30px)] font-extrabold uppercase leading-tight tracking-[-0.01em]">
                {r.title}
              </span>
              <span className="row-dim hidden text-[15px] text-ink-soft sm:block">
                {r.artist}
              </span>
              <span className="mono flex items-center justify-end gap-2 text-[11px] uppercase tracking-[0.14em]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff3530]" />
                Live
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReleaseIndex;
