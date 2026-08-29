import { useState } from "react";
import "../Styles/Faq.css";

const faqs = [
  { q: "How do I know which level suits me?", a: "Don't worry — we'll assess your current English level in a free demo class and recommend the perfect course for you. No guessing needed!" },
  { q: "Are classes online or offline?", a: "We offer both online and offline classes. You can choose what works best for you — attend from home or visit our center." },
  { q: "What is the batch size?", a: "We keep group batches small (5–10 students) to ensure personal attention. One-on-one sessions are also available." },
  { q: "What happens if I miss a class?", a: "No problem — we provide makeup sessions for missed classes. Your learning progress won't be interrupted." },
  { q: "Is the first class really free?", a: "Yes! Your first demo class is completely free with no obligation. Come experience our teaching style and see if it's the right fit for you." },
  { q: "Do you provide a certificate?", a: "Yes, upon successful completion of any course, you will receive an English Guru completion certificate." },
  { q: "How long is each session?", a: "Each session is 45 minutes, designed to be focused and effective without taking too much of your day." },
  { q: "What is the medium of instruction?", a: "Our trainers use a mix of Malayalam and English to explain concepts clearly, gradually shifting to full English as you progress." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <section className="faq-section">
      <div className="faq-inner">
        <div className="faq-left">
          <div className="sec-eyebrow">Got questions?</div>
          <h2>Frequently Asked <em>Questions</em></h2>
          <p className="sec-sub">Can't find your answer? Chat with us on WhatsApp — we reply within minutes.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className={`faq-item ${open === i ? "open" : ""}`} key={i}>
              <button className="faq-q" onClick={() => toggle(i)}>
                <span>{faq.q}</span>
                <span className="faq-icon">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <div className="faq-a">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}