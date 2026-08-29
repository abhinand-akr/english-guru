import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lottie } from "lottie-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    initials: "AR",
    name: "Asha Ravi",
    role: "IT Professional, Bangalore",
    quote: "English Guru completely changed how I speak at work. Within 3 months I went from hesitating every sentence to leading team meetings in English.",
    avatarColor: "teal",
    lottieUrl: "https://assets10.lottiefiles.com/packages/lf20_jcikwtux.json",
  },
  {
    id: 2,
    initials: "KM",
    name: "Kevin Mathew",
    role: "Student, Kerala",
    quote: "I passed my IELTS with a 7.5 band after joining their exam prep course. The teachers are patient, thorough, and genuinely caring.",
    avatarColor: "gold",
    lottieUrl: "https://assets10.lottiefiles.com/packages/lf20_vnikrcia.json",
  },
  {
    id: 3,
    initials: "SN",
    name: "Sunita Nair",
    role: "Parent, Thrissur",
    quote: "As a homemaker, I always felt embarrassed speaking English. Now I help my children with homework and speak at parent-teacher meetings!",
    avatarColor: "teal",
    lottieUrl: "https://assets10.lottiefiles.com/packages/lf20_yjsgqbpb.json",
  },
  {
    id: 4,
    initials: "RP",
    name: "Rajesh Pillai",
    role: "Business Owner, Kochi",
    quote: "The one-on-one coaching helped me prepare for international client meetings. My communication is now clear, confident, and professional.",
    avatarColor: "gold",
    lottieUrl: "https://assets10.lottiefiles.com/packages/lf20_jtbfg2nb.json",
  },
  {
    id: 5,
    initials: "DK",
    name: "Divya Krishnan",
    role: "Nurse, UAE",
    quote: "I needed OET preparation for my nursing license. English Guru's structured approach got me the score I needed in just 8 weeks.",
    avatarColor: "teal",
    lottieUrl: "https://assets10.lottiefiles.com/packages/lf20_kkflmtur.json",
  },
];

export default function Testimonials() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const cardsRef = useRef([]);
  const animationRef = useRef(null);

  // Calculate visible count based on screen width
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) setVisibleCount(1);
      else if (window.innerWidth <= 900) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  // Auto-slide animation
  useEffect(() => {
    if (reducedMotion) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  // GSAP entrance animation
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

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Create infinite loop by duplicating items
  const displayItems = [...testimonials, ...testimonials, ...testimonials];
  const startIndex = testimonials.length + currentIndex;

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef} aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-header">
          <span className="sec-eyebrow">Student stories</span>
          <h2 id="testimonials-title">What our students <em>say</em></h2>
          <p className="sec-sub">
            Real experiences from learners who found their voice in English.
          </p>
        </div>

        <div className="testimonials-wrapper">
          <button
            className="testi-nav prev"
            onClick={prevSlide}
            aria-label="Previous testimonial"
            disabled={reducedMotion}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="testimonials-track" ref={trackRef} role="list" aria-live="polite">
            {displayItems.slice(startIndex, startIndex + visibleCount).map((testimonial, index) => (
              <article
                key={`${testimonial.id}-${startIndex + index}`}
                className="testi-card"
                role="listitem"
                ref={(el) => { cardsRef.current[index] = el; }}
              >
                <div className="testi-header">
                  <div className={`testi-avatar ${testimonial.avatarColor}`}>
                    <Lottie
                      path={testimonial.lottieUrl}
                      style={{ width: "100%", height: "100%" }}
                      loop
                      autoplay={!reducedMotion}
                      renderer="svg"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="testi-stars" aria-label="5 star rating">★★★★★</div>
                </div>
                <div className="testi-quote">"{testimonial.quote}"</div>
                <div className="testi-author">
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="testi-nav next"
            onClick={nextSlide}
            aria-label="Next testimonial"
            disabled={reducedMotion}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="testi-dots" aria-label="Testimonial navigation">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`testi-dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={index === currentIndex ? "true" : "false"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}