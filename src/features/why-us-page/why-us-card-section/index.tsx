import React from "react";
import { WhyUsCardData } from "./data";
import Image from "next/image";

const WhyUsCardSection = () => {
  const H5 = "text-h5 sm:text-h5-sm md:text-h5-md lg:text-h5-lg ";
  const paragraph_reg =
    "text-paragraph-regular  sm:text-paragraph-regular-sm md:text-paragraph-regular-md lg:text-paragraph-regular-lg";

  return (
    <div className="grid  lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-10">
      {WhyUsCardData.map((data, index) => (
        <div key={index} className="flex flex-col gap-10 py-10">
          <Image
            src={data.img}
            alt={data.name}
            width={64}
            height={64}
            sizes="100vw"
            className="object-contain w-16 h-16"
          />
          <div className="space-y-2 epilogue">
            <p className={`${H5} text-neutral-900 font-bold`}>{data.name}</p>
            <p className={`${paragraph_reg} text-neutral-800  `}>
              {data.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WhyUsCardSection;
