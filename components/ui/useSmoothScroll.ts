import { useEffect } from "react";
import type Lenis from "lenis";

// The entrance owns the scroll lock. Only start smoothing once it releases,
// and discard any remaining wheel momentum when the page unmounts.
export function useSmoothScroll(ready: boolean) {
  useEffect(() => {
    if (!ready) return;

    const eligible = window.matchMedia(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let instance: Lenis | undefined;
    let disposed = false;

    const update = async () => {
      if (!eligible.matches) {
        instance?.destroy();
        instance = undefined;
        return;
      }

      try {
        const { default: Lenis } = await import("lenis");
        if (disposed || !eligible.matches || instance) return;
        instance = new Lenis({
          autoRaf: true,
          lerp: 0.16,
          syncTouch: false,
          smoothKeyboard: false,
          stopInertiaOnNavigate: true,
        });
      } catch (error) {
        console.warn("Smooth scrolling unavailable. Using native scrolling.", error);
      }
    };

    eligible.addEventListener("change", update);
    void update();
    return () => {
      disposed = true;
      eligible.removeEventListener("change", update);
      instance?.destroy();
    };
  }, [ready]);
}
