import React from "react";
import classNames from "classnames";
import Button from "@/components/ui/button/button";
import Link from "next/link";

const H2 =
  "text-h2 epilogue text-neutral-50 flex gap-4  sm:text-h2-sm md:text-h2-md lg:text-h2-lg font-extrabold";
const H6 =
  "text-h6 text-neutral-50  epilogue sm:text-h6-sm md:text-h6-md lg:text-h6-lg font-bold";

const FooterJourney = () => {
  return (
    <>
      <div className="footer__journey_background rounded-[48px] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row gap-8 lg:gap-16">
        <div className="w-full   flex flex-wrap items-baseline  gap-4">
          <p className={H2}>Amplify Your</p>
          <p className={H2}>Music</p>
          <p className={H2}>
            <span className={` w-fit instrument !text-primary-main italic `}>
              Globally
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-6 items-start w-full">
          <p className="text-paragraph-regular epilogue font-normal text-neutral-50 sm:text-paragraph-regular-sm md:text-paragraph-regular-md lg:text-paragraph-regular-lg">
            Seamlessly distribute your tracks across major platforms worldwide,
            maximize royalty earnings, and access performance insights -
            empowering you to amplify your music&apos;s global reach.
          </p>
          <Link href='/contactus'>
            <Button
              variant="secondary"
              className={`!text-primary-darkest ${H6} `}
              text="Start Your Journey"
            />
          </Link>
        </div>
      </div>
    </>
  );
};

export default FooterJourney;
