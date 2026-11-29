import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { cn } from "cn";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  badge: string;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: "Real-Time Collaboration",
    description:
      "Instant synchronization across every teammate's screen without refreshing via live WebSockets.",
    badge: "Instant Sync",
  },
  {
    id: 2,
    title: "Interactive Kanban Boards",
    description:
      "Effortlessly drag and drop issues across customizable columns and track status transitions in real time.",
    badge: "Visual Workflow",
  },
  {
    id: 3,
    title: "Organization & Workspace Hierarchy",
    description:
      "Isolate client work, company sprints, and personal projects under separate organizations.",
    badge: "Workspace",
  },
  {
    id: 4,
    title: "Structured Issue Details",
    description:
      "Assignees, priorities, labels, and rich descriptions neatly organized inside each card.",
    badge: "Rich Metadata",
  },
  {
    id: 5,
    title: "Security & Permission Control",
    description:
      "Enterprise-grade authentication with private board protection and granular access rules.",
    badge: "Enterprise",
  },
  {
    id: 6,
    title: "High-Velocity Workflow",
    description:
      "Designed for speed with quick interactions, keyboard accessibility, and zero-friction navigation.",
    badge: "Performance",
  },
];

interface FeaturesSectionProps {
  className?: string;
}

export function FeaturesSection({ className }: FeaturesSectionProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const updateCarouselState = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);
    };

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap() + 1);
    };

    queueMicrotask(updateCarouselState);

    api.on("select", onSelect);
    api.on("reInit", updateCarouselState);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", updateCarouselState);
    };
  }, [api]);

  return (
    <section id="features" className={cn("py-16 sm:py-24", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Built for High-Velocity <span className="bg-amber-300">Teams</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Everything you need to orchestrate complex projects, sync updates live, and deliver without friction.
          </p>
        </div>

        {/* Features Display Carousel */}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            setApi={setApi}
            className="w-full"
          >
            <CarouselContent className="-ml-3 md:-ml-4 py-2">
              {features.map((feature) => {
                return (
                  <CarouselItem
                    key={feature.id}
                    className="pl-3 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                  >
                    <div className="h-full p-1">
                      <Card className="h-full group relative overflow-hidden border-border/70 bg-card/90 hover:bg-card hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                        {/* Accent line on hover */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div>
                          <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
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
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="-left-4 sm:-left-6 lg:-left-12 border-border/70 bg-card/80 hover:bg-card hover:text-foreground" />
            <CarouselNext className="-right-4 sm:-right-6 lg:-right-12 border-border/70 bg-card/80 hover:bg-card hover:text-foreground" />
          </Carousel>

          {/* Carousel Pagination Dots and Slide Indicator */}
          {count > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
              <div className="flex items-center gap-2">
                {Array.from({ length: count }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => api?.scrollTo(index)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer",
                      current === index + 1
                        ? "w-8 bg-primary"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    )}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
