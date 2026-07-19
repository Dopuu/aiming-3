// import cn from "@/lib/classname";
// import { IconProps } from "@phosphor-icons/react";

import cn from "@/utils/classnames";
import React, {
  HTMLAttributes,
  ReactElement,
  ReactNode,
  cloneElement,
} from "react";

const variantsClass = {
  //   size: {
  //     xs: "_xs_btn",
  //     sm: "_small_btn",
  //     md: "_medium_btn",
  //     lg: "_large_btn",
  //   },
  variant: {
    secondary: "btn-secondary",
    default: "btn-default",
    primary: "btn-primary",
  },
};

interface IButtonProps extends HTMLAttributes<HTMLButtonElement> {
  //   size?: "xs" | "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "default";
  children?: ReactNode;
  text?: string | null;
  disabled?: boolean;
  type?: "button" | "submit";
  //   leftIcon?: ReactElement;
  //   rightIcon?: ReactElement;
  //   slug?: string | null;
}

const Button = ({
  //   size = "md",
  variant = "primary",
  children = "",
  className,
  text = null,
  disabled = false,
  type = "button",
  //   leftIcon,
  //   rightIcon,
  //   slug,
  ...rest
}: IButtonProps) => {
  return (
    <button
      {...rest}
      type={type}
      //   disabled={isLoading ? isLoading : disabled}
      className={cn(
        "flex items-center w-fit ",
        variantsClass.variant[variant],
        // variantsClass.size[size],
        className
      )}
    >
      {/* {leftIcon &&
        cloneElement(leftIcon, {
          className: "mr-2",
        })} */}
      <h3 className=" whitespace-nowrap">{text ?? children}</h3>
      {/* {rightIcon &&
        cloneElement(rightIcon, {
          className: "ml-2",
        })} */}
    </button>
  );
};

export default Button;
