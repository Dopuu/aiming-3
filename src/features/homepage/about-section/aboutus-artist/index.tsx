import Image from "next/image";
import React from "react";
import artist1 from "@/assets/homepage/aboutus/artist1.png";
import artist2 from "@/assets/homepage/aboutus/artist2.png";
import artist3 from "@/assets/homepage/aboutus/artist3.png";
import artist4 from "@/assets/homepage/aboutus/artist4.png";

const HomeAboutUsArtist = () => {
  return (
    <div className="flex items-center gap-2 bg-neutral-50 p-2 rounded-[56px] ">
      <div>
        <div className="flex gap-2 items-center rounded-[56px] epilogue bg-white p-2">
          <Image
            src={artist1}
            alt="artist1"
            width={48}
            height={48}
            className="w-[48px] h-[48px]  object-cover"
          />
          <div className="px-4">
            <h6 className="text-h6 text-neutral-900 sm:text-h6-sm md:text-h6-md lg:text-h6-lg  font-bold">
              Kristian
            </h6>
            <p className="text-paragraph-small sm:text-paragraph-small-sm md:text-paragraph-small-md lg:text-paragraph-small-lg font-normal text-neutral-800">
              Individual Artist, UK
            </p>
          </div>
        </div>
      </div>
      <div>
        <Image
          src={artist2}
          alt="artist2"
          width={48}
          height={48}
          className="w-[48px] h-[48px]  object-cover"
        />
      </div>
      <div>
        <Image
          src={artist4}
          alt="artist4"
          width={48}
          height={48}
          className="w-[48px] h-[48px]  object-cover"
        />
      </div>
      <div>
        <Image
          src={artist3}
          alt="artist3"
          width={48}
          height={48}
          className="w-[48px] h-[48px]  object-cover"
        />
      </div>
    </div>
  );
};

export default HomeAboutUsArtist;
