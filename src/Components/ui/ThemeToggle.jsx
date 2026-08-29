import { useTheme } from "../../context/ThemeContext";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import clsx from "clsx";
import { Moon, Sun } from "lucide-react";
import "./ThemeToggle.css";

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();
  const reducedMotion = useReducedMotion();

  if (!mounted) return null;

  return (
    <button
      className={clsx("theme-toggle", reducedMotion && "reduced-motion")}
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={theme === "dark"}
      title={theme === "light" ? "Dark mode" : "Light mode"}
    >
      {theme === "light" ? <Moon size={17} strokeWidth={2} aria-hidden="true" /> : <Sun size={17} strokeWidth={2} aria-hidden="true" />}
    </button>
  );
}