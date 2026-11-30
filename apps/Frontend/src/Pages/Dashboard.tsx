import { Navbar } from "@/components/Landing";
import CreateOrganizationButton from "@/components/Dashboard/CreateOrganizationButton";

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <CreateOrganizationButton />
    </div>
  );
};

export default Dashboard;
