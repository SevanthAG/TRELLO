import { create } from "zustand";

type Organization = {
  id: string;
  name: string;
  description: string;
  role: string;
};

type Store = {
  organization: Organization[];
  addOrganization: (newOrg: Organization) => void;
};


export const useOrganizationStore = create<Store>()((set, get) => ({
  organization: [],
  addOrganization: (newOrg) =>
    set((state) => ({
      organization: [...state.organization, newOrg],
    })),
}));
