import { Button } from "@base-ui/react";
import { useNavigate, useParams } from "react-router";

const SettingButton = () => {
  const navigate = useNavigate();
  const {orgId} = useParams();
  return (
    <div>
      <Button
        onClick={() => {
          navigate(`/organization/${orgId}/settings`);
        }}
      >
        Settings
      </Button>
    </div>
  );
};

export default SettingButton;
