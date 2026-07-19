import React from "react";

const items = [
  "Spotify",
  "Apple Music",
  "YouTube Music",
  "Amazon Music",
  "Deezer",
  "TIDAL",
  "TikTok",
  "Instagram",
  "Pandora",
  "iHeartRadio",
];

const HeroCollab = () => {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-t border-white/15 bg-black py-5">
      <div className="marquee-track">
        {row.map((name, i) => (
          <span
            key={i}
            className="mono flex items-center whitespace-nowrap px-6 text-[14px] uppercase tracking-[3px] text-white/70 sm:px-9"
          >
            {name}
            <span className="ml-6 text-primary-main sm:ml-9">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default HeroCollab;
