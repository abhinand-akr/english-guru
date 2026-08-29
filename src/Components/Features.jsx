import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, GraduationCap, Headphones, Mic2, Type, Users } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./Features.css";

const FEATURE_ICONS = {
  speaking: Mic2,
  grammar: BookOpen,
  listening: Headphones,
  vocabulary: Type,
  exam: GraduationCap,
  personal: Users,
};

const features = [
  {
    id: "speaking",
    icon: "speaking",
    title: "Spoken English",
    desc: "Build real confidence speaking English in everyday situations, interviews, and professional settings.",
  },
  {
    id: "grammar",
    icon: "grammar",
    title: "Grammar & Writing",
    desc: "Master English grammar, sentence structure, and writing skills for exams and real-world communication.",
  },
  {
    id: "listening",
    icon: "listening",
    title: "Listening & Comprehension",
    desc: "Train your ear to understand native speakers, accents, and fast-paced conversations with ease.",
  },
  {
    id: "vocabulary",
    icon: "vocabulary",
    title: "Vocabulary Building",
    desc: "Expand your English vocabulary with contextual learning methods that actually stick long-term.",
  },
  {
    id: "exam",
    icon: "exam",
    title: "Exam Preparation",
    desc: "Targeted preparation for IELTS, TOEFL, and other English proficiency exams with proven strategies.",
  },
  {
    id: "personal",
    icon: "personal",
    title: "Group & One-on-One",
    desc: "Choose flexible class formats — interactive group sessions or personalized one-on-one coaching.",
  },
];

export default function Features() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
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

  return (
    <section className="features" id="features" ref={sectionRef} aria-labelledby="features-title">
      <div className="container">
        <div className="section-header">
          <span className="sec-eyebrow">What we offer</span>
          <h2 id="features-title">Everything you need to <em>speak English</em></h2>
          <p className="sec-sub">
            From basic foundations to advanced fluency — our programs are tailored
            to your pace and goals.
          </p>
        </div>

        <div className="features-grid" role="list">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              className="feature-card"
              role="listitem"
              ref={(el) => { cardsRef.current[index] = el; }}
            >
              <div className="feature-icon">
                {(() => {
                  const Icon = FEATURE_ICONS[feature.icon];
                  return <Icon size={34} strokeWidth={1.8} aria-hidden="true" />;
                })()}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}