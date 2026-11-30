import { Navbar } from "@/components/Landing";
import CreateOrganizationButton from "@/components/Dashboard/CreateOrganizationButton";
import SelectOrganization from "@/components/Dashboard/SelectOrganization";

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <div className="flex justify-evenly">
        <SelectOrganization />
        <CreateOrganizationButton />
      </div>
    </div>
  );
};

export default Dashboard;
