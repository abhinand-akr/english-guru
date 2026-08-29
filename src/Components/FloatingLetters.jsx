import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./FloatingLetters.css";

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
const PLANES = ["✈️", "📝", "📚", "✏️", "🎓", "📖", "💡", "⭐"];

export default function FloatingLetters({ className = "", count = 15 }) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect() || { width: window.innerWidth, height: window.innerHeight };
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      initItems(canvas.width, canvas.height);
    };

    const initItems = (width, height) => {
      if (!width || !height) return;

      itemsRef.current = Array.from({ length: count }, (_, i) => {
        const isPlane = Math.random() < 0.3;
        return {
          x: Math.random() * width,
          y: height + Math.random() * height,
          startY: height + Math.random() * height,
          char: isPlane ? PLANES[Math.floor(Math.random() * PLANES.length)] : LETTERS[Math.floor(Math.random() * LETTERS.length)],
          fontSize: Math.random() * 16 + 16,
          speed: Math.random() * 0.5 + 0.3,
          rotation: (Math.random() - 0.5) * 0.3,
          rotationSpeed: (Math.random() - 0.5) * 0.005,
          opacity: Math.random() * 0.4 + 0.1,
          color: Math.random() > 0.5 ? "gold" : "teal",
          sway: Math.random() * 30 + 10,
          swaySpeed: Math.random() * 0.002 + 0.001,
          swayOffset: Math.random() * Math.PI * 2,
          isPlane,
        };
      });
    };

    const animate = (time) => {
      const { width, height } = canvas;
      if (!ctx || !width || !height) return;

      ctx.clearRect(0, 0, width, height);

      itemsRef.current.forEach((item) => {
        item.y -= item.speed * window.devicePixelRatio;
        item.rotation += item.rotationSpeed;
        item.swayOffset += item.swaySpeed;

        const swayX = Math.sin(item.swayOffset) * item.sway * window.devicePixelRatio;

        if (item.y < -50 * window.devicePixelRatio) {
          item.y = height + 50 * window.devicePixelRatio;
          item.x = Math.random() * width;
          item.swayOffset = Math.random() * Math.PI * 2;
        }

        ctx.save();
        ctx.translate(item.x + swayX, item.y);
        ctx.rotate(item.rotation);
        ctx.font = `${item.fontSize * window.devicePixelRatio}px "Cormorant Garamond", serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = item.color === "gold"
          ? `rgba(233, 196, 106, ${item.opacity})`
          : `rgba(29, 154, 122, ${item.opacity})`;
        ctx.fillText(item.char, 0, 0);
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion, count]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`floating-letters ${className}`}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}