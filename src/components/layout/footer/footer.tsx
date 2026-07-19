import React from "react";
import Link from "next/link";
import Image from "next/image";
import { navLink } from "@/components/layout/navbar/navigation";
import yt from "@/assets/footer/fyt.svg";
import fb from "@/assets/footer/ffb.svg";
import x from "@/assets/footer/fx.svg";
import ig from "@/assets/footer/fig.svg";
import tt from "@/assets/footer/ftt.svg";

const socials = [
  { image: x, name: "Twitter", link: "https://twitter.com/aimingrecords" },
  { image: fb, name: "Facebook", link: "https://facebook.com" },
  { image: yt, name: "YouTube", link: "https://youtube.com" },
  { image: ig, name: "Instagram", link: "https://www.instagram.com/aimingrecords" },
  { image: tt, name: "TikTok", link: "https://tiktok.com" },
];

const Footer = () => {
  return (
    <footer className="border-t border-ink bg-[#ff3530] text-white">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="flex flex-col justify-between gap-14 lg:flex-row lg:items-start">
          <Image
            src="/logo.svg"
            alt="Aiming Records"
            width={575}
            height={350}
            sizes="100vw"
            className="h-auto w-full max-w-[520px] shrink-0 object-contain"
          />

          <div className="flex flex-wrap gap-14 lg:gap-20">
            <div className="flex flex-col gap-3">
              <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                Company
              </span>
              {navLink.map((link) => (
                <Link
                  key={link.id}
                  href={link.path}
                  className="text-[15px] font-medium text-white/90 transition-opacity hover:opacity-70"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contactus"
                className="text-[15px] font-medium text-white/90 transition-opacity hover:opacity-70"
              >
                Contact
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                Platform
              </span>
              <a
                href="https://artists.aimingrecords.com"
                className="text-[15px] font-medium text-white/90 transition-opacity hover:opacity-70"
              >
                Artist login
              </a>
              <a
                href="mailto:info@aimingrecords.com"
                className="text-[15px] font-medium text-white/90 transition-opacity hover:opacity-70"
              >
                info@aimingrecords.com
              </a>
            </div>

            <div className="flex flex-col gap-4">
              <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                Stay connected
              </span>
              <div className="flex items-center gap-4">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.link}
                    aria-label={s.name}
                    className="transition-transform hover:-translate-y-0.5"
                  >
                    <Image
                      src={s.image}
                      alt={s.name}
                      width={36}
                      height={36}
                      className="h-9 w-9 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/25 pt-6 md:flex-row">
          <span className="mono text-[11px] uppercase tracking-[0.12em] text-white/70">
            © 2026 Dopuu Ltd d/b/a Aiming Records · 85 Great Portland Street,
            London W1W 7LT · Company No. 15665928
          </span>
          <span className="mono text-[11px] uppercase tracking-[0.12em] text-white/70">
            Made in London ✦
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
