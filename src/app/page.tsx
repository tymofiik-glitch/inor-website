import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import FinishedFacilities from "@/components/FinishedFacilities";
import AboutUs from "@/components/AboutUs";
import Reputation from "@/components/Reputation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian">
      <Header />
      <HeroSlider />
      <FinishedFacilities />
      <AboutUs />
      <Reputation />
      <Footer />
    </main>
  );
}
