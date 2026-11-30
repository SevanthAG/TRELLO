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
    <div>
      <div className="flex justify-center">
        <Select
          value={orgId}
          onValueChange={(newOrgId) => {
            if (newOrgId) {
              navigate(`/organization/${newOrgId}/dashboard`);
            }
          }}
        >
          <SelectTrigger className="w-80 text-2xl">
            <SelectValue placeholder="Select Organization">
              {
                organization.find((org) => org.id === orgId)
                  ?.name
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {organization.length === 0 && (
              <p className="text-md p-5 text-center">
                No organizations — create one above
              </p>
            )}
            <SelectGroup>
              {organization.map((org) => (
                <SelectItem key={org.id} value={org.id}>
                  {org.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default SelectOrganization;
