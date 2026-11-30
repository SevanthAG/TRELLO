import { Navbar } from "@/components/Landing/Navbar";
import { HeroSection } from "@/components/Landing/HeroSection";
import { HowItWorksSection } from "@/components/Landing/HowItWorksSection";
import { FeaturesSection } from "@/components/Landing/FeaturesSection";
import { CtaSection } from "@/components/Landing/CtaSection";
import { Footer } from "@/components/Landing/Footer";

export function Landing() {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-background via-muted/25 to-muted/60 text-foreground antialiased selection:bg-primary/20 selection:text-foreground overflow-x-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-primary/10 via-primary/4 to-transparent blur-3xl opacity-75" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(0,0,0,0.03),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,255,255,0.04),transparent_70%)] blur-3xl opacity-60" />

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-t from-primary/8 via-muted/30 to-transparent blur-3xl opacity-70" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_65%,transparent_100%)] opacity-20" />
      </div>

      <Navbar />

      <main className="flex-1">
        <HeroSection />

        <HowItWorksSection />

        <FeaturesSection />

        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}

export default Landing;