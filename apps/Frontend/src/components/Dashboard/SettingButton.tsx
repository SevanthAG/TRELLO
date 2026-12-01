import { Button } from "../ui/button";
import { Settings } from "lucide-react";
import { useNavigate, useParams } from "react-router";

const SettingButton = () => {
  const navigate = useNavigate();
  const { orgId } = useParams();
  return (
    <div className="w-full">
      <Button
        variant="outline"
        size="lg"
        className="w-full h-11 px-4 rounded-xl font-medium border-border/80 bg-card/90 hover:bg-card shadow-xs transition-all cursor-pointer"
        onClick={() => {
          navigate(`/organization/${orgId}/settings`);
        }}
      >
        <Settings className="size-4" />
        Settings
      </Button>
    </div>
  );
};

export default SettingButton;
