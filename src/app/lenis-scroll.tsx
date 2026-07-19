"use client";

import ReactLenis, { useLenis } from "lenis/react";

const LenisScrollLayout = ({ children }: { children: React.ReactNode }) => {
  return <ReactLenis root>{children}</ReactLenis>;
};

export default LenisScrollLayout;
