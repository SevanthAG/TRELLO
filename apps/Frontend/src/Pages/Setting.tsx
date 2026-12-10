import { Footer, Navbar } from "@/components/Landing";
import LogoutButton from "@/components/LogoutButton";
import { AddMemberButton } from "@/components/Setting/AddMemberButton";
import DisplayMember from "@/components/Setting/DisplayMember";
import UpdateOrgButton from "@/components/Setting/UpdateOrgButton";
import { useOrg } from "@/hooks/org";
import { useOrganizationStore } from "@/Store/OrganizationStore";
import { useParams } from "react-router";

const Setting = () => {
  const { orgId } = useParams();
  const { organization } = useOrganizationStore();
  useOrg();

  const org = organization.find((o) => o.id === orgId);

  return (
    <div>
      <div>
        <Navbar />
        <div className="flex flex-col items-center justify-center text-center gap-3 py-10 px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            {org?.name}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            {org?.description}
          </p>
        </div>
        <UpdateOrgButton />
      </div>
      <div>
        <AddMemberButton />
        <DisplayMember />
      </div>
      <LogoutButton />
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Setting;
