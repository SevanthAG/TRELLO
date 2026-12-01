import { api } from "@/lib/api";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "./ui/toast";

const LogoutButton = () => {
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
    <div className="w-full">
      <Button
        variant="outline"
        size="lg"
        className="w-full h-11 px-4 rounded-xl font-medium border-border/80 hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive transition-all cursor-pointer"
        onClick={handleLogout}
      >
        <LogOut className="size-4" />
        LogOut
      </Button>
    </div>
  );
};

export default LogoutButton;
