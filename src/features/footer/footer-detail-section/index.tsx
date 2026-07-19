import React from "react";
import FooterLinkSection from "./footer-detail-link-section";
import FooterLogoSection from "./footer-detail-logo-section";

const FooterDetailSection = () => {
  return (
    <div className="bg-primary-darker rounded-[48px] p-8 sm:p-12 lg:p-16 flex flex-col gap-20">
      <FooterLinkSection />
      <FooterLogoSection />
    </div>
  );
};

export default FooterDetailSection;
