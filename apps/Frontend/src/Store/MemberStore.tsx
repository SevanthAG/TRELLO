import { create } from "zustand";

type Member = {
  id: string;
  email: string;
  role: "ADMIN" | "MEMBER";
};

type Store = {
  members: Member[];
  addMember: (member: Member) => void;
  setMembers: (member: Member[]) => void;
};

export const useMemberStore = create<Store>()((set) => ({
  members: [],
  addMember: (newMember) =>
    set((state) => ({
      members: [...state.members, newMember],
    })),
  setMembers: (members) => {
    set(() => ({
      members,
    }));
  },
}));
