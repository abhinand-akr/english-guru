import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { openWhatsApp } from "../utils/whatsapp";
import "./CTA.css";

const stats = [
  { target: 250, suffix: "+", label: "Students taught" },
  { target: 6, suffix: "", label: "Courses offered" },
  { target: 95, suffix: "%", label: "Satisfaction rate" },
  { target: 4, suffix: " yrs", label: "Teaching experience" },
];

export default function CTA() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const countersRef = useRef([]);
  const [animated, setAnimated] = useState(false);

  const handleBook = () => {
    openWhatsApp("Hi! I'd like to book a free class at English Guru. Please let me know the available slots.");
  };

  const handleEnroll = () => {
    openWhatsApp("Hi! I'd like to enroll at English Guru. Can you share details about the courses and fees?");
  };

  // Animate counters when section enters viewport
  useEffect(() => {
    if (reducedMotion) {
      setAnimated(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        onEnter: () => {
          if (animated) return;
          setAnimated(true);

          countersRef.current.forEach((counter, index) => {
            if (!counter) return;
            const stat = stats[index];
            const target = stat.target;

            gsap.fromTo(
              counter,
              { innerHTML: 0 },
              {
                innerHTML: target,
                duration: 1.5,
                ease: "power2.out",
                delay: index * 0.15,
                snap: { innerHTML: 1 },
                onUpdate: function() {
                  counter.innerHTML = Math.ceil(counter.innerHTML);
                },
                onComplete: () => {
                  counter.innerHTML = target + stat.suffix;
                },
              }
            );
          });
        },
        onEnterBack: () => {},
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, animated]);

  return (
    <section className="cta-section" id="enroll" ref={sectionRef} aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-strip" role="region" aria-label="Call to action">
          <div className="cta-left">
            <h2 id="cta-title">
              Your English journey
              <br />starts <em>today</em>
            </h2>
            <p>
              Join thousands of learners who have transformed their lives with the
              confidence to speak English. Enroll now — first class is on us.
            </p>
          </div>

          <div className="cta-stats" aria-live="polite">
            {stats.map((stat, index) => (
              <div key={stat.label} className="stat-item">
                <div
                  className="stat-number"
                  ref={(el) => { countersRef.current[index] = el; }}
                  aria-label={`${stat.target}${stat.suffix} ${stat.label}`}
                >
                  {animated ? stat.target + stat.suffix : "0"}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="cta-btns">
            <button className="btn btn-primary" onClick={handleBook}>Book a Free Class</button>
            <button className="btn btn-secondary" onClick={handleEnroll}>Enroll Now →</button>
          </div>
        </div>
      </div>
    </section>
  );
}