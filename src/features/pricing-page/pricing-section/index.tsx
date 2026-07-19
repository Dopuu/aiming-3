import PricingCard from "@/components/card/pricing";
import Image from "next/image";
import React from "react";

const PricingSection = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="h-full">
          <PricingCard
            className="bg-white"
            title="Indie Artists & Upcoming Talent"
            caption="Perfect for independent artists starting their music journey and ready to share their music with the world"
            button1Text="Get Started"
            button1ClassName="bg-primary-main !text-white"
            variant="primary"
            captionClassName="!text-neutral-700"
            isButtonFooter={true}
            isTextFooter={true}
            footerHead="What You Get:"
            footerTextList={[
              "Distribute to all major platforms",
              "Unlimited releases",
              "Royalty splits for collaborators",
              "Detailed analytics & reports",
              "Keep your master rights",
              "Fast track approval process",
            ]}
          >
            <div className="flex gap-4 items-center">
              <Image
                src="/chat.svg"
                alt="Contact icon"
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

        <div className="h-full">
          <PricingCard
            className="bg-white"
            title="Labels & Distributors"
            caption="For emerging labels and distributors building their catalog and managing multiple artists"
            button1Text="Contact Us"
            button1ClassName="bg-primary-main !text-white"
            variant="primary"
            captionClassName="!text-neutral-700"
            isButtonFooter={true}
            isTextFooter={true}
            footerHead="Everything in Indie Artist +"
            footerTextList={[
              "Bulk upload for multiple releases",
              "Multi-artist management tools",
              "Priority distribution queue",
              "Advanced analytics dashboard",
              "Dedicated account support",
              "Custom release scheduling",
            ]}
          >
            <div className="flex gap-4 items-center">
              <Image
                src="/chat.svg"
                alt="Contact icon"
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

        <div className="h-full md:col-span-2 lg:col-span-1">
          <PricingCard
            className="bg-white"
            title="Aiming Records Label"
            caption="Full-service label experience with dedicated marketing and promotion for serious artists"
            button1Text="Apply Now"
            button1ClassName="bg-primary-main !text-white"
            variant="primary"
            captionClassName="!text-neutral-700"
            isButtonFooter={true}
            isTextFooter={true}
            footerHead="Premium Label Services:"
            footerTextList={[
              "Dedicated marketing team",
              "Playlist pitching & promotion",
              "Social media strategy",
              "PR & media outreach",
              "Release campaign planning",
              "Industry connections & networking",
            ]}
          >
            <div className="flex gap-4 items-center">
              <Image
                src="/chat.svg"
                alt="Contact icon"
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
    </div>
  );
};

export default PricingSection;
