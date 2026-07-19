import Image from "next/image";
import React from "react";
import whyus1 from "@/assets/homepage/whyus/why1.svg";
import whyus2 from "@/assets/homepage/whyus/why2.svg";
import arrow from "@/assets/homepage/whyus/arrowUp.svg";
import Link from "next/link";

const ExploreFeatureSection = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 ">
      <div className="flex flex-col sm:flex-row items-center bg-primary-lightest rounded-[48px]">
        <div className="flex h-fit   flex-col gap-3 p-6 md:pl-10 md:pt-10 md:pb-10  w-full">
          <h4 className="font-bold epilogue  text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg text-neutral-900  ">
            Rights Management
          </h4>
          <p className="text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg epilogue text-neutral-800">
            You keep 100% ownership. We handle YouTube Content ID, licensing, and
            optional publishing &amp; neighbouring-rights admin.
          </p>
        </div>
        <div className="  p-8 sm:w-[30%]  ">
          <Image
            src={whyus1}
            width={105}
            height={120}
            alt="right management"
            sizes="100vw"
            className="object-contain w-[105px] !shrink-0 h-[120px] "
          />
        </div>
      </div>
      <div className="flex h-fit flex-col sm:flex-row items-center bg-white rounded-[48px]">
        <div className="flex flex-col gap-3 p-6 md:pl-10 md:pt-10 md:pb-10 w-full ">
          <h4 className="font-bold epilogue text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg text-neutral-900  ">
            Fast & Fair Payouts
          </h4>
          <p className="text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg epilogue text-neutral-800">
            Fair splits with your collaborators, recoupable advances, and prompt
            payouts by bank, PayPal or Wise — in your currency.
          </p>
        </div>
        <div className="p-8 sm:w-[30%] ">
          <Image
            src={whyus2}
            width={0}
            height={0}
            alt="right management"
            className="object-contain w-[120px] h-[76.5px] "
          />
        </div>
      </div>
      <Link href="/whyus">
        <div className="flex items-center bg-primary-main p-[48px] gap-8 rounded-[48px]">
          <h4 className="font-bold epilogue text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg text-white  ">
            Explore More Features
          </h4>

          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
            >
              <path
                d="M28.3333 11.6667L10 30"
                stroke="#F9F9FB"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M18.3333 10.2192C18.3333 10.2192 27.7224 9.42771 29.1474 10.8526C30.5723 12.2774 29.7806 21.6667 29.7806 21.6667"
                stroke="#F9F9FB"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </Link>
    </div>
  );
};

export default ExploreFeatureSection;
