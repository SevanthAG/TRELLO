import { Logo } from "./Logo";
import { cn } from "cn";

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md transition-all",
        className
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo size="md" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
