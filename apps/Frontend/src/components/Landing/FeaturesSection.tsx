import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Zap, Layers, CheckSquare, ShieldCheck } from "lucide-react";
import { cn } from "cn";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: "Real-Time Collaboration",
    description:
      "Instant synchronization across every teammate's screen without refreshing.",
    badge: "Instant Sync",
    icon: Zap,
  },
  {
    id: 2,
    title: "Organization & Workspace Hierarchy",
    description:
      "Isolate client work, company sprints, and personal projects under separate organizations.",
    badge: "Workspace",
    icon: Layers,
  },
  {
    id: 3,
    title: "Structured Issue Details",
    description:
      "Everything your team needs to know, neatly organized inside each card.",
    badge: "Rich Metadata",
    icon: CheckSquare,
  },
  {
    id: 4,
    title: "Security & Permission Control",
    description:
      "Enterprise-grade authentication with private board protection.",
    badge: "Enterprise",
    icon: ShieldCheck,
  },
];

interface FeaturesSectionProps {
  className?: string;
}

export function FeaturesSection({ className }: FeaturesSectionProps) {
  return (
    <section id="features" className={cn("py-16 sm:py-24", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Built for High-Velocity Teams
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Everything you need to orchestrate complex projects, sync updates live, and deliver without friction.
          </p>
        </div>

        {/* Features in Shadcn Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.id}
                className="group relative overflow-hidden border-border/70 bg-card/90 hover:bg-card hover:border-primary/40 hover:shadow-xl transition-all duration-300"
              >
                {/* Accent line on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />

                <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                  <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Icon className="size-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground group-hover:text-foreground transition-colors">
                    {feature.badge}
                  </span>
                </CardHeader>

                <CardContent className="pt-2">
                  <CardTitle className="text-xl font-bold tracking-tight text-foreground mb-2">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
