import { useEffect, useRef } from "react";
import { openWhatsApp } from "../utils/whatsapp";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";
import ParticleBackground from "../Components/ParticleBackground";
import AnimatedBook from "../Components/AnimatedBook";
import FloatingLetters from "../Components/FloatingLetters";
import "./Hero.css";

export default function Hero({ setPage }) {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  const handleStart = () => {
    openWhatsApp("Hi! I want to start learning English at English Guru. Can you help me get started?");
  };

  const handleExplore = () => {
    setPage("levels");
  };

  useEffect(() => {
    if (reducedMotion) return;

    const hero = heroRef.current;
    const content = contentRef.current;
    const indicator = scrollIndicatorRef.current;
    if (!hero || !content) return;

    // Initial animation for hero content
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      content.querySelector(".hero-tag"),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 }
    )
      .fromTo(
        content.querySelector("h1"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15 },
        "-=0.4"
      )
      .fromTo(
        content.querySelector(".hero-sub"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        content.querySelector(".cta-row"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      );

    // Scroll indicator animation
    if (indicator) {
      gsap.to(indicator, {
        y: 10,
        opacity: 0.4,
        duration: 1.5,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
      });
    }

    // Scroll-triggered animations
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          // Fade out hero content as user scrolls
          if (content) {
            content.style.opacity = 1 - progress * 1.5;
            content.style.transform = `translateY(${progress * -50}px) scale(${1 - progress * 0.1})`;
          }
          // Parallax for book
          const book = hero.querySelector(".animated-book");
          if (book) {
            book.style.transform = `translateY(${progress * 100}px)`;
          }
        },
      },
    });

    return () => {
      tl.kill();
      scrollTl.kill();
      if (indicator) gsap.killTweensOf(indicator);
    };
  }, [reducedMotion]);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <ParticleBackground />
      <FloatingLetters count={20} />

      <div className="hero-content" ref={contentRef}>
        <div className="hero-tag">
          <span className="hero-tag-dot" aria-hidden="true"></span>
          Learn English with confidence
        </div>
        <h1 id="hero-title">
          Master <em>English,</em>
          <br />open every
          <br />door
        </h1>
        <p className="hero-sub">
          English Guru is a tutoring institution dedicated to helping learners
          of all backgrounds speak, write, and think in English — naturally and
          confidently.
        </p>
        <div className="cta-row">
          <button className="btn btn-primary" onClick={handleStart}>Start Learning Today</button>
          <button className="btn btn-secondary" onClick={handleExplore}>Explore Courses</button>
        </div>
      </div>

      <div className="hero-visual">
        <AnimatedBook />
      </div>

      <div className="scroll-indicator" ref={scrollIndicatorRef} aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
        <span>Scroll</span>
      </div>
    </section>
  );
}