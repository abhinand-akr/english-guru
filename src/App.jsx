import { useState, useEffect, useRef } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useLenis, useScrollTriggerSync } from "./hooks/useLenis";
import { useGSAP } from "./hooks/useGSAP";
import { useReducedMotion } from "./hooks/useReducedMotion";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import LevelsPage from "./pages/LevelsPage";
import ScrollToTop from "./Components/Scrolltotop";
import LoadingScreen from "./Components/Loadingscreen";
import Footer from "./Components/Footer";
import CustomCursor from "./Components/ui/CustomCursor";
import "./Styles/global.css";
import "./Styles/transitions.css";

function AppContent() {
  const { mounted: themeMounted } = useTheme();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("home");
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const lenis = useLenis();
  const { gsap, ScrollTrigger } = useGSAP();
  const reducedMotion = useReducedMotion();
  const scrollTriggerSynced = useRef(false);

  // Sync Lenis with ScrollTrigger
  useScrollTriggerSync(lenis);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    window.history.pushState({ page: "home", level: null }, "");
    const handlePop = (e) => {
      const state = e.state;
      if (state) {
        setPage(state.page || "home");
        setSelectedLevel(state.level || null);
      } else {
        setPage("home");
        setSelectedLevel(null);
      }
    };
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const goTo = (pg, levelId = null) => {
    setTransitioning(true);
    setTimeout(() => {
      setPage(pg);
      setSelectedLevel(levelId);
      window.history.pushState({ page: pg, level: levelId }, "");
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0 });
      }
      setTransitioning(false);
    }, 250);
  };

  // Refresh ScrollTrigger on page change
  useEffect(() => {
    if (page === "home") {
      setTimeout(() => ScrollTrigger.refresh(), 300);
    }
  }, [page, ScrollTrigger]);

  if (loading) return <LoadingScreen onComplete={() => setLoading(false)} />;

  return (
    <>
      <Navbar setPage={goTo} currentPage={page} />
      <div className={`page-wrap ${transitioning ? "fade-out" : "fade-in"}`}>
        {page === "home" && (
          <Home setPage={goTo} currentPage={page} />
        )}
        {page === "levels" && (
          <LevelsPage selectedLevel={selectedLevel} />
        )}
      </div>
      <Footer setPage={goTo} />
      <ScrollToTop />
      {!reducedMotion && <CustomCursor />}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}