import { useEffect, useEffectEvent, type RefObject } from "react";
import { cancelFrame, frame, type FrameData } from "framer-motion";

export function useVisibleFrame(
  ref: RefObject<HTMLElement | null>,
  update: (delta: number) => void,
) {
  const tick = useEffectEvent(({ delta }: FrameData) => update(delta));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) frame.update(tick, true);
      else cancelFrame(tick);
    }, { rootMargin: "100px 0px" });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelFrame(tick);
    };
  }, [ref]);
}
