"use client";

import React from "react";
import { motion } from "framer-motion";
import type { ProjectData } from "@/lib/projects-data";

interface ProjectHeroProps {
  project: ProjectData;
}

import styles from "./ProjectHero.module.css";

function HeroWords({ text }: { text: string }) {
  return (
    <span className="inline-block">
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em] leading-none">
          <span
            className={styles.word}
            style={{ animationDelay: i * 35 + "ms" }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <div className="pt-8 sm:pt-10 md:pt-20 pb-6 sm:pb-8 text-black select-none">
      <div className="max-w-8xl mx-auto px-4 sm:px-[1rem] lg:px-[2rem]">
        {/* Top Header Flex Row */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-12 items-start justify-between mb-6 sm:mb-8 lg:mb-12">
          {/* Left Column: Project Title */}
          <div className="min-w-0 w-full lg:w-auto">
            <h1 aria-label={project.title} className="project-title font-cabinetGrotesk text-[2rem] sm:text-[2.5rem] md:text-[3.5rem] lg:text-[clamp(3rem,5.4vw,5rem)] font-bold leading-[1.1] sm:leading-tight lg:leading-none">
              <HeroWords text={project.title} />
            </h1>
          </div>

          {/* Right Column: Subtitle & Italic Description */}
          <div className="lg:shrink-0 lg:pt-8 lg:space-y-2 space-y-0 text-start lg:text-end w-full lg:w-auto">
            <h2 className="project-subtitle font-cabinetGrotesk text-sm sm:text-base md:text-xl lg:text-2xl font-normal">
              <HeroWords text={project.subtitle} />
            </h2>

            <div className="project-description font-cabinetGrotesk text-sm sm:text-base md:text-xl lg:text-2xl italic">
              <HeroWords text={project.description} />
            </div>
          </div>
        </div>

        {/* Bottom Row: Scroll to Explore */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-4 h-4 md:w-5 md:h-5 text-black"
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </motion.div>
            <span className="font-cabinetGrotesk text-xs sm:text-sm md:text-base lg:text-lg font-medium">
              Scroll to Explore
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
