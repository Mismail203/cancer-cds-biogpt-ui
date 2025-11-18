import Hero from "../components/Home/Hero";
import HowItWorks from "../components/Home/HowItWorks";
import KeyFeatures from "../components/Home/KeyFeatures";
import PlatformPreview from "../components/Home/PlatformPreview";
import SystemDiagram from "../components/Home/SystemDiagram";
import TeamSection from "../components/Home/TeamSection";
import Footer from "../components/Footer";
export default function Home(){
  return (
    <>
      <Hero />
      <HowItWorks />
      <KeyFeatures />
      <PlatformPreview />
      <SystemDiagram />
      <TeamSection />
      <Footer />
    </>
  );
}