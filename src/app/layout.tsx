import type { Metadata } from "next";
import { Epilogue, Instrument_Serif, Bricolage_Grotesque } from "next/font/google";
import Script from "next/script";  // Import Script from next/script
import "./globals.css";
import Navbar from "@/components/layout/navbar/navbar";
import Footer from "@/components/layout/footer/footer";
import "react-modern-drawer/dist/index.css";
import LenisScrollLayout from "./lenis-scroll";
import Template from "./template";
import { Toaster } from "react-hot-toast";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-epilogue",
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-instrument",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "800"],
  style: "normal",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aimingrecords.com/"),
  title: "Aiming Records | UK's Top Music Distribution for Independent Artists",
  description:
    "Elevate your music career with Aiming Records. Global distribution, highest payouts, and expert support for UK independent artists and producers. Reach millions today!",
  keywords: [
    "Music distribution services",
    "Digital music distribution",
    "Independent artist distribution",
    "Global music distribution",
    "How to get my music on Spotify",
    "How to protect music rights online",
    "Spotify music distribution",
    "Apple Music distribution",
    "Music distribution UK",
    "Fastest way to distribute music online",
    "Music distribution for small record labels",
    "Highest Payout Music Distribution",
  ],
  openGraph: {
    title:
      "Aiming Records | UK's Top Music Distribution for Independent Artists",
    description:
      "Elevate your music career with Aiming Record. Global distribution, highest payouts, and expert support for UK independent artists and producers. Reach millions today!",
    url: "https://aimingrecords.com/",
    type: "website",
    siteName: "Aiming Records",
    images: ["https://aimingrecords.com/OG.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <head>
        <link rel="canonical" href="https://aimingrecords.com/" />
      </head>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-SXKD0SPDH8"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-SXKD0SPDH8');
        `}
      </Script>
      <html lang="en">
        <body
          className={`${epilogue.variable} ${instrument.variable} ${bricolage.variable}`}
        >
          <LenisScrollLayout>
            <Template>
              <Toaster
                containerClassName="z-[99999]"
                position="top-center"
                reverseOrder={false}
              />
              <Navbar />
              {children}
              <Footer />
            </Template>
          </LenisScrollLayout>
        </body>
      </html>
    </>
  );
}
