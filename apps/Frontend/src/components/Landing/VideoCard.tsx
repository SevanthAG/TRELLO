import { Play, Maximize2, Volume2 } from "lucide-react";
import { cn } from "cn";

interface VideoCardProps {
  className?: string;
  title?: string;
  duration?: string;
  videoSrc?: string;
}

export function VideoCard({
  className,
  title = "BlockBoard Product Walkthrough",
  duration = "2:15",
  videoSrc,
}: VideoCardProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-4xl rounded-2xl border border-border/60 bg-card p-2 shadow-2xl transition-all duration-300 hover:border-primary/30",
        className
      )}
    >
      {/* Subtle outer glow backdrop */}
      <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-muted/20 blur-xl opacity-75" />

      {/* Video Container */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/40 bg-muted/40 flex flex-col justify-between">
        {/* Mock Top bar with window controls */}
        <div className="flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-b border-border/40 z-10">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-red-400/80 inline-block" />
            <span className="size-2.5 rounded-full bg-yellow-400/80 inline-block" />
            <span className="size-2.5 rounded-full bg-green-400/80 inline-block" />
          </div>
          <div className="text-xs font-medium text-muted-foreground tracking-wide flex items-center gap-2">
            <span>{title}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted font-mono">{duration}</span>
          </div>
          <div className="size-4" />
        </div>

        {/* Video Area (Empty space / placeholder for now) */}
        {videoSrc ? (
          <video
            src={videoSrc}
            controls
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none group/video relative overflow-hidden">
            {/* Subtle Grid Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />

            {/* Play Button Icon */}
            <div className="relative z-10 flex size-16 sm:size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover/video:scale-110 active:scale-95 cursor-pointer">
              <Play className="size-7 sm:size-8 fill-primary-foreground translate-x-0.5" />
            </div>

            <p className="relative z-10 mt-4 text-sm font-medium text-foreground/80 tracking-wide">
              Click to preview live board workflow
            </p>
            <p className="relative z-10 text-xs text-muted-foreground mt-1">
              Kanban boards, real-time sync & workspace hierarchy
            </p>
          </div>
        )}

        {/* Mock Bottom Player Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-background/80 backdrop-blur-sm border-t border-border/40 z-10 text-muted-foreground text-xs">
          <div className="flex items-center gap-2">
            <Play className="size-3.5 fill-muted-foreground hover:text-foreground cursor-pointer" />
            <Volume2 className="size-3.5 hover:text-foreground cursor-pointer" />
            <span className="font-mono text-[11px]">0:00 / {duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-primary">1080p HD</span>
            <Maximize2 className="size-3.5 hover:text-foreground cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
