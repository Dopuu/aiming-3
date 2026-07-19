import Link from "next/link";
import React from "react";

const H5 =
  "text-h5  epilogue font-bold sm:text-h5-sm md:text-h5-md lg:text-h5-lg";

const paragraph_regular =
  "text-paragraph-regular  epilogue sm:text-paragraph-regular-sm md:text-paragraph-regular-md lg:text-paragraph-regular-lg";

const FooterLinkSection = () => {
  return (
    <div className="text-white flex flex-col lg:flex-row gap-12 lg:gap-[120px]">
      <div className="w-full space-y-4">
        <p className={`${H5} flex flex-col  `}>
          <span className=" epilogue">
            Don&apos;t let this chance slip away
          </span>
        </p>
        <p className={paragraph_regular}>
          Be part of a community of passionate musicians. Who knows? Your next
          hit could be just around the corner.
        </p>
      </div>
      <div className="w-full flex flex-col md:flex-row gap-12">
        <div className="flex flex-col gap-4 w-full">
          <p className={H5}>Quick Links</p>
          <hr />
          <div className="flex flex-col gap-3">
            <Link href="/">
              <p className={paragraph_regular}>Home</p>
            </Link>
            <Link href="/aboutus">
              <p className={paragraph_regular}>About Us</p>
            </Link>
            <Link href="/whyus">
              <p className={paragraph_regular}>Why Us</p>
            </Link>
            <Link href="/pricing">
              <p className={paragraph_regular}>Pricing</p>
            </Link>
            <Link href="/faq">
              <p className={paragraph_regular}>FAQ</p>
            </Link>
            <Link href="/contactus">
              <p className={paragraph_regular}>Contact Us</p>
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-4 w-full">
          <p className={H5}>Legal</p>
          <hr />
          <div className="space-y-3">
            <Link href="/privacy-policy">
              <p className={paragraph_regular}>Privacy Policy</p>
            </Link>
            <Link href="/cookie-policy">
              <p className={paragraph_regular}>Cookie Policy</p>
            </Link>
            <Link href="/terms-of-use">
              <p className={paragraph_regular}>Terms of Use</p>
            </Link>
            <Link href="/anti-fraud-policy">
              <p className={paragraph_regular}>Anti-Fraud Policy</p>
            </Link>
            <Link href="/dmca-policy">
              <p className={paragraph_regular}>DMCA Policy</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterLinkSection;
