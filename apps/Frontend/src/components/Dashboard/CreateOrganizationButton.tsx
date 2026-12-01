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
import { useNavigate } from "react-router";

const CreateOrganizationButton = () => {
  const [orgName, setOrgName] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const { createOrganization } = useOrg();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newOrgId = await createOrganization(orgName, description);
    if (newOrgId) {
      setOpen(false);
      setOrgName("");
      setDescription("");
      navigate(`/organization/${newOrgId}/dashboard`);
    }
  };

  return (
    <div className="w-full sm:w-auto">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-11 px-5 rounded-xl font-semibold border-border/80 bg-card/90 hover:bg-card shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <Plus className="size-4" />
              Create Organization
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Create Organization
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-1">
            <div className="flex flex-col gap-2">
              <Label>Organization Name</Label>
              <Input
                type="text"
                placeholder="e.g. Acme Team"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Organization Description</Label>
              <Input
                type="text"
                placeholder="What is this team working on?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
                Create Organization
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateOrganizationButton;
