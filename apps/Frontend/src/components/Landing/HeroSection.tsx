import { SignupButton } from "./SignupButton";
import { SigninButton } from "./SigninButton";
import { VideoCard } from "./VideoCard";
import { cn } from "cn";
import Logo from "./Logo";

interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section className={cn("relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Brand Logo */}
                  <div>
                    <Logo size="lg" />
                  </div>

          {/* Main Headline from Docs/BlockBoard.md */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.15]">
            <span className="bg-blue-400 rounded-2xl">Real-<span className="text-gray-700">Time </span></span> Kanban and Project Management <span className="bg-blue-400 rounded p-0.5 text-amber-50"> <span className="text-white">Plat</span><span className="text-yellow-300">form</span></span>
          </h1>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <SignupButton
              size="lg"
              showIcon={true}
              className="h-11 px-6 rounded-xl font-semibold text-base"
            >
              Get Started
            </SignupButton>
            <SigninButton
              size="lg"
              variant="outline"
              className="h-11 px-6 rounded-xl font-medium text-base border-border/80"
            >
              Sign In
            </SigninButton>
          </div>
        </div>

        {/* Video Card Demo from Docs/BlockBoard.md */}
        <div className="mt-12 sm:mt-16">
          <VideoCard />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
