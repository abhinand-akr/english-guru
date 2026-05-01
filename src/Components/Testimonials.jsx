import "../Styles/Testimonials.css";

const testimonials = [
  {
    initials: "AR",
    name: "Asha Ravi",
    role: "IT Professional, Bangalore",
    quote:
      "English Guru completely changed how I speak at work. Within 3 months I went from hesitating every sentence to leading team meetings in English.",
    featured: true,
    avClass: "av-white",
  },
  {
    initials: "KM",
    name: "Kevin Mathew",
    role: "Student, Kerala",
    quote:
      "I passed my IELTS with a 7.5 band after joining their exam prep course. The teachers are patient, thorough, and genuinely caring.",
    featured: false,
    avClass: "av-teal",
  },
  {
    initials: "SN",
    name: "Sunita Nair",
    role: "Parent, Thrissur",
    quote:
      "As a homemaker, I always felt embarrassed speaking English. Now I help my children with homework and speak at parent-teacher meetings!",
    featured: false,
    avClass: "av-gold",
  },
];

export default function Testimonials() {
  const featured = testimonials.find((t) => t.featured);
  const rest = testimonials.filter((t) => !t.featured);

  return (
    <section className="testimonials">
      <div className="sec-eyebrow">Student stories</div>
      <h2>What our students <em>say</em></h2>
      <p className="sec-sub">
        Real experiences from learners who found their voice in English.
      </p>
      <div className="testi-grid">
        <div className="testi-featured">
          <div className="stars">★★★★★</div>
          <div className="quote">"{featured.quote}"</div>
          <div className="author">
            <div className={`av ${featured.avClass}`}>{featured.initials}</div>
            <div>
              <div className="author-name">{featured.name}</div>
              <div className="author-sub">{featured.role}</div>
            </div>
          </div>
        </div>
        {rest.map((t) => (
          <div className="testi-card" key={t.name}>
            <div className="stars">★★★★★</div>
            <div className="quote">"{t.quote}"</div>
            <div className="author">
              <div className={`av ${t.avClass}`}>{t.initials}</div>
              <div>
                <div className="author-name">{t.name}</div>
                <div className="author-sub">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
