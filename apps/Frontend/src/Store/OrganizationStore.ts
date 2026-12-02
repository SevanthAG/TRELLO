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
  setOrganization: (Organization: Organization[]) => void;
  updateOrganization: (updatedOrg: Pick<Organization, "id" | "name" | "description">) => void;
};

export const useOrganizationStore = create<Store>()((set, get) => ({
  organization: [],
  addOrganization: (newOrg) =>
    set((state) => ({
      organization: [...state.organization, newOrg],
    })),
  setOrganization: (organization) => {
    set(() => ({
      organization,
    }));
  },
  updateOrganization: (updatedOrg) => {
    const { organization } = get();
    const updatedOrganizations = organization.map((org) =>
      org.id === updatedOrg.id ? { 
        ...org, 
        name: updatedOrg.name,
        description: updatedOrg.description,
      }
      : org, 
    );
    set({ organization: updatedOrganizations });
  }
}));
