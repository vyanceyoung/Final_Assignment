import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="home">
      <div className="content">
        <HeroSection />
        <Footer />
      </div>
    </main>
  );
}