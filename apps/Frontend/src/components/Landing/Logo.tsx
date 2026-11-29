import { Link } from "react-router";
import { cn } from "cn";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
}

export function Logo({
  className,
  showText = true,
  size = "md",
  asLink = true,
}: LogoProps) {
  const sizeClasses = {
    sm: "gap-1.5",
    md: "gap-2.5",
    lg: "gap-3",
  };


  const blockTextSizes = {
    sm: "text-xs px-1.5 py-0.5 rounded-md",
    md: "text-sm sm:text-base px-2 py-0.5 rounded-lg",
    lg: "text-base sm:text-lg px-2.5 py-1 rounded-lg",
  };

  const boardTextSizes = {
    sm: "text-sm font-extrabold",
    md: "text-base sm:text-lg font-black",
    lg: "text-xl sm:text-2xl font-black",
  };

  const content = (
    <div
      className={cn(
        "group/logo inline-flex items-center select-none tracking-tight transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]",
        sizeClasses[size],
        className
      )}
    >

      {showText && (
        <span className="inline-flex items-center gap-1 font-bold">
          {/* "BloCk" - Black bg color with white text, tilted according to the sketch */}
          <span
            className={cn(
              "inline-flex items-center justify-center font-black bg-yellow-500 text-white shadow-xs border border-white/10 leading-none tracking-tight transform -rotate-[5deg] origin-bottom-left transition-transform duration-200 group-hover/logo:-rotate-[2deg] line-through",
              blockTextSizes[size]
            )}
          >
            BloCk
          </span>

          {/* "Board" - Text color according to project */}
          <span
            className={cn(
              "text-foreground tracking-tight ml-0.5",
              boardTextSizes[size]
            )}
          >
            Board
          </span>
        </span>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link to="/" className="inline-flex items-center outline-none">
        {content}
      </Link>
    );
  }

  return content;
}

export default Logo;
