import { useMotionValueEvent, useSpring, type MotionValue, type SpringOptions } from "framer-motion";

// Lenis already interpolates wheel input. Follow those positions directly,
// but keep the existing spring for native touch, keyboard and scrollbar input.
export function useScrollSpring(source: MotionValue<number>, options: SpringOptions) {
  const value = useSpring(source.get(), options);

  useMotionValueEvent(source, "change", (position) => {
    if (document.documentElement.classList.contains("lenis-smooth")) {
      value.jump(position);
    } else {
      value.set(position);
    }
  });

  return value;
}
