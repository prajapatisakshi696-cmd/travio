import HeroSection from "../components/LandingPage/HeroSection";
import Features from "../components/LandingPage/Features";
import KeyFeatures from "../components/LandingPage/KeyFeatures";
import HowItWorks from "../components/LandingPage/HowItWorks";
import SafetyTrust from "../components/LandingPage/SafetyTrust";
import Testimonials from "../components/LandingPage/Testimonials";
import JoinCommunity from "../components/LandingPage/JoinCommunity";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <Features />
      <KeyFeatures />
      <HowItWorks />
      <SafetyTrust />
      <Testimonials />
      <JoinCommunity />
    </>
  );
}
