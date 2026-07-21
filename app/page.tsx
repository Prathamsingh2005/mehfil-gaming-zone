import AnimatedBackground from "@/components/AnimatedBackground";
import Contact from "@/components/Contact";
import FloatingActions from "@/components/FloatingActions";
import FoodMenu from "@/components/FoodMenu";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import GamingCards from "@/components/GamingCards";
import GtaSection from "@/components/GtaSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PageLoader from "@/components/PageLoader";
import Pricing from "@/components/Pricing";
import Rooftop from "@/components/Rooftop";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <PageLoader />
      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <GamingCards />
        <Stats />
        <Pricing />
        <GtaSection />
        <Rooftop />
        <FoodMenu />
        <Gallery />
        <Testimonials />
        <Contact />
        <Footer />
      </div>

      <FloatingActions />
    </main>
  );
}