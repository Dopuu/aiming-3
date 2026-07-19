import React from "react";
import distributionimg from "@/assets/homepage/whyus/Image.png";

import GLobalMusicDistribution from "./Global-music-distribution";
import Image from "next/image";

const DistributionSection = () => {
  const paragraph_lg =
    "text-paragraph-lg epilogue sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg";
  return (
    <div className="epilogue h-full w-full flex flex-col items-center bg-neutral-100 rounded-[48px]">
      <div className="flex flex-col gap-3 p-10 ">
        <h4 className="font-bold text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg text-neutral-900  ">
          Global Distribution
        </h4>
        <p className={`${paragraph_lg}  text-neutral-800`}>
          Get your catalogue onto Spotify, Apple Music, YouTube, Amazon and
          every other major platform worldwide — with ISRC/UPC generation and
          pre-save built in.
        </p>
      </div>
      <Image
        src={distributionimg}
        alt="distributionimage"
        width={0}
        height={0}
        className="shrink-0 w-full h-[320px] md:h-[440px] object-cover"
      />

      {/* <GLobalMusicDistribution /> */}
    </div>
  );
};

export default DistributionSection;
