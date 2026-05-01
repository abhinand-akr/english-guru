import "./Styles/global.css";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import StatsBar from "./Components/StatsBar";
import Services from "./Components/Services";
import Levels from "./Components/Levels";
import Testimonials from "./Components/Testimonials";
import CTASection from "./Components/CTASection";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <Levels />
      <Testimonials />
      <CTASection />
      <Contact />
      <Footer />
    </>
  );
}
