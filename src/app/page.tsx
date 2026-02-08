import HeroSection from "@/components/ui/HeroSection";
import ResearchSection from "@/components/ui/ResearchSection";
import IpNftSection from "@/components/ui/IpNftSection";
import PartnershipMarquee from "@/components/ui/PartnershipMarquee";
import AiNavigator from "@/components/layout/AiNavigator";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans pb-20">
      <HeroSection />
      <ResearchSection />
      <IpNftSection />
      <PartnershipMarquee />
      <AiNavigator />
    </main>
  );
}
