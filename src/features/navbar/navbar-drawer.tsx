"use client";
import { navLink } from "@/components/layout/navbar/navigation";
import Button from "@/components/ui/button/button";
import Drawer from "@/components/ui/drawer/drawer";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { RxCross1 } from "react-icons/rx";

const NavbarDrawer = ({
  isOpen,
  closeModal,
}: {
  isOpen: boolean;
  closeModal: () => void;
}) => {
  return (
    <Drawer size={320} isOpen={isOpen} toggleDrawer={closeModal}>
      <div className="p-4 flex flex-col gap-4">
        <div
          onClick={closeModal}
          className=" rounded-full cursor-pointer bg-neutral-200 ml-auto w-fit p-2"
        >
          <RxCross1 size={18} />
        </div>
        {navLink.map((link) => (
          <Link
            href={link.path}
            key={link.id}
            className="px-6 whitespace-nowrap py-4 paragraph-regular text-neutral-900"
          >
            {link.name}
          </Link>
        ))}
        <Link href="/contactus">
          <Button
            text={"Get Started"}
            variant="primary"
            className="rounded-2xl block sm:hidden w-full text-h6  sm:text-h6-sm md:text-h6-md  lg:text-lg font-bold text-primary-lightest  px-8 py-4"
          />
        </Link>
      </div>
    </Drawer>
  );
};

export default NavbarDrawer;
