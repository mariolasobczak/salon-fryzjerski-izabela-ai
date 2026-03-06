import Image from "next/image";
import HeroSection from '@/components/HeroSection';
import SocialProof from '@/components/SocialProof';
import BentoGrid from '@/components/BentoGrid';
import AboutSection from '@/components/AboutSection';
import PricingSection from '@/components/PricingSection';
import FooterContact from '@/components/FooterContact';

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary-500/30 selection:text-primary-500">
      <HeroSection />
      <SocialProof />

      {/* Visual Break with gradient mask */}
      <div className="h-48 w-full bg-gradient-to-b from-surface to-background mb-10 border-b border-border/20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/5 via-background to-background"></div>
      </div>

      <BentoGrid />
      <AboutSection />
      <PricingSection />
      <FooterContact />
    </main>
  );
}
