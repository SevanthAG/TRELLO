import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useOrganizationStore } from "@/Store/OrganizationStore";
import axios from "axios";

export const useOrg = () => {
  const { addOrganization } = useOrganizationStore();

  const createOrganization = async (
    orgName: string, description: string
  ): Promise<boolean> => {

      if (!orgName.trim() || !description.trim()) {
        toast.add({
          title: "Both Field Are required",
          description: "Missing orgName or Description",
          type: "error",
        });
        return false;
      }

      try {
        const response = await api.post("/organization", {
          orgName: orgName,
          description: description
        });
        
        const newOrganization = {
          id: response.data.organization,
          name: orgName,
          description: description,
          role: "ADMIN",
      }
      addOrganization(newOrganization);
      toast.add({
        title: "Organization Created successfully",
        type: "success",
      });
      return true;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409)
        toast.add({ title: "Organization already exists", type: "error" });
      else toast.add({ title: "Failed to create", type: "error" });
    }
    return false;
  };

  return { createOrganization };
};
