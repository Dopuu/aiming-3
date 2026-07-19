import TitleSection from "@/components/title-section/title";
import React from "react";
import DistributionSection from "./distribution-section";
import ExploreFeatureSection from "./explore-feature-section";

const HomeWhyUsSection = () => {
  return (
    <section className="bg-neutral-900 rounded-[56px] sm:rounded-[72px] md:rounded-[80px] lg:rounded-[120px]">
      <div className="section-layout flex flex-col gap-20 lg:gap-[120px] items-center py-20 md:py-[120px] lg:py-40">
        <TitleSection
          title1="Why"
          redTextTitle1="Choose"
          title2="Aiming Records?"
          title1ClassName="text-center"
          heading1ClassName="justify-center"
        />
        <div className="flex flex-col  lg:flex-row gap-6 items-center h-full">
          <DistributionSection />
          <ExploreFeatureSection />
        </div>
      </div>
    </section>
  );
};

export default HomeWhyUsSection;
