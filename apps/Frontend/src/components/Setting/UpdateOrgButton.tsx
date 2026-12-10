import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Pencil } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useState } from "react";
import { useOrg } from "@/hooks/org";
import { useParams } from "react-router";
import { useOrganizationStore } from "@/Store/OrganizationStore";

const UpdateOrgButton = () => {
  const [orgName, setOrgName] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const { orgId } = useParams();
  const { organization } = useOrganizationStore();

  const { handleUpdateOrganization } = useOrg();

  const org = organization.find((o) => o.id === orgId);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const sucess = await handleUpdateOrganization(orgName, description);
    if (sucess) {
      setOpen(false);
      setOrgName("");
      setDescription("");
    }
  };

  const handleOnOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      setOrgName(org?.name ?? "");
      setDescription(org?.description ?? "");
    }
  };

  return (
    <div className="w-full sm:w-auto">
      <Dialog open={open} onOpenChange={handleOnOpenChange}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-11 px-5 rounded-xl font-semibold border-border/80 bg-card/90 hover:bg-card shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <Pencil className="size-4" />
              Update Org/Team
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Update Organization
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-1">
            <div className="flex flex-col gap-2">
              <Label>Organization Name</Label>
              <Input
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="New organization name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Organization Description</Label>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="New description"
              />
            </div>

            <DialogFooter>
              <DialogClose
                render={
                  <Button variant="outline" type="button" className="rounded-xl">
                    Cancel
                  </Button>
                }
              />
              <Button type="submit" className="rounded-xl font-semibold">
                Update Organization
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateOrgButton;