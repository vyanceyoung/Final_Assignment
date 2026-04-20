export default function ContactForm() {
  return (
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" rows={4} />
      <button type="submit">Send Message</button>
    </form>
  );
}