import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

interface SigninButtonProps {
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "xs" | "sm" | "lg";
  children?: React.ReactNode;
}

export function SigninButton({
  className,
  variant = "ghost",
  size = "default",
  children = "Sign In",
}: SigninButtonProps) {
  const navigate = useNavigate();

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("cursor-pointer font-medium transition-colors", className)}
      onClick={() => navigate("/signin")}
    >
      {children}
    </Button>
  );
}

export default SigninButton;
