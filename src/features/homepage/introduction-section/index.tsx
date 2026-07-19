import Image from "next/image";
import React from "react";
import intro1 from "@/assets/homepage/introduction/Intro1.svg";
import intro2 from "@/assets/homepage/introduction/Intro2.svg";
import intro3 from "@/assets/homepage/introduction/Intro3.svg";
import intro4 from "@/assets/homepage/introduction/Intro4.svg";

const introductionFeatures = [
  {
    id: 1,
    title: "Fast Payouts",
    image: intro1,
  },
  {
    id: 2,
    title: "Global Distribution",
    image: intro2,
  },
  {
    id: 3,
    title: "Real-Time Insights",
    image: intro3,
  },
  {
    id: 4,
    title: "Rights Management",
    image: intro4,
  },
];

const IntroductionSection = () => {
  const intro_font =
    "text-intro epilogue sm:text-intro-sm md:text-intro-md lg:text-intro-lg";

  const H5 =
    "text-h5  epilogue font-bold text-center text-neutral-800 sm:text-h5-sm md:text-h5-md lg:text-h5-lg";
  return (
    <section className="linear_gradient__bg h-100 ">
      <div className="app-layout flex flex-col gap-[120px] py-[120px] top-0 mx-auto left-0 right-0">
        <p
          className={`${intro_font} text-neutral-600 text-center text-balance`}
        >
          <span className="text-primary-main">Aiming Records</span> is the
          distribution platform built for artists, producers and labels. Get
          your music onto every major streaming service, split earnings fairly
          with your collaborators, and see exactly where every stream and every
          euro goes. You keep 100% ownership of your masters — we handle the
          distribution, collection and reporting, and pay you transparently
          through one dashboard.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 sm:gap-6">
          {introductionFeatures.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center gap-8">
              <Image
                src={feature.image}
                alt={feature.title}
                width={80}
                height={80}
                sizes="100vw"
                className="object-contain w-[80px] h-[80px]"
              />
              <h6 className={H5}>{feature.title}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroductionSection;
