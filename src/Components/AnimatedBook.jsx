import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./AnimatedBook.css";

export default function AnimatedBook({ className = "" }) {
  const reducedMotion = useReducedMotion();
  const splineRef = useRef(null);
  const bookRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const spline = splineRef.current;
    if (!spline) return;

    let bookObject = null;

    const findBook = (object) => {
      if (object.name && (object.name.toLowerCase().includes("book") || object.name.toLowerCase().includes("cover"))) {
        return object;
      }
      if (object.children) {
        for (const child of object.children) {
          const found = findBook(child);
          if (found) return found;
        }
      }
      return null;
    };

    const initAnimation = () => {
      const scene = spline.scene;
      if (!scene) return;

      bookObject = findBook(scene);
      if (!bookObject) return;

      bookRef.current = bookObject;

      // Initial state - book closed
      gsap.set(bookObject.rotation, { y: 0 });

      // Create scroll-triggered animation
      animationRef.current = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          onUpdate: (self) => {
            if (bookObject) {
              // Rotate book open based on scroll progress
              const progress = self.progress;
              bookObject.rotation.y = progress * Math.PI * 0.4; // Open up to ~72 degrees
            }
          },
        },
      });
    };

    // Wait for spline to load
    const checkLoaded = setInterval(() => {
      if (spline.scene) {
        clearInterval(checkLoaded);
        initAnimation();
      }
    }, 100);

    return () => {
      clearInterval(checkLoaded);
      if (animationRef.current) {
        animationRef.current.kill();
      }
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === document.querySelector(".hero")) {
          st.kill();
        }
      });
    };
  }, [reducedMotion]);

  return (
    <div className={`animated-book ${className}`} aria-hidden="true" />
  );
}