import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useState } from "react";
import { useOrg } from "@/hooks/org";

const CreateOrganizationButton = () => {
  const [orgName, setOrgName] = useState("");
  const [description, setDescription] = useState("");

  const {createOrganization} = useOrg();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = await createOrganization(orgName, description);
    if(success) {
      setOrgName("");
      setDescription("");
    }
  }

  return (
    <div>
      <div className="flex gap-1.5">
        <div>
          <Dialog>
            <DialogTrigger
              render={
                <Button variant="outline">
                  <Plus />
                  Create Organization
                </Button>
              }
            />

            <DialogContent className="sm:max-w-sm">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 m-5"
              >
                <Label>Organization Name: </Label>
                <Input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />

                <Label>Organization Description: </Label>
                <Input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <DialogFooter>
                  <Button type="submit">Create Organization</Button>
                  <DialogClose
                    render={
                      <Button variant="outline" type="button">
                        Cancel
                      </Button>
                    }
                  />
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default CreateOrganizationButton;
