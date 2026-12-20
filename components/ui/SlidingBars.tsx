"use client";

import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useRef } from "react";

const SlidingBarsContent = dynamic(() => import("./SlidingBarsContent"));

export default function SlidingBars() {
  const sectionRef = useRef<HTMLElement>(null);
  const nearby = useInView(sectionRef, { once: true, margin: "1000px 0px" });

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="SlidingBars overflow-hidden md:h-[50vh] h-[25vh] mb-8 relative w-full"
    >
      {nearby && <SlidingBarsContent />}
    </section>
  );
}
