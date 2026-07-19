"use client";
import Button from "@/components/ui/button/button";
import Link from "next/link";
import React, { useState } from "react";
import NavbarDrawer from "./navbar-drawer";

const NavButton = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleDrawer = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <>
      <Link href="/contactus">
        <Button
          onClick={toggleDrawer}
          text={"Get Started"}
          variant="primary"
          className="rounded-2xl  w-full text-h6  sm:text-h6-sm md:text-h6-md  lg:text-lg font-bold text-primary-lightest  px-8 py-4"
        />
      </Link>
    </>
  );
};

export default NavButton;
