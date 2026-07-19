import React from "react";
import cn from "@/utils/classnames";

type TitleSectionProps = {
  title1?: string;
  redTextTitle1?: string;
  title2?: string;
  redTextTitle2?: string;
  classNames?: string;
  title1ClassName?: string;
  redTextTile1ClassName?: string;
  title2ClassName?: string;
  redTextTile2ClassName?: string;
  heading1ClassName?: string;
  heading2ClassName?: string;
  className?: string;
  caption?: string;
};

const H2 =
  "text-h2 sm:text-h2-sm md:text-h2-md lg:text-h2-lg xl:text-h2-xl font-extrabold";

const TitleSection = ({
  title1,
  redTextTitle1,
  title2,
  redTextTitle2,
  title1ClassName,
  redTextTile1ClassName,
  title2ClassName,
  redTextTile2ClassName,
  heading1ClassName,
  heading2ClassName,
  className,
  caption,
}: TitleSectionProps) => {
  return (
    <div className={cn(className, "flex flex-col items-center  gap-2 ")}>
      <h2
        className={`${H2} ${heading1ClassName} flex gap-4 items-center text-neutral-50 epilogue w-full`}
      >
        {title1 && <span className={cn(title1ClassName)}>{title1}</span>}
        {redTextTitle1 && (
          <span
            className={cn(
              redTextTile1ClassName,
              "text-primary-main instrument font-normal italic"
            )}
          >
            {redTextTitle1}
          </span>
        )}
      </h2>
      <h2
        className={`${H2} ${heading2ClassName} flex gap-4 items-center text-neutral-50 epilogue w-full`}
      >
        <span className={cn(title2ClassName)}>{title2} </span>
        <span
          className={cn(
            redTextTile2ClassName,
            "text-primary-main font-normal instrument italic"
          )}
        >
          {redTextTitle2}
        </span>
      </h2>
      <p className="text-paragraph-lg sm:text-paragraph-lg-sm md:text-paragraph-lg-md lg:text-paragraph-lg-lg text-neutral-800 ">
        {caption}
      </p>
    </div>
  );
};

export default TitleSection;
