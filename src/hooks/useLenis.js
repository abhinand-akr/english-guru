import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useLenis(options = {}) {
  const lenisRef = useRef(null);
  const optionsRef = useRef(options);
  const frameRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: false,
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
      infinite: false,
      ...optionsRef.current,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      frameRef.current = requestAnimationFrame(raf);
    }

    frameRef.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameRef.current);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef.current;
}

export function useScrollTriggerSync(lenis) {
  useEffect(() => {
    if (!lenis || typeof ScrollTrigger === "undefined") return;

    const scrollTrigger = ScrollTrigger;

    const onScroll = () => scrollTrigger.update();

    lenis.on("scroll", onScroll);

    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);
}