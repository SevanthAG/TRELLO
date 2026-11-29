import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { cn } from "cn";

interface StepItem {
  number: string;
  title: string;
  description: string;
}

const steps: StepItem[] = [
  {
    number: "01",
    title: "Create ur Organization/ Team",
    description: "Set up your team's central hub in seconds.",
  },
  {
    number: "02",
    title: "Launch Custom Boards",
    description: "Structure your pipeline with custom sections and lists.",
  },
  {
    number: "03",
    title: "Collaborate in Real-Time",
    description: "Share board invites and manage issues together live.",
  },
];

interface HowItWorksProps {
  className?: string;
}

export function HowItWorksSection({ className }: HowItWorksProps) {
  return (
    <section id="how-it-works" className={cn("py-16 sm:py-24 relative", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            How It <span className="bg-yellow-300">Works</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Get your team up and running in 3 simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
          {steps.map((step) => {
            return (
              <Card
                key={step.number}
                className="relative flex flex-col justify-between border-border/70 bg-card/80 hover:bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  <CardHeader className="flex flex-row items-center justify-between pb-3">
                    <span className="font-mono text-2xl font-black text-muted-foreground/40">
                      {step.number}
                    </span>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <CardTitle className="text-lg font-bold tracking-tight text-foreground mb-2">
                      {step.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
