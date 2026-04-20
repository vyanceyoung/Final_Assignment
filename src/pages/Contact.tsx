import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Particles from "../components/Particles";

export default function Contact() {
  return (
    <main className="contact-page">
      <Particles />

      <section className="content">
        <h2>Let’s Create Something</h2>
        <p style={{ opacity: 0.7 }}>
          Share your ideas — creativity starts with a conversation.
        </p>

        <ContactForm />

        <Footer />
      </section>

    </main>
  );
}