import Image from "next/image";
import React from "react";
import yt from "@/assets/footer/fyt.svg";
import fb from "@/assets/footer/ffb.svg";
import x from "@/assets/footer/fx.svg";
import ig from "@/assets/footer/fig.svg";
import tt from "@/assets/footer/ftt.svg";
import Link from "next/link";

const H5 =
  "text-h5 epilogue  font-bold sm:text-h5-sm md:text-h5-md lg:text-h5-lg";

const paragraph_regular =
  "text-paragraph-regular epilogue  sm:text-paragraph-regular-sm md:text-paragraph-regular-md lg:text-paragraph-regular-lg";

const SocialLink = [
  {
    image: x,
    name: "Twitter",
    link: "https://twitter.com/aimingrecords",
  },
  {
    image: fb,
    name: "Facebook",
    link: "https://facebook.com",
  },
  {
    image: yt,
    name: "Youtube",
    link: "https://youtube.com",
  },
  {
    image: ig,
    name: "Instagram",
    link: "https://www.instagram.com/aimingrecords",
  },
  {
    image: tt,
    name: "Tiktok",
    link: "https://tiktok.com",
  },
];

const FooterLogoSection = () => {
  return (
    <div className="text-white flex flex-col md:flex-row gap-12 md:gap-20 lg:gap-[120px] ">
      <div className="w-full md:w-[70%] lg:w-full  flex  order-1 md:order-0">
        {/* <p className="uppercase !bricolage text-[200px] leading-[78%] font-extrabold flex flex-col">
          <span>Aiming</span>
          <span>Record</span>
        </p> */}
        <Image
          src="/logo.svg"
          alt="aiming record logo"
          width={575}
          height={350}
          sizes="100vw"
          className=" w-auto h-full sm:h-[315px] flex-shrink-0 object-fill"
        />
      </div>
      <div className="flex flex-col gap-[76px] order-0 md:order-1 w-full md:w-[30%] lg:w-full">
        <div className="w-full space-y-4">
          <p className={H5}>Stay Connected</p>
          <hr />
          <div className="flex  flex-col lg:flex-row gap-3">
            <div className="space-y-3 w-full">
              {SocialLink.slice(0, 3).map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-2  items-center"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={24}
                    height={24}
                  />
                  <p className={paragraph_regular}>{item.name}</p>
                </Link>
              ))}
            </div>
            <div className="space-y-3 w-full">
              {SocialLink.slice(3, 5).map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-2  items-center"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={24}
                    height={24}
                    className="w-[24] h-[24] object-cover"
                  />
                  <p className={paragraph_regular}>{item.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col gap-2">
          <p className={paragraph_regular}>© 2025 Dopuu Ltd - (Aiming Records).</p>
          <p className={paragraph_regular}>
            <span>Reach out to us at </span>
            <span className="underline">info@aimingrecords.com</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterLogoSection;
