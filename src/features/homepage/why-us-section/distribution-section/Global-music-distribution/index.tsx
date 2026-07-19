import React from "react";
import yt from "@/assets/homepage/whyus/pill_yt.svg";
import spotify from "@/assets/homepage/whyus/pill_spotify.svg";
import apple from "@/assets/homepage/whyus/pill_apple.svg";
import amazon from "@/assets/homepage/whyus/pill_amazon.svg";
import ig from "@/assets/homepage/whyus/pill_ig.svg";
import vevo from "@/assets/homepage/whyus/pill_vevo.svg";
import pandora from "@/assets/homepage/whyus/pill_pandora.svg";
import Image from "next/image";
import tt from "@/assets/homepage/whyus/pill_tiktok.svg";

const GLobalMusicDistribution = () => {
  return (
    <div className=" flex flex-col h-full items-center gap-4  lg:px-10 py-[80px] xl:py-[52px] overflow-x-hidden">
      <div className="grid grid-cols-3 gap-4  ">
        <div className="px-6 py-4 bg-white rounded-3xl shrink-0">
          <Image
            src={spotify}
            alt="Spotify"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={apple}
            alt="YouTube"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={tt}
            alt="Spotify"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 ">
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={amazon}
            alt="amazon"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={pandora}
            alt="YouTube"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 ">
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={ig}
            alt="amazon"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={yt}
            alt="YouTube"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={spotify}
            alt="YouTube"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 ">
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={tt}
            alt="amazon"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={vevo}
            alt="YouTube"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
        <div className="px-6 py-4 bg-white rounded-3xl">
          <Image
            src={apple}
            alt="YouTube"
            width={0}
            height={0}
            className="w-full shrink-0 h-[32px] object-contain "
          />
        </div>
      </div>
    </div>
  );
};

export default GLobalMusicDistribution;
