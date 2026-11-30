import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
  const [open, setOpen] = useState(false);
  const {createOrganization} = useOrg();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = await createOrganization(orgName, description);
    if(success) {
      setOrgName("");
      setDescription("");
      setOpen(false);
    }
  }

  return (
      <div className="flex gap-1.5">
        <div>
          <Dialog open = {open} onOpenChange={setOpen}>
            <DialogTrigger
              render={
                <Button variant="outline">
                  <Plus />
                Create Organization / Team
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
  );
};

export default CreateOrganizationButton;
