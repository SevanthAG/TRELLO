import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useOrganizationStore } from "@/Store/OrganizationStore";
import axios from "axios";
import { useEffect } from "react";

export const useOrg = () => {
  const { addOrganization, setOrganization } = useOrganizationStore();

  const createOrganization = async (
    orgName: string,
    description: string,
  ): Promise<string | null> => {
    if (!orgName.trim() || !description.trim()) {
      toast.add({
        title: "Both Field Are required",
        description: "Missing orgName or Description",
        type: "error",
      });
      return null;
    }

    try {
      const response = await api.post("/organization", {
        orgName: orgName,
        description: description,
      });

      const newOrganization = {
        id: response.data.organization,
        name: orgName,
        description: description,
        role: "ADMIN",
      };
      addOrganization(newOrganization);
      toast.add({
        title: "Organization Created successfully",
        type: "success",
      });
      return newOrganization.id;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409)
        toast.add({ title: "Organization already exists", type: "error" });
      else toast.add({ title: "Failed to create", type: "error" });
    }
    return null;
  };

  useEffect(() => {
    const getOrganization = async () => {
      try {
        const response = await api.get("/organization");

        setOrganization(response.data.organizations);
      } catch (err) {
        toast.add({ title: "Failed to load organizations", type: "error" });
      }
    };
    getOrganization();
  }, []);

  return { createOrganization };
};
