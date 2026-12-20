"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/",
    icon: (
      <svg
        aria-hidden="true"
        focusable="false"
        className="duration-100 hover:text-sec/70 text-sec lg:text-2xl text-xl transition-colors"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 448 512"
        height="26"
        width="26"
        fill="currentColor"
      >
        <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/917829775684",
    icon: (
      <svg
        aria-hidden="true"
        focusable="false"
        className="duration-100 hover:text-sec/70 text-sec lg:text-2xl text-xl transition-colors"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 448 512"
        height="26"
        width="26"
        fill="currentColor"
      >
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/Saf1khan",
    icon: (
      <svg
        aria-hidden="true"
        focusable="false"
        className="duration-100 hover:text-sec/70 text-sec lg:text-2xl text-xl transition-colors"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 496 512"
        height="26"
        width="26"
        fill="currentColor"
      >
        <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
      </svg>
    ),
  },
];

export const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (video.paused) void video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.warn("Audio playback interrupted or failed:", err);
          setIsPlaying(false);
        });
    }
  };

  return (
    <div
      className="hero relative h-[calc(100svh-4.15rem)] md:h-[calc(100svh-7rem)] min-h-[26rem] short-hero:min-h-[18rem] lg:mb-20 flex items-center justify-center overflow-hidden z-20 bg-main font-cabinetGrotesk"
      itemScope
      itemType="http://schema.org/Person"
    >
      {/* Hidden background audio element */}
      <audio ref={audioRef} src="/audio/bg-music.mp3" loop />

      {/* Left Social Links & Vertical Line */}
      <div className="z-50 flex-col flex lg:h-[80vh] lg:max-h-full xl:max-h-[calc(100%-2.5rem)] max-lg:bottom-16 px-4 lg:px-9 lg:-mt-3 xl:mt-10 lg:py-10 items-center left-0 lg:top-0 absolute justify-end lg:justify-between">
        <div className="item lg:block hidden lg:mb-14 h-[40vh] w-[1px] bg-gray-700 relative">
          <div className="absolute bottom-0 right-[50%] transform translate-x-[50%] h-[.3rem] bg-black rounded-[50%] w-[.3rem]"></div>
          <div className="absolute top-0 right-[50%] transform translate-x-[50%] h-[.3rem] bg-black rounded-[50%] w-[.3rem]"></div>
        </div>
        <div className="flex item z-50 w-full gap-2 lg:flex-col lg:gap-5 xl:gap-8">
          {socials.map((social) => (
            <a
              key={social.name}
              className="max-lg:grid max-lg:size-11 max-lg:place-items-center"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ willChange: "transform", backfaceVisibility: "hidden" }}
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Center Text Container Matching Exact DevTools Positioning */}
      <div className="flex max-lg:absolute max-lg:top-[6%] max-lg:w-full short-hero:left-0 short-hero:w-3/5 lg:-mt-24 flex-col lg:flex-row justify-center items-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col item lg:px-0 px-[1rem] text-black z-50 justify-center short-hero:[&_.word]:leading-tight short-hero:[&_[itemprop=jobTitle]]:text-[5vw]"
        >
          <span
            style={{ clipPath: "polygon(0px 0%, 100% 0%, 100% 100%, 0px 100%)" }}
            className="words overflow-hidden lg:leading-[4rem] xl:leading-[5.6rem] md:leading-[3.2rem] leading-[2.5rem]"
          >
            <span
              className="block font-cabinetGrotesk text-[1.2rem] xs:text-[1.5rem] sm:text-[1.6rem] md:text-[1.65rem] lg:text-[1.6rem] text-center mb-1 lg:-mb-1 word"
              itemProp="name"
            >
              Hi! I’m Safwan
            </span>
          </span>
          <span
            style={{ clipPath: "polygon(0px 0%, 100% 0%, 100% 100%, 0px 100%)" }}
            className="words overflow-hidden lg:leading-[4rem] xl:leading-[5.6rem] md:leading-[3.2rem] leading-[2.5rem]"
          >
            <span
              className="block font-cabinetGrotesk text-[clamp(1.65rem,9vw,3.5rem)] lg:text-[4rem] xl:text-[5.4rem] 2xl:text-[6rem] pb-1 text-center word"
              itemProp="jobTitle"
            >
              Full-stack Developer
            </span>
          </span>
          <span
            style={{ clipPath: "polygon(0px 0%, 100% 0%, 100% 100%, 0px 100%)" }}
            className="words overflow-hidden lg:leading-[4rem] xl:leading-[5.6rem] md:leading-[3.2rem] leading-[2.5rem]"
          >
            <span
              className="block font-cabinetGrotesk text-[clamp(1.65rem,9vw,3.5rem)] lg:text-[4rem] xl:text-[5.4rem] 2xl:text-[6rem] pb-1 text-center word"
              itemProp="jobTitle"
            >
              UI &amp; UX Designer.
            </span>
          </span>
        </motion.h1>
      </div>

      {/* Right Vertical Rotated Name Badge */}
      <div
        className="item absolute hidden font-cabinetGrotesk -mt-10 lg:block -rotate-90 top-[40%] -right-[6.5%] transform -translate-y-1/2 writing-mode-vertical-rl text-orientation-mixed tracking-wider pr-5 text-black/90 pointer-events-none"
        style={{ transform: "translate(0%, -50%) rotate(-90deg)" }}
      >
      </div>

      {/* Scroll Down Indicator */}
      <p
        className="item hidden lg:block font-cabinetGrotesk tracking-[1em] text-2xl cursor-default right-[50%] transform translate-x-[50%] absolute z-[100] bottom-10 text-black/80 select-none"
      >
        scroll down
      </p>

      {/* Size the padded video frame from the available Hero height on desktop. */}
      <span className="absolute w-full max-lg:top-[calc(50%+1.25rem)] -translate-y-1/2 max-lg:h-[min(84svh,calc(150%-25rem))] short-hero:w-2/5 short-hero:right-0 short-hero:top-[30%] short-hero:h-full lg:h-[132%] lg:w-auto lg:aspect-video lg:top-[calc(50%-2rem)] lg:left-1/2 lg:-translate-x-1/2 -z-10 pointer-events-none">
        <span className="item relative overflow-hidden w-full h-full block">
          <span className="item w-full h-[5rem] bg-main absolute -bottom-[8rem] right-0 z-20"></span>
          <video
            ref={videoRef}
            aria-hidden="true"
            loop
            autoPlay
            playsInline
            poster="/videos/glassy-poster.webp"
            preload="metadata"
            muted
            className="obj3d w-full h-full object-cover"
            style={{
              transformOrigin: "center center",
              backfaceVisibility: "hidden",
              perspective: 1000,
              willChange: "transform, opacity",
            }}
          >
            <source
              src="/videos/glassy-loop.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </span>
      </span>

      {/* Audio UI Toggle */}
      <button
        onClick={toggleAudio}
        className="absolute bottom-16 right-4 min-h-11 lg:bottom-8 lg:right-8 z-50 mix-blend-difference text-white font-mono text-xs md:text-sm tracking-wider uppercase px-4 py-2 rounded-full border border-white/40 hover:border-white hover:scale-105 transition-all duration-300 backdrop-blur-sm cursor-pointer"
        aria-pressed={isPlaying}
      >
        Sound [{isPlaying ? "ON" : "OFF"}]
      </button>
    </div>
  );
};

export default Hero;
