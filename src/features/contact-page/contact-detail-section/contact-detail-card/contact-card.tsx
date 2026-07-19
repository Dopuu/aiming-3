import cn from "@/utils/classnames";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface ContactCardProps {
  title: string;
  description: string;
  icon?: string;
  info?: string;
  image?: string | StaticImageData;
  className?: string;
  textClassName?: string;
}

const ContactCard = ({
  title,
  description,
  icon,
  info,
  image,
  className,
  textClassName,
}: ContactCardProps) => {
  const H5 =
    "text-h5 sm:text-h5-sm md:text-h5-md lg:text-h5-lg font-bold text-neutral-900";
  const paragraphSmall =
    "text-paragraph-small sm:text-paragraph-small-sm md:text-paragraph-small-md lg:text-paragraph-small-lg ";

  return (
    <div
      className={cn(
        className,
        " flex justify-start items-center relative contact_card overflow-hidden  w-full "
      )}
    >
      <div
        className={cn(
          textClassName,
          "max-w-[400px]  w-full absolute z-[99] flex flex-col gap-6 justify-center p-6  items-start "
        )}
      >
        <div className="flex flex-col gap-2">
          <h4 className={H5}>{title}</h4>
          <p>{description}</p>
        </div>
        <div className="rounded-2xl border card_shadow border-neutral-200 bg-white p-4 flex gap-2 items-center">
          {icon && (
            <Image src={icon} alt="contact-icon" width={30} height={30} />
          )}
          <p className={paragraphSmall}>{info}</p>
        </div>
      </div>

      <div className=" inset-0 absolute ">
        <Image
          src="/overlay.svg"
          alt="contact-card"
          width={400}
          height={400}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="  ml-auto h-full 8 w-[45%]">
        {image && (
          <Image
            src={image}
            alt="contact-card"
            width={400}
            height={400}
            className="object-cover w-full h-full"
          />
        )}
      </div>
    </div>
  );
};

export default ContactCard;
