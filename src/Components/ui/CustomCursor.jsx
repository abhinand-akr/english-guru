import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./CustomCursor.css";

export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const cursorRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReducedMotion.matches) return;

    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;

    const handleMouseMove = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      if (!visible) setVisible(true);
    };

    const handleMouseDown = () => setClicking(true);
    const handleMouseUp = () => setClicking(false);
    const handleMouseEnter = () => setHovering(true);
    const handleMouseLeave = () => setHovering(false);

    const hoverables = "a, button, .btn, .card, .svc-card, .lv, .testi-card, .course-card, .home-course-card, .feature-card, .cc-enroll-btn, .wa-btn, .btn-primary, .btn-secondary, .btn-dark, .btn-ghost, .btn-link, .theme-toggle, .social-btn, .faq-q, .wa-topic, .nav-cta, .hamburger";

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    document.querySelectorAll(hoverables).forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    const animate = () => {
      const cursor = cursorRef.current;
      if (!cursor) return;

      const ease = 0.15;
      posRef.current.x += (targetRef.current.x - posRef.current.x) * ease;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * ease;

      cursor.style.left = `${posRef.current.x}px`;
      cursor.style.top = `${posRef.current.y}px`;
      cursor.style.transform = `translate(-50%, -50%)${clicking ? " scale(0.85)" : ""}`;

      if (hovering && !cursor.classList.contains("cursor-hover")) {
        cursor.classList.add("cursor-hover");
      } else if (!hovering && cursor.classList.contains("cursor-hover")) {
        cursor.classList.remove("cursor-hover");
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.querySelectorAll(hoverables).forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [reducedMotion, visible, hovering, clicking]);

  if (reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${visible ? "" : "hidden"}`}
      aria-hidden="true"
    />
  );
}