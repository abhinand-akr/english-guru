import "../Styles/Levels.css";

const levels = [
  {
    tag: "Beginner",
    name: "Foundation",
    desc: "Alphabets, basic phrases, simple conversations — start your journey here.",
    hot: false,
  },
  {
    tag: "Elementary",
    name: "Starter",
    desc: "Everyday vocabulary, present & past tense, simple reading skills.",
    hot: false,
  },
  {
    tag: "Intermediate",
    name: "Communicator",
    desc: "Fluent conversations, professional writing, and strong grammar skills.",
    hot: true,
  },
  {
    tag: "Advanced",
    name: "Expert",
    desc: "Nuanced expression, idioms, debate, and exam-ready proficiency.",
    hot: false,
  },
];

export default function Levels() {
  return (
    <section className="levels-section" id="levels">
      <div className="levels-inner">
        <div className="sec-eyebrow">Learning paths</div>
        <h2>A level for <em>everyone</em></h2>
        <p className="sec-sub">
          Whether you're starting from zero or polishing your fluency, we have
          the right program for you.
        </p>
        <div className="levels-grid">
          {levels.map((lv) => (
            <div className={`lv ${lv.hot ? "hot" : ""}`} key={lv.name}>
              {lv.hot && <div className="lv-badge">Most Popular</div>}
              <div className="lv-tag">{lv.tag}</div>
              <div className="lv-name">{lv.name}</div>
              <div className="lv-desc">{lv.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
