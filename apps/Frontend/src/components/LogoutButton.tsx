import { api } from "@/lib/api";
import { Button } from "./ui/button";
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
    <div>
      <Button variant="outline" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
};

export default LogoutButton;
