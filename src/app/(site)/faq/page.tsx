import PageHeader from "@/components/paper/page-header";
import FaqSection from "@/features/faq-page/faq-list-section";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ | Aiming Records Music Distribution Services",
  description:
    "Find answers to common questions about Aiming Records' music distribution services, royalties, rights management, and more. Get started with your music career today.",
};

const FAQ = () => {
  return (
    <main>
      <PageHeader
        eyebrow="FAQ — Aiming Records"
        title="Questions,"
        italicTitle="answered straight."
      />
      <div className="mx-auto max-w-[1400px]">
        <FaqSection />
      </div>
      <section>
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-16 sm:px-8 sm:py-20">
          <p className="mono text-[12px] uppercase tracking-[0.16em] text-ink-soft">
            Didn&apos;t find it?
          </p>
          <Link href="/contactus" className="group block w-fit">
            <span className="bricolage block text-[clamp(28px,4vw,56px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink transition-colors group-hover:text-[#ff3530]">
              Ask us directly&nbsp;→
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default FAQ;
