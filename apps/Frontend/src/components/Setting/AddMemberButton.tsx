import { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { useMember } from "@/hooks/member";
import { Plus } from "lucide-react";

export const AddMemberButton = () => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"ADMIN" | "MEMBER">("MEMBER");

  const items = [
    { label: "ADMIN", value: "ADMIN" },
    { label: "MEMBER", value: "MEMBER" },
  ];

  const { Addmember } = useMember();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = await Addmember({ email, role });
    if (success) {
      setEmail("");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-center text-base sm:text-lg font-bold tracking-tight text-foreground">
        Add Members
      </h2>

      <Card className="rounded-2xl border border-border/70 bg-background/60 p-3 sm:p-4 shadow-xs ring-0">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter member email"
            className="flex-1 h-11 rounded-xl border-border/80 bg-card/90 px-3.5 text-sm shadow-xs"
          />

          <div className="flex items-center gap-2.5">
            <Select
              value={role}
              onValueChange={(value) => {
                if (value !== null) {
                  setRole(value);
                }
              }}
            >
              <SelectTrigger className="flex-1 sm:flex-none sm:w-36 data-[size=default]:h-11 rounded-xl border-border/80 bg-card/90 hover:bg-card px-3.5 text-sm font-medium shadow-xs transition-colors cursor-pointer">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-border/80">
                <SelectGroup>
                  {items.map((item) => (
                    <SelectItem
                      key={item.value}
                      value={item.value}
                      className="cursor-pointer rounded-lg"
                    >
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Button
              type="submit"
              size="lg"
              className="h-11 px-5 rounded-xl font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer shrink-0"
            >
              Add
              <Plus className="size-4" />
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
