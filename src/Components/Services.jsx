import "../Styles/Services.css";

const services = [
  {
    num: "01",
    title: "Spoken English",
    desc: "Build real confidence speaking English in everyday situations, interviews, and professional settings.",
  },
  {
    num: "02",
    title: "Grammar & Writing",
    desc: "Master English grammar, sentence structure, and writing skills for exams and real-world communication.",
  },
  {
    num: "03",
    title: "Listening & Comprehension",
    desc: "Train your ear to understand native speakers, accents, and fast-paced conversations with ease.",
  },
  {
    num: "04",
    title: "Vocabulary Building",
    desc: "Expand your English vocabulary with contextual learning methods that actually stick long-term.",
  },
  {
    num: "05",
    title: "Exam Preparation",
    desc: "Targeted preparation for IELTS, TOEFL, and other English proficiency exams with proven strategies.",
  },
  {
    num: "06",
    title: "Group & One-on-One",
    desc: "Choose flexible class formats — interactive group sessions or personalized one-on-one coaching.",
  },
];

export default function Services() {
  return (
    <section className="services" id="courses">
      <div className="sec-eyebrow">What we offer</div>
      <h2>Everything you need to <em>speak English</em></h2>
      <p className="sec-sub">
        From basic foundations to advanced fluency — our programs are tailored
        to your pace and goals.
      </p>
      <div className="svc-grid">
        {services.map((s) => (
          <div className="svc-card" key={s.num}>
            <div className="svc-num">{s.num}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
