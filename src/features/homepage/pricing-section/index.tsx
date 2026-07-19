import PricingCard from "@/components/card/pricing";
import TitleSection from "@/components/title-section/title";
import Image from "next/image";
import React from "react";

const HomePricingSection = () => {
  return (
    <section className="py-20 lg:py-40 flex flex-col gap-20 lg:gap-[120px] app-layout">
      <TitleSection
        redTextTitle1="Our Services"
        title2="Choose Your Path"
        title1ClassName="font-normal "
        title2ClassName="text-neutral-900"
        heading1ClassName="justify-center"
        heading2ClassName="justify-center text-center"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div>
          <PricingCard
            className="bg-white min-h-[420px]"
            title="Indie Artists & Upcoming Talent"
            caption="Distribution made simple for independent artists and upcoming talent"
            button1Text="Get Started"
            button1ClassName="bg-primary-main !text-white"
            variant="primary"
            captionClassName="!text-neutral-700"
            isButtonFooter={true}
          >
            <div className="flex gap-4 items-center">
              <Image
                src="/chat.svg"
                alt="contact icon"
                width={56}
                height={56}
                className="w-auto h-[56] object-contain"
              />
              <p className="text-paragraph-small flex flex-col gap-1 text-neutral-700">
                <span>Contact us to</span>
                <span>get started</span>
              </p>
            </div>
          </PricingCard>
        </div>

        <div>
          <PricingCard
            className="bg-white min-h-[420px]"
            title="Labels & Distributors"
            caption="Scalable solutions for growing labels"
            button1Text="Contact Us"
            button1ClassName="bg-primary-main !text-white"
            variant="primary"
            captionClassName="!text-neutral-700"
            isButtonFooter={true}
          >
            <div className="flex gap-4 items-center">
              <Image
                src="/chat.svg"
                alt="contact icon"
                width={56}
                height={56}
                className="w-auto h-[56] object-contain"
              />
              <p className="text-paragraph-small flex flex-col gap-1 text-neutral-700">
                <span>Let&apos;s discuss</span>
                <span>your needs</span>
              </p>
            </div>
          </PricingCard>
        </div>

        <div className="w-full md:col-span-2 lg:col-span-1">
          <PricingCard
            className="bg-white min-h-[420px]"
            title="Aiming Records Label"
            caption="Full label experience with marketing & promotion"
            button1Text="Apply Now"
            button1ClassName="bg-primary-main !text-white"
            variant="primary"
            captionClassName="!text-neutral-700"
            isButtonFooter={true}
          >
            <div className="flex gap-4 items-center">
              <Image
                src="/chat.svg"
                alt="contact icon"
                width={56}
                height={56}
                className="w-auto h-[56] object-contain"
              />
              <p className="text-paragraph-small flex flex-col gap-1 text-neutral-700">
                <span>Join our</span>
                <span>exclusive roster</span>
              </p>
            </div>
          </PricingCard>
        </div>
      </div>
    </section>
  );
};

export default HomePricingSection;
