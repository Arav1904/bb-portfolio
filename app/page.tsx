import Navbar from "@/components/nav/Navbar";
import ScrollProgress from "@/components/nav/ScrollProgress";
import VideoHero from "@/components/sections/VideoHero";
import Hero from "@/components/sections/Hero";
import CredentialsBelt from "@/components/sections/CredentialsBelt";
import PhilosophyQuoteSection from "@/components/sections/PhilosophyQuoteSection";
import Philosophy from "@/components/sections/Philosophy";
import { HealthcareGap } from "@/components/sections/HealthcareGap";
import InstagramVideoSection from "@/components/sections/InstagramVideoSection";
import EnhancedJourneySection from "@/components/sections/EnhancedJourneySection";
import { CGMSection } from "@/components/sections/CGMSection";
import Focus from "@/components/sections/Focus";
import BeyondBound from "@/components/sections/BeyondBound";
import Impact from "@/components/sections/Impact";
import Insights from "@/components/sections/Insights";
import ValuesMedia from "@/components/sections/ValuesMedia";
import PersonalVision from "@/components/sections/PersonalVision";
import FutureVisionSection from "@/components/sections/FutureVisionSection";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <VideoHero />
        <Hero />
        <CredentialsBelt />
        <PhilosophyQuoteSection />
        <Philosophy />
        <HealthcareGap />
        <InstagramVideoSection />
        <EnhancedJourneySection />
        <CGMSection />
        <Focus />
        <BeyondBound />
        <Impact />
        <Insights />
        <ValuesMedia />
        <PersonalVision />
        <FutureVisionSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}