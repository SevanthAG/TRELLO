import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useOrganizationStore } from "@/Store/OrganizationStore";
import { useNavigate, useParams } from "react-router";

const SelectOrganization = () => {

  const { organization } = useOrganizationStore();
  const {orgId} = useParams();
  const navigate = useNavigate();

  return (
    <div className="w-full sm:w-auto sm:flex-1 sm:max-w-md">
      <Select
        value={orgId}
        onValueChange={(newOrgId) => {
          if (newOrgId) {
            navigate(`/organization/${newOrgId}/dashboard`);
          }
        }}
      >
        <SelectTrigger className="w-full h-11 rounded-xl border-border/80 bg-card/90 hover:bg-card px-3.5 text-sm sm:text-base font-medium shadow-xs transition-colors cursor-pointer">
          <SelectValue placeholder="Select Organization">
            {organization.find((org) => org.id === orgId)?.name}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="rounded-xl border-border/80">
          {organization.length === 0 && (
            <p className="text-sm p-4 text-center text-muted-foreground">
              No organizations — create one above
            </p>
          )}
          <SelectGroup>
            {organization.map((org) => (
              <SelectItem key={org.id} value={org.id} className="cursor-pointer rounded-lg">
                {org.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default SelectOrganization;
