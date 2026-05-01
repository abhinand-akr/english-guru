import { openWhatsApp } from "../utils/whatsapp";
import "../Styles/Hero.css";

export default function Hero() {
  const handleStart = () => {
    openWhatsApp("Hi! I want to start learning English at English Guru. Can you help me get started?");
  };

  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-deco"></div>
        <div className="hero-deco2"></div>
        <div className="hero-deco3"></div>
        <div className="hero-tag">
          <span className="hero-tag-dot"></span>
          Learn English with confidence
        </div>
        <h1>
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
          <button className="btn-primary" onClick={handleStart}>Start Learning Today</button>
          <a href="#courses" className="btn-ghost">Explore Courses</a>
        </div>
      </div>

      <div className="hero-right">
        <div className="chat-wrap">
          <div className="cb cb-left">What does "perseverance" mean? 🤔</div>
          <div className="cb cb-right">
            It means <strong>never giving up</strong> — even when things are hard. You're doing great! 🎯
          </div>
          <div className="cb cb-left">Can we practice a conversation now?</div>
          <div className="cb cb-right">
            Absolutely! Let's talk about your <strong>daily routine</strong> in English.
          </div>
        </div>

        <div className="progress-card">
          <div className="prog-head">
            <span className="prog-label">Student Progress</span>
            <span className="prog-badge">A2 → B2</span>
          </div>
          <div className="prog-bars">
            {[
              { name: "Speaking", pct: 88 },
              { name: "Grammar", pct: 74 },
              { name: "Listening", pct: 92 },
              { name: "Writing", pct: 65 },
            ].map((item) => (
              <div className="pb-row" key={item.name}>
                <span className="pb-name">{item.name}</span>
                <div className="pb-track">
                  <div className="pb-fill" style={{ width: `${item.pct}%` }}></div>
                </div>
                <span className="pb-pct">{item.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
