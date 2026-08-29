import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { openWhatsApp } from "../utils/whatsapp";
import "./Courses.css";

const levels = [
  {
    id: "starter",
    tag: "Beginner",
    name: "Foundation",
    fee: "₹3,000",
    desc: "Alphabets, basic phrases, simple conversations — start your journey here.",
    hot: false,
    back: {
      title: "What you'll learn",
      items: ["Alphabets & basic sounds", "Daily-use vocabulary", "Simple phrases & greetings", "Listening practice"],
    },
  },
  {
    id: "basic",
    tag: "Elementary",
    name: "Starter",
    fee: "₹4,500",
    desc: "Everyday vocabulary, present & past tense, simple reading skills.",
    hot: false,
    back: {
      title: "What you'll learn",
      items: ["Tenses made simple", "Question formation", "Conversation practice", "Pronunciation tips"],
    },
  },
  {
    id: "intermediate",
    tag: "Intermediate",
    name: "Communicator",
    fee: "₹5,500",
    desc: "Fluent conversations, professional writing, and strong grammar skills.",
    hot: true,
    back: {
      title: "What you'll learn",
      items: ["Advanced structures", "Phrasal verbs & idioms", "Group discussions", "Storytelling & opinions"],
    },
  },
  {
    id: "expert",
    tag: "Advanced",
    name: "Expert",
    fee: "₹7,000",
    desc: "Nuanced expression, idioms, debate, and exam-ready proficiency.",
    hot: false,
    back: {
      title: "What you'll learn",
      items: ["Advanced vocabulary", "Public speaking", "Interview training", "Personality development"],
    },
  },
];

export default function Courses({ setPage }) {
  const reducedMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(hover: none), (pointer: coarse)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, rotationY: -15 },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCardClick = (id) => {
    if (!reducedMotion) {
      setFlipped(flipped === id ? null : id);
    }
  };

  const handleLevelView = (id) => {
    setFlipped(null);
    setPage("levels", id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="courses" id="courses" ref={sectionRef} aria-labelledby="courses-title">
      <div className="container">
        <div className="section-header">
          <span className="sec-eyebrow">Learning paths</span>
          <h2 id="courses-title">A level for <em>everyone</em></h2>
          <p className="sec-sub">
            Whether you're starting from zero or polishing your fluency, we have
            the right program for you. Click any level to explore the full course.
          </p>
        </div>

        <div className="courses-grid" role="list">
          {levels.map((lv, index) => (
            <article
              key={lv.id}
              className={`home-course-card ${lv.hot ? "hot" : ""} ${isMobile ? "mobile" : ""}`}
              role="listitem"
              tabIndex={0}
              ref={(el) => { cardsRef.current[index] = el; }}
              onClick={() => handleCardClick(lv.id)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleCardClick(lv.id); } }}
              aria-pressed={flipped === lv.id}
              aria-label={`${lv.name} course - ${lv.tag} level`}
            >
              <div className={`card-inner ${flipped === lv.id ? "flipped" : ""}`}>
                {/* Front */}
                <div className="card-front">
                  {lv.hot && <div className="lv-badge" aria-label="Most popular">Most Popular</div>}
                  <div className="lv-tag">{lv.tag}</div>
                  <div className="lv-name">{lv.name}</div>
                  <div className="lv-fee">{lv.fee}</div>
                  <div className="lv-desc">{lv.desc}</div>
                  <div className="lv-cta">
                    <span className="view-course" onClick={(e) => { e.stopPropagation(); handleLevelView(lv.id); }}>
                      View Course →
                    </span>
                    {isMobile && <span className="flip-hint" aria-hidden="true">Tap to flip ↻</span>}
                  </div>
                </div>

                {/* Back */}
                <div className="card-back">
                  <div className="back-title">{lv.back.title}</div>
                  <ul className="back-list">
                    {lv.back.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <button
                    className="btn btn-primary back-btn"
                    onClick={(e) => { e.stopPropagation(); handleLevelView(lv.id); }}
                  >
                    Enroll Now →
                  </button>
                  {isMobile && <span className="flip-hint" aria-hidden="true">Tap to flip back ↺</span>}
                </div>
              </div>
            </article>
          ))}
        </div>

        {isMobile && (
          <p className="mobile-hint" aria-hidden="true">
            💡 Tip: Tap a card to see course details
          </p>
        )}
      </div>
    </section>
  );
}