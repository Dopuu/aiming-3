import TitleSection from "@/components/title-section/title";
import React from "react";
import HomeAboutUsArtist from "./aboutus-artist";

const HomeAboutUsSection = () => {
  return (
    <section className="app-layout py-20 lg:py-40 flex flex-col gap-20 lg:gap-[120px] items-center">
      <TitleSection
        redTextTitle1="Artist"
        title2="Testimonials"
        title1ClassName="text-neutral-900"
        title2ClassName="text-neutral-900"
        heading1ClassName="justify-center"
        heading2ClassName="justify-center text-center"
        className="justify-center"
      />
      <p className="section-layout text-center text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg font-normal italic instrument lg:px-[200px] xl:px-[120px]">
        &ldquo;Aiming Records has been a game-changer for my music career.
        The distribution process is seamless, and their analytics help me
        understand my audience better. The team is always responsive and
        supportive. I couldn&apos;t ask for a better partner in my journey.&rdquo;
      </p>
      <HomeAboutUsArtist />
    </section>
  );
};

export default HomeAboutUsSection;
