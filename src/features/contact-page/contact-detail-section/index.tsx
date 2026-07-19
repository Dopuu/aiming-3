import React from "react";
import ContactCard from "./contact-detail-card/contact-card";
import contact1 from "@/assets/contactus-page/contact1.png";
import contact2 from "@/assets/contactus-page/contact2.png";
import contact3 from "@/assets/contactus-page/contact3.png";

import c1 from "@/assets/contactus-page/contact1.svg";
import c2 from "@/assets/contactus-page/contact2.svg";
import c3 from "@/assets/contactus-page/contact3.svg";

const ContactDetailSection = () => {
  return (
    <div className="w-full flex flex-col gap-10">
      <ContactCard
        title="Contact us Via Email"
        description="You can contact to us via email regarding you enquiries."
        icon={c1}
        info="info@aimingrecords.com"
        image={contact1}
        className="h-[228px]"
        textClassName=""
      />
      <ContactCard
        title="Find our office"
        description="Visit our office for personal assistance. Use the map below and location to reach out"
        icon={c2}
        info="85 Great Portland St, London W1W 7LT, UK"
        image={contact2}
        className="!h-[250px]"
      />
    </div>
  );
};

export default ContactDetailSection;
