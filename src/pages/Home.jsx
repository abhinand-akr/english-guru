import Hero from "../Components/Hero";
import Features from "../Components/Features";
import Courses from "../Components/Courses";
import Testimonials from "../Components/Testimonials";
import CTA from "../Components/CTA";
import Contact from "../Components/Contact";

export default function Home({ setPage, currentPage }) {
  return (
    <>
      <Hero setPage={setPage} />
      <Features />
      <Courses setPage={setPage} />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}