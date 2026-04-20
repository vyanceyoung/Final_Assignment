import { useEffect } from "react";
import Footer from "../components/Footer";

export default function About() {
  useEffect(() => {
    const cards = document.querySelectorAll(".about-section");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">

      <section className="about-container">

        {/* HERO */}
        <header className="about-hero">
          <h1>Creative Mindset</h1>
          <p>
            I express ideas through imagination, emotion, and visual thinking.
            Creativity is how I translate thoughts into something meaningful and alive.
          </p>
        </header>


        {/* CARDS */}
        <div className="about-section">
          <h2>Imagination</h2>
          <p>
            I see creativity as limitless exploration — turning abstract thoughts
            into expressive ideas and visuals without boundaries.
          </p>
        </div>

        <div className="about-section">
          <h2>Expression</h2>
          <p>
            Every idea deserves to be felt. I focus on expressing emotion through
            visuals, structure, and meaningful presentation.
          </p>
        </div>

        <div className="about-section">
          <h2>Vision</h2>
          <p>
            Creativity is direction, not randomness. I build ideas with clarity,
            intention, and strong identity.
          </p>
        </div>

        <div className="about-section">
          <h2>Inspiration</h2>
          <p>
            Inspiration comes from everything — silence, motion, emotion, and
            everyday experiences transformed into creative output.
          </p>
        </div>

        <div className="about-section">
          <h2>Identity</h2>
          <p>
            My creative identity is built on originality, curiosity, and the
            constant desire to explore new ideas.
          </p>
        </div>

        <Footer />

      </section>
    </main>
  );
}