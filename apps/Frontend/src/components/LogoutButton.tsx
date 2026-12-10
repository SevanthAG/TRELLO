import { api } from "@/lib/api";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "./ui/toast";
import { cn } from "cn";

interface LogoutButtonProps {
  className?: string;
}

const LogoutButton = ({ className }: LogoutButtonProps) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.post("/auth/logout");
    toast.add({
      title: "Logout successful!",
      type: "success",
    });
    navigate("/");
  };

  return (
    <div className={cn("w-full", className)}>
      <Button
        variant="outline"
        size="lg"
        className="w-full h-11 px-5 rounded-xl font-medium border-border/80 bg-card/90 shadow-xs hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive transition-all cursor-pointer"
        onClick={handleLogout}
      >
        <LogOut className="size-4" />
        LogOut
      </Button>
    </div>
  );
};

export default LogoutButton;
