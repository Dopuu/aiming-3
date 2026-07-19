import Button from "@/components/ui/button/button";
import cn from "@/utils/classnames";
import React, { ReactElement, ReactNode } from "react";

const PricingCard = ({
  button1ClassName,
  button2ClassName,
  button1Text,
  button2Text,
  title,
  caption,
  className,
  children,
  variant,
  titleClassName,
  captionClassName,
  isButtonFooter,
  isTextFooter,
  footerHead,
  footerTextList,
  footerClassName,
}: {
  className?: string;
  title?: string;
  caption?: string;
  button1ClassName?: string;
  button2ClassName?: string;
  button1Text?: string;
  button2Text?: string;
  children?: ReactElement;
  titleClassName?: string;
  captionClassName?: string;
  variant?: "primary" | "secondary" | "default";
  isButtonFooter?: boolean;
  isTextFooter?: boolean;
  footerHead?: string;
  footerTextList?: string[];
  footerClassName?: string;
}) => {
  const H4 =
    "text-h4 sm:text-h4-sm md:text-h4-md lg:text-h4-lg  font-extrabold";
  const H6 = "text-h6 sm:text-h6-sm md:text-h6-md lg:text-h6-lg  font-bold";

  const paragraphSmall =
    "text-paragraph-small sm:text-paragraph-small-sm md:text-paragraph-small-md lg:text-paragraph-small-lg ";

  return (
    <div
      className={cn(
        className,
        "p-8 h-full grid grid-rows-[auto_1px_auto_1px_auto] gap-8 card-shadow epilogue items-start rounded-[40px]"
      )}
    >
      <div className="space-y-4">
        <h4 className={cn(titleClassName, `${H4} text-neutral-900 font-bold `)}>
          {title}
        </h4>
        <p
          className={cn(captionClassName, `${paragraphSmall} text-neutral-800 min-h-[48px]`)}
        >
          {caption}
        </p>
      </div>

      <hr className="text-neutral-300 w-full" />

      <div className="min-h-[80px] flex items-center">
        {children}
      </div>

      <hr className=" w-full text-neutral-300" />

      {isButtonFooter && (
        <div className="flex w-full  flex-col gap-4 items-center">
          <Button
            className={cn(button1ClassName, `${H6} w-full   justify-center`)}
            variant={variant}
            text={button1Text}
          />
          {button2Text && (
            <Button
              className={cn(
                button2ClassName,
                `${H6}  w-full border border-neutral-500 justify-center  `
              )}
              variant="secondary"
              text={button2Text}
            />
          )}
        </div>
      )}
      {isTextFooter && (
        <>
          <hr className=" w-full text-neutral-300" />

          <div className="flex flex-col gap-6">
            {footerHead && (
              <p
                className={cn(
                  footerClassName,
                  `${H6} text-neutral-900 font-bold  `
                )}
              >
                {footerHead}
              </p>
            )}
            <div className="space-y-4">
              {footerTextList &&
                footerTextList.map((list: string, index: any) => (
                  <p
                    key={index}
                    className={cn(
                      footerClassName,
                      `${paragraphSmall} font-normal text-neutral-800`
                    )}
                  >
                    {list}
                  </p>
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PricingCard;
