import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useDashboardStore } from "@/Store/DashboardStore";
import axios from "axios";

export const useBoard = () => {
  const { addBoard } = useDashboardStore();

  const createBoard = async (title: string): Promise<Boolean> => {
    if (!title.trim()) {
      toast.add({
        title: "Title required",
        type: "error",
      });
      return false;
    }

    try {
      const response = await api.post(`/board/${selectedOrganization}`, {
        title: title,
      });

      const newBoard = {
        id: response.data.newBoard.id,
        title: response.data.newBoard.title,
        organizationId: response.data.newBoard.organizationId,
      };
      addBoard(newBoard);
      toast.add({
        title: "Board created",
        type: "success",
      });
      return true;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 409)
          toast.add({ title: "Board title already exists", type: "error" });
        else if (err.response?.status === 403)
          toast.add({ title: "Only ADMIN can create", type: "error" });
        else toast.add({ title: "Failed to create board", type: "error" });
      }
    }
    return false;
  };





  return { createBoard };
};
