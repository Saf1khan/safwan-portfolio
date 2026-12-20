"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useScrollSpring } from "./useScrollSpring";

const HalftoneCanvas = dynamic(() => import("./halftone-wordmark-footer"));

function FooterWordmark({ wordmark }: { wordmark: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const nearby = useInView(ref, { once: true, margin: "600px 0px" });
  return (
    <h2 ref={ref} className="relative aspect-[5/1] w-full shrink-0 select-none overflow-hidden text-center text-[22vw] font-extrabold leading-none">
      {wordmark}
      {nearby && <HalftoneCanvas wordmark={wordmark} />}
    </h2>
  );
}

// Rolling text link with per-character staggered wave animation on hover matching inspect markup
interface RollingLinkProps {
  href: string;
  text: string;
  isExternal?: boolean;
}

const RollingLink: React.FC<RollingLinkProps> = ({ href, text, isExternal = false }) => {
  const [hovered, setHovered] = useState(false);
  const letters = text.split("");
  const Anchor = href.startsWith("/") ? Link : "a";

  return (
    <div className="overflow-hidden">
      <Anchor
        aria-label={text}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        href={href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="block min-h-6 cursor-pointer"
      >
        <div
          className="Footertext text-[0.95rem] cursor-pointer hover:text-gray-400 text-gray-300 transition-colors"
          style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
        >
          <div className="relative overflow-hidden inline-block cursor-pointer select-none">
            {/* Upper row of letters (resting at 0px, translates to -24px on hover) */}
            <div className="block">
              {letters.map((char, i) => (
                <span
                  key={`char-1-${i}`}
                  className="inline-block whitespace-pre transition-transform duration-300 ease-out"
                  style={{
                    transform: hovered ? "translate(0px, -24px)" : "translate(0px, 0px)",
                    transitionDelay: `${i * 18}ms`,
                    translate: "none",
                    rotate: "none",
                    scale: "none",
                  }}
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Lower row of letters (resting at +24px, translates to 0px on hover) */}
            <div className="block absolute top-0 left-0">
              {letters.map((char, i) => (
                <span
                  key={`char-2-${i}`}
                  className="inline-block whitespace-pre transition-transform duration-300 ease-out"
                  style={{
                    transform: hovered ? "translate(0px, 0px)" : "translate(0px, 24px)",
                    transitionDelay: `${i * 18}ms`,
                    translate: "none",
                    rotate: "none",
                    scale: "none",
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Anchor>
    </div>
  );
};

export const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [localTime, setLocalTime] = useState("--:-- UTC+5:30");

  // Real-time dynamic clock
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    let timer: number;
    const updateTime = () => {
      const now = Date.now();
      setLocalTime(`${clock.format(now)} UTC+5:30`);
      timer = window.setTimeout(updateTime, 60_000 - (now % 60_000));
    };

    updateTime();
    return () => window.clearTimeout(timer);
  }, []);

  // Top curve scroll-driven flattening physics (from scaleY: 0.5 to scaleY: 0 as footer enters view)
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "start start"], // corresponds to ScrollTrigger start: "top bottom", end: "top top"
  });

  // Curve starts at 0.5 (arched) and flattens toward 0 into a straight line
  const curveScaleY = useTransform(scrollYProgress, [0, 1], [0.5, 0]);
  const smoothCurveScaleY = useScrollSpring(curveScaleY, { stiffness: 120, damping: 25 });

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="footerSection font-cabinetGrotesk relative overflow-hidden z-[30] bg-sec text-white"
      itemScope
      itemType="http://schema.org/Person"
    >
      {/* 
        1. Top Inverted Oval Curve (FooterCurve)
        origin-bottom ensures scaleY flattens seamlessly from 0.5 to 0 into the straight edge
      */}
      <motion.div
        className="FooterCurve absolute left-1/2 -top-[7rem] w-[120%] -translate-x-1/2 h-[100px] z-50 pointer-events-none origin-bottom"
        style={{
          scaleY: smoothCurveScaleY,
          transformOrigin: "bottom center",
        }}
      >
        <div
          className="cercel absolute right-[-10%] rounded-[50%] h-[750%] w-[120%] bg-main"
        />
      </motion.div>

      {/* 2. Main Footer Body */}
      <div className="font-cabinetGrotesk min-h-[80vh] z-30 lg:min-h-screen gap-12 flex flex-col justify-between text-white lg:pt-24 pt-[2rem] px-[1rem] lg:px-[2rem] relative bg-sec">
        {/* Top Content Row: Navigation, Socials, Local Time, Version, and Buttons */}
        <div className="flex flex-col lg:flex-row justify-between w-full">
          {/* Left Columns Grid */}
          <div className="flex justify-between">
            <div className="lg:text-lg z-50 flex flex-wrap lg:gap-10 gap-6">
              {/* Column 1: LINKS */}
              <div className="flex flex-col gap-2">
                <div className="overflow-hidden">
                  <h2
                    className="Footertext opacity-65 text-sm"
                    style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
                  >
                    LINKS
                  </h2>
                </div>
                <div className="flex gap-1 flex-col whitespace-nowrap leading-6">
                  <RollingLink href="/" text="Home" />
                  <RollingLink href="/works" text="Work" />
                  <RollingLink href="/about" text="About" />
                  <RollingLink href="mailto:safwannkhan1@gmail.com" text="Contact" />
                </div>
              </div>

              {/* Column 2: SOCIALS */}
              <div className="flex flex-col gap-2">
                <div className="overflow-hidden">
                  <h2
                    className="Footertext opacity-65 text-sm"
                    style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
                  >
                    SOCIALS
                  </h2>
                </div>
                <div className="flex gap-1 flex-col whitespace-nowrap leading-6">
                  <RollingLink
                    href="mailto:safwannkhan1@gmail.com"
                    text="Email"
                  />
                  <RollingLink
                    href="https://www.linkedin.com/in/safwankhan"
                    text="LinkedIn"
                    isExternal
                  />
                  <RollingLink
                    href="https://github.com/Saf1khan"
                    text="GitHub"
                    isExternal
                  />
                </div>
              </div>

              {/* Column 3: LOCAL TIME */}
              <div className="flex flex-col gap-2">
                <div className="overflow-hidden">
                  <h2
                    className="Footertext opacity-65 text-sm"
                    style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
                  >
                    LOCAL TIME
                  </h2>
                </div>
                <div className="flex gap-1 flex-col whitespace-nowrap leading-6">
                  <div className="overflow-hidden">
                    <p
                      className="Footertext text-[0.95rem]"
                      style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
                    >
                      {localTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Column 4: VERSION */}
              <div className="flex flex-col gap-2">
                <div className="overflow-hidden">
                  <h2
                    className="Footertext opacity-65 text-sm"
                    style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
                  >
                    VERSION
                  </h2>
                </div>
                <div className="flex gap-1 flex-col whitespace-nowrap leading-6">
                  <div className="overflow-hidden">
                    <p
                      className="Footertext text-[0.95rem]"
                      style={{ translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)" }}
                    >
                      2026 © Edition
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Action Buttons with double-layered overflow-hidden hover transition */}
          <div className="xl:flex-row lg:w-fit w-full lg:px-0 sm:px-[1rem] md:items-start items-center flex-col flex gap-5 pt-10">
            {[
              { label: "+91 78297 75684", href: "tel:+917829775684", itemProp: "telephone" },
              { label: "safwannkhan1@gmail.com", href: "mailto:safwannkhan1@gmail.com", itemProp: "email" },
            ].map(({ label, href, itemProp }) => (
              <div key={href} className="w-full">
                <a
                  href={href}
                  itemProp={itemProp}
                  className="group relative inline-flex min-h-[44px] w-full items-center justify-center overflow-hidden rounded-full border border-white bg-sec px-4 sm:px-6 py-3 font-medium text-white hover:border-transparent lg:w-fit whitespace-nowrap"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-sec">
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full scale-[0.3] rounded-full bg-thr transition-transform duration-300 ease-out group-hover:translate-y-0 group-hover:scale-100"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        <FooterWordmark wordmark="SAFWAN" />

        {/* Structured Schema Data */}
        <div style={{ display: "none" }}>
          <span itemProp="name">Safwan Khan</span>
          <span itemProp="givenName">Safwan</span>
          <span itemProp="familyName">Khan</span>
          <span itemProp="jobTitle">Full-Stack Engineer</span>
          <span itemProp="jobTitle">Frontend Developer</span>
          <a itemProp="url" href="https://linkedin.com/in/safwankhan">
            LinkedIn
          </a>
          <a itemProp="url" href="https://github.com/Saf1khan">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
