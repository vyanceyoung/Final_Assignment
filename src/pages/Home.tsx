import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";
import Particles from "../components/Particles";

export default function Home() {
  return (
    <main className="home">
      <Particles />
      <HeroSection />
      <Footer />
    </main>
  );
}