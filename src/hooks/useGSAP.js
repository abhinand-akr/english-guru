import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

export function useGSAP() {
  useEffect(() => {
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.killTweensOf("*");
    };
  }, []);

  return { gsap, ScrollTrigger, Flip };
}

export function useScrollTrigger(trigger, animation, options = {}) {
  const { gsap, ScrollTrigger } = useGSAP();
  const ctxRef = useRef(null);

  useEffect(() => {
    ctxRef.current = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger,
        animation,
        ...options,
      });
      return () => st.kill();
    });
  }, [trigger, animation, options, gsap, ScrollTrigger]);

  return ctxRef;
}