"use client";
import React, { useState } from "react";
import { navLink } from "./navigation";
import Link from "next/link";
import Image from "next/image";
import NavbarDrawer from "@/features/navbar/navbar-drawer";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleDrawer = () => setIsOpen((prev) => !prev);

  return (
    <header className="fixed left-0 top-0 z-[999] w-full">
      <div className="h-[3px] w-full bg-[#ff3530]" />
      <div className="border-b border-[#141412] bg-[#f3f1ec]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/aiming_logo.svg"
              alt="Aiming Records"
              width={40}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
            <span className="bricolage text-[16px] font-extrabold tracking-tight text-ink">
              Aiming Records
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLink.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                className="text-[14px] text-ink-soft transition-colors hover:text-[#ff3530]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contactus"
              className="hidden bg-[#ff3530] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#141412] sm:inline-block"
            >
              Start a release →
            </Link>
            <button onClick={toggleDrawer} className="lg:hidden" aria-label="Menu">
              <Image
                src="/menu.svg"
                alt="menu"
                width={40}
                height={40}
                className="h-9 w-9"
              />
            </button>
          </div>
        </div>
      </div>
      <NavbarDrawer isOpen={isOpen} closeModal={toggleDrawer} />
    </header>
  );
};

export default Navbar;
