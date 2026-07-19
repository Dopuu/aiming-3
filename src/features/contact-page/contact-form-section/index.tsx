import React from "react";
import FormSection from "./form-section";

const ContactFormSection = () => {
  const H4 =
    "text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg text-neutral-900 font-bold";

  const paragraphLg =
    "text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg text-neutral-700";

  return (
    <div className="w-full p-10 flex flex-col gap-6 rounded-[32px] card-shadow  bg-white">
      <h4 className={H4}>Let&apos;s Get started</h4>
      <p className={paragraphLg}>Introduce yourself</p>
      <FormSection />
    </div>
  );
};

export default ContactFormSection;
