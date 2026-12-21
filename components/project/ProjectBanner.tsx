"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { ProjectData } from "@/lib/projects-data";

interface ProjectBannerProps {
  project: ProjectData;
}

export default function ProjectBanner({ project }: ProjectBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const containerScale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <div
      id="project-banner-section"
      ref={containerRef}
      className="px-3 pt-3 sm:px-4 sm:pt-4 md:px-8 md:pt-8 relative overflow-hidden w-full select-none"
      style={{
        borderRadius: "0rem",
        willChange: "transform, padding",
      }}
    >
      <motion.div
        style={{ scale: containerScale, willChange: "transform, padding" }}
        className="w-full aspect-video min-h-[42svh] max-h-screen overflow-hidden relative bg-[#171717]"
      >
        <motion.img
          style={{ scale: imageScale }}
          alt={project.title}
          src={project.heroImage || project.image}
          className={`absolute inset-0 w-full h-full ${project.image.endsWith("/cover") ? "object-contain" : "object-cover"}`}
          fetchPriority="high"
          loading="eager"
        />
      </motion.div>
    </div>
  );
}
