import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/marketing/Hero";
import { TrustIndicators } from "../components/marketing/TrustIndicators";
import { HowItWorks } from "../components/marketing/HowItWorks";
import { AIAssistant } from "../components/marketing/AIAssistant";
import { PremiumFeatures } from "../components/marketing/PremiumFeatures";
import { SuccessStories } from "../components/marketing/SuccessStories";
import { Pricing } from "../components/marketing/Pricing";
import { JourneyTimeline } from "../components/marketing/JourneyTimeline";
import { FAQ } from "../components/marketing/FAQ";
import { Contact } from "../components/marketing/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <Hero />
      <TrustIndicators />
      <HowItWorks />
      <AIAssistant />
      <PremiumFeatures />
      <SuccessStories />
      <Pricing />
      <JourneyTimeline />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
