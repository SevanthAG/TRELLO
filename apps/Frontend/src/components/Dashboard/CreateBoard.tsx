import { useBoard } from "@/hooks/board";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Plus } from "lucide-react";

const CreateBoard = () => {
  const { createBoard } = useBoard();
  const [title, setTitle] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = await createBoard(title);
    if (success) {
      setTitle("");
      setOpen(false);
    }
  };
  return (
    <div className="w-full">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              size="lg"
              className="w-full h-11 px-4 rounded-xl font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer bg-gray-400"
            >
              <Plus className="size-4" />
              Create Board
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Create Board
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-1">
            <div className="flex flex-col gap-2">
              <Label>Board Title</Label>
              <Input
                type="text"
                placeholder="e.g. Sprint Roadmap"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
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
                Create Board
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateBoard;
