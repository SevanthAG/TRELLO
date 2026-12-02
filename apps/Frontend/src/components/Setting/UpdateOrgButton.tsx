import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useState } from "react";
import { useOrg } from "@/hooks/org";

const UpdateOrgButton = () => {
  const [orgName, setOrgName] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);

  const {handleUpdateOrganization} = useOrg();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const sucess = await handleUpdateOrganization(orgName, description);
    if(sucess) {
      setOpen(false);
      setOrgName("");
      setDescription("")
    }
  };

  return (
    <div>
      <div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            render={
              <Button variant="outline">
                <Plus />
                Update Organization
              </Button>
            }
          />

          <DialogContent className="sm:max-w-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 m-5">
              <Label>Organization Name: </Label>
              <Input
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="New organization name"
              />

              <Label>Organization Description: </Label>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="New description"
              />

              <DialogFooter>
                <Button type="submit">Update Organization</Button>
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

export default UpdateOrgButton;
