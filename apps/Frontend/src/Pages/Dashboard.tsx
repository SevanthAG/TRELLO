import { Footer, Logo, Navbar } from "@/components/Landing";
import CreateOrganizationButton from "@/components/Dashboard/CreateOrganizationButton";
import SelectOrganization from "@/components/Dashboard/SelectOrganization";
import { useNavigate, useParams } from "react-router";
import { useOrganizationStore } from "@/Store/OrganizationStore";
import { useOrg } from "@/hooks/org";
import { useEffect } from "react";
import SettingButton from "@/components/Dashboard/SettingButton";
import CreateBoard from "@/components/Dashboard/CreateBoard";
import ShowBoard from "@/components/Dashboard/ShowBoard";
import LogoutButton from "@/components/LogoutButton";

const Dashboard = () => {
  const { orgId } = useParams();
  const { organization } = useOrganizationStore();
  const navigate = useNavigate();

  useOrg();

  useEffect(() => {
    if (organization.length > 0 && !orgId) {
      navigate(`/organization/${organization[0].id}/dashboard`);
    }
  }, [orgId]);

  if (organization.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 p-4">
          <h1 className="text-3xl font-bold">Welcome to</h1>
          <Logo />
          <p className="text-gray-500">
            You don't belong to any organization yet.
          </p>
          <CreateOrganizationButton />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <div className="flex justify-evenly p-4">
          <SelectOrganization />
          <CreateOrganizationButton />
          <SettingButton />
          <CreateBoard />
        </div>
        <ShowBoard />
        <LogoutButton />
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
