import React from "react";

const services = [
  {
    no: "01",
    title: "Global distribution",
    desc: "Spotify, Apple Music, YouTube, Amazon, TIDAL, Deezer — every major store worldwide. ISRCs, UPCs and delivery handled.",
  },
  {
    no: "02",
    title: "Marketing",
    desc: "Real budgets behind releases — campaigns, ads, UGC and influencer pushes, planned and executed with you.",
  },
  {
    no: "03",
    title: "Editorial playlisting",
    desc: "Direct pitching to DSP editorial teams — Spotify, Apple Music, Amazon and Deezer playlists.",
  },
  {
    no: "04",
    title: "Rights management",
    desc: "Protecting your catalogue — licensing, cover clearances, claims and takedowns handled by our team.",
  },
  {
    no: "05",
    title: "MCN & Content ID",
    desc: "YouTube MCN network access, Content ID registration and monetisation of user-generated content.",
  },
  {
    no: "06",
    title: "Publishing",
    desc: "Publishing administration — registering compositions and collecting the publisher's share globally.",
  },
  {
    no: "07",
    title: "Sync licensing",
    desc: "Placements in film, TV, games and advertising — pitched from our catalogue.",
  },
  {
    no: "08",
    title: "Physical distribution",
    desc: "Vinyl and CD — pressing partners and retail distribution for releases that deserve a shelf.",
  },
  {
    no: "09",
    title: "Label services",
    desc: "We manage and sign entire labels — distribution, catalogue management and a full royalty accounting system: statements, splits and payouts for your whole roster.",
  },
];

const Services = () => {
  return (
    <section className="border-b border-ink">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
          <h2 className="bricolage text-[clamp(28px,3.4vw,48px)] font-extrabold tracking-[-0.02em] text-ink">
            <span className="mono mr-4 align-middle text-[13px] font-normal tracking-[0.14em] text-[#ff3530]">
              (01)
            </span>
            What we do
          </h2>
          <span className="mono hidden text-[11px] uppercase tracking-[0.14em] text-ink-soft sm:block">
            Artists &amp; labels
          </span>
        </div>

        <div>
          {services.map((s) => (
            <div
              key={s.no}
              className="grid grid-cols-1 gap-3 border-t border-ink px-5 py-7 sm:grid-cols-[80px_minmax(0,420px)_1fr] sm:gap-8 sm:px-8"
            >
              <span className="mono text-[12px] leading-7 text-[#ff3530]">
                {s.no}
              </span>
              <h3 className="bricolage text-[24px] font-extrabold leading-tight tracking-[-0.01em] text-ink sm:text-[30px]">
                {s.title}
              </h3>
              <p className="max-w-[560px] text-[16px] leading-7 text-ink-soft">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
