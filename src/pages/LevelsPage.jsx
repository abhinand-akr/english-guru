import { useEffect, useState } from "react";
import { openWhatsApp } from "../utils/whatsapp";
import "../Styles/Levelspage.css";

const courses = [
  {
    id: "starter",
    num: "01",
    badge: "Starters Course",
    title: "Foundation Builder",
    ideal: "Absolute beginners or those who struggle to form basic sentences",
    duration: "45 minutes per session",
    fee: "₹3,000",
    sessions: "26 sessions",
    color: "green",
    description:
      "The Starters Course is designed for learners who are completely new to English or lack confidence in speaking even simple sentences. This course builds the strongest possible foundation by focusing on understanding and speaking basic English naturally. We don't just teach grammar — we train your brain to think in English.",
    learn: [
      "Basic sentence formation (Subject + Verb + Object)",
      "Daily-use vocabulary (real-life words)",
      "Introduction to tenses (present, past, future – simplified)",
      "Common expressions used in daily conversations",
      "Listening and repeating techniques for fluency",
      "Confidence-building speaking drills",
    ],
    outcomes: [
      "Introduce themselves confidently",
      "Speak simple sentences without hesitation",
      "Understand basic conversations",
    ],
    whatsapp: "Hi! I'm interested in the Starters Course (Foundation Builder) at English Guru. Can you share enrollment details?",
  },
  {
    id: "basic",
    num: "02",
    badge: "Basic Course",
    title: "Confidence Booster",
    ideal: "Learners who know basic English but cannot speak fluently",
    duration: "45 minutes per session",
    fee: "₹4,500",
    sessions: "26 sessions",
    color: "teal",
    description:
      "The Basic Course takes learners from knowing English to actually using it. This stage focuses on improving speaking ability, reducing hesitation, and forming structured sentences in real-time conversations. We introduce practical grammar and everyday communication patterns.",
    learn: [
      "All essential tenses in a practical way",
      "Question formation techniques",
      "Daily conversation practice (real-life scenarios)",
      "Use of connectors (and, but, because, so, etc.)",
      "Error correction during live conversations",
      "Pronunciation improvement",
    ],
    outcomes: [
      "Speak in complete sentences confidently",
      "Participate in basic conversations",
      "Reduce fear and hesitation while speaking",
    ],
    whatsapp: "Hi! I'm interested in the Basic Course (Confidence Booster) at English Guru. Can you share enrollment details?",
  },
  {
    id: "intermediate",
    num: "03",
    badge: "Intermediate Course",
    title: "Communicator Course",
    ideal: "Learners who can speak but want fluency, clarity, and natural communication",
    duration: "45 minutes per session",
    fee: "₹5,500",
    sessions: "26 sessions",
    color: "gold",
    popular: true,
    description:
      "The Communicator Course is where transformation happens. This course is focused on making your English sound natural, fluent, and impactful. You will learn how to express thoughts clearly and confidently in any situation. This stage focuses heavily on real communication skills rather than textbook English.",
    learn: [
      "Advanced sentence structures",
      "Phrasal verbs and idioms (daily usage)",
      "Fluent speaking techniques (thinking in English)",
      "Group discussions and role plays",
      "Storytelling and opinion sharing",
      "Real-time error correction and refinement",
    ],
    outcomes: [
      "Speak fluently without long pauses",
      "Express opinions clearly",
      "Handle real-life conversations with ease",
    ],
    whatsapp: "Hi! I'm interested in the Intermediate Communicator Course at English Guru. Can you share enrollment details?",
  },
  {
    id: "expert",
    num: "04",
    badge: "Expert Course",
    title: "Fluency & Personality Mastery",
    ideal: "Advanced learners aiming for professional-level communication",
    duration: "45 minutes per session",
    fee: "₹7,000",
    sessions: "26 sessions",
    color: "dark",
    description:
      "The Expert Course is designed to polish your English to a professional and impressive level. This course goes beyond language — it builds your personality, communication style, and presence. Perfect for interviews, presentations, leadership roles, and public speaking.",
    learn: [
      "Advanced vocabulary and expression techniques",
      "Accent neutralization and clarity",
      "Public speaking and presentation skills",
      "Interview training (HR + real scenarios)",
      "Debate and discussion mastery",
      "Personality development through communication",
    ],
    outcomes: [
      "Speak confidently in professional environments",
      "Perform well in interviews",
      "Communicate with impact and clarity",
    ],
    whatsapp: "Hi! I'm interested in the Expert Course (Fluency & Personality Mastery) at English Guru. Can you share enrollment details?",
  },
];

export default function LevelsPage({ selectedLevel }) {
  useEffect(() => {
    if (selectedLevel) {
      setTimeout(() => {
        const el = document.getElementById(`course-${selectedLevel}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [selectedLevel]);

  return (
    <div className="levels-page">

      {/* Hero */}
      <div className="lp-hero">
        <div className="lp-hero-inner">
          <div className="lp-eyebrow">Our Programs</div>
          <h1 className="lp-title">Choose Your <em>Level</em></h1>
          <p className="lp-sub">
            4 structured courses designed to take you from zero to professional English.
            Every level builds on the last — find yours and start today.
          </p>
          <div className="lp-progress">
            {["Starter", "Basic", "Intermediate", "Expert"].map((l, i) => (
              <div className="lp-step" key={l}>
                <div className="lp-step-dot">{i + 1}</div>
                <div className="lp-step-label">{l}</div>
                {i < 3 && <div className="lp-step-line"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Courses */}
      <div className="lp-body">
        <div className="lp-inner">
          {courses.map((course) => (
            <div
              id={`course-${course.id}`}
              className={`course-card cc-${course.color} ${course.popular ? "popular" : ""} ${selectedLevel === course.id ? "highlighted" : ""}`}
              key={course.num}
            >
              {course.popular && <div className="popular-badge">⭐ Most Popular</div>}

              <div className="cc-top">
                <div className="cc-left">
                  <div className="cc-num">{course.num}</div>
                  <div>
                    <div className="cc-badge">{course.badge}</div>
                    <h2 className="cc-title">{course.title}</h2>
                    <div className="cc-ideal">
                      <span className="ideal-label">Ideal for: </span>{course.ideal}
                    </div>
                  </div>
                </div>
                <div className="cc-price-box">
                  <div className="cc-fee">{course.fee}</div>
                  <div className="cc-sessions">{course.sessions}</div>
                  <div className="cc-duration">⏱ {course.duration}</div>
                </div>
              </div>

              <div className="cc-divider"></div>
              <p className="cc-desc">{course.description}</p>

              <div className="cc-grid">
                <div className="cc-section">
                  <div className="cc-section-title">🔑 What You Will Learn</div>
                  <ul className="cc-list">
                    {course.learn.map((item, i) => (
                      <li key={i}><span className="cc-tick">✓</span>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="cc-section">
                  <div className="cc-section-title">🎯 Outcomes</div>
                  <ul className="cc-list">
                    {course.outcomes.map((item, i) => (
                      <li key={i}><span className="cc-tick">✓</span>{item}</li>
                    ))}
                  </ul>
                  <button
                    className="cc-enroll-btn"
                    onClick={() => openWhatsApp(course.whatsapp)}
                  >
                    Enroll in This Course →
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="lp-cta">
            <div className="lp-cta-text">
              <h2>Not sure which level <em>suits you?</em></h2>
              <p>Chat with us on WhatsApp and our trainers will help you pick the right course based on your current level.</p>
            </div>
            <button
              className="lp-cta-btn"
              onClick={() => openWhatsApp("Hi! I'm not sure which English Guru course is right for me. Can you help me choose?")}
            >
              Get Free Guidance →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}