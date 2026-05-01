import { openWhatsApp } from "../utils/whatsapp";
import "../Styles/CTASection.css";

export default function CTASection() {
  const handleBook = () => {
    openWhatsApp("Hi! I'd like to book a free class at English Guru. Please let me know the available slots.");
  };

  const handleEnroll = () => {
    openWhatsApp("Hi! I'd like to enroll at English Guru. Can you share details about the courses and fees?");
  };

  return (
    <div className="cta-wrap" id="enroll">
      <div className="cta-strip">
        <div className="cta-text">
          <h2>
            Your English journey
            <br />starts <em>today</em>
          </h2>
          <p>
            Join thousands of learners who have transformed their lives with the
            confidence to speak English. Enroll now — first class is on us.
          </p>
        </div>
        <div className="cta-btns">
          <button className="btn-dark" onClick={handleBook}>Book a Free Class</button>
          <button className="btn-link" onClick={handleEnroll}>Enroll Now →</button>
        </div>
      </div>
    </div>
  );
}
