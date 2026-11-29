import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

interface SignupButtonProps {
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "xs" | "sm" | "lg";
  children?: React.ReactNode;
  showIcon?: boolean;
}

export function SignupButton({
  className,
  variant = "default",
  size = "default",
  children = "Get Started",
  showIcon = false,
}: SignupButtonProps) {
  const navigate = useNavigate();

  return (
    <Button
      variant={variant}
      size={size}
      className={cn(
        "cursor-pointer font-medium shadow-sm transition-all hover:shadow-md",
        className
      )}
      onClick={() => navigate("/signup")}
    >
      <span>{children}</span>
      {showIcon && <ArrowRight className="size-4 ml-1 transition-transform group-hover/button:translate-x-0.5" />}
    </Button>
  );
}

export default SignupButton;
