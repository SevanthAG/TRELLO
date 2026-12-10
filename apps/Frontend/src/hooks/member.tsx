import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useMemberStore } from "@/Store/MemberStore";
import axios from "axios";
import { useEffect } from "react";
import { useParams } from "react-router";


type Member = {
  id: string;
  email: string;
  role: "ADMIN" | "MEMBER";
};

type AddMemberInput = {
    email: string,
    role: Member["role"]
}

export const useMember = () => {
  const { orgId } = useParams();
  const { addMember,setMembers } = useMemberStore();

  const Addmember = async ({email, role}:AddMemberInput): Promise<boolean>  => {
    if (!email.trim()) {
      toast.add({
        title: "Email Required",
        type: "error",
      });
      return false;
    }

    try {
      const response = await api.post(`/member/${orgId}`, {
        email : email,
        role,
      });
      addMember(response.data.member);
      toast.add({
        title: "Member Added",
        type: "success",
      });
      return true;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 404)
          toast.add({
            title: "User not found — ask them to signup",
            type: "error",
          });
        else if (err.response?.status === 409)
          toast.add({ title: "Already a member", type: "error" });
        else if (err.response?.status === 403)
          toast.add({ title: "Only ADMIN can add", type: "error" });
        else toast.add({ title: "Failed to add", type: "error" });
      }
      return false;
    }
  };

    useEffect(() => {
    const getMembers = async () => {
      try {
        const response = await api.get(`/member/${orgId}`);
        setMembers(response.data.membership);
      } catch (err) {
        toast.add({
          title: "Failed to load Members",
          type: "error",
        });
      }
    };
    getMembers();
  }, [orgId]);

  return {Addmember}
};
