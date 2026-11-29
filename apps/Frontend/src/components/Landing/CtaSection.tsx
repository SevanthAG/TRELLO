import { SignupButton } from "./SignupButton";
import { cn } from "cn";

interface CtaSectionProps {
  className?: string;
}

export function CtaSection({ className }: CtaSectionProps) {
  return (
    <section className={cn("py-16 sm:py-24", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-b from-card to-muted/40 p-8 sm:p-14 text-center shadow-xl">
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
              Ready to bring <span className="bg-blue-300">clarity</span> to your team's workflow?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Start building, tracking, and shipping projects together seamlessly with BlockBoard.
            </p>
            <div className="pt-2">
              <SignupButton
                size="lg"
                showIcon={true}
                className="h-12 px-8 text-base rounded-xl font-semibold"
              >
                Get Started for Free
              </SignupButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
