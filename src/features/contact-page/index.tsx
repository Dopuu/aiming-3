import React from "react";
import ContactFormSection from "./contact-form-section";
import ContactDetailSection from "./contact-detail-section";

const ContactSection = () => {
  return (
    <div className=" w-full flex flex-col lg:flex-row gap-10">
      <ContactFormSection />
      <ContactDetailSection />
    </div>
  );
};

export default ContactSection;
