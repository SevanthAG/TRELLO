import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMember } from "@/hooks/member";
import { useMemberStore } from "@/Store/MemberStore";
import { cn } from "cn";
import { Users } from "lucide-react";

const DisplayMember = () => {
  const { members } = useMemberStore();
  useMember();

  return (
    <div className="rounded-2xl border border-border/70 bg-background/60 p-4 sm:p-5 shadow-xs flex flex-col gap-4">
      <div className="flex items-center justify-center gap-2">
        <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
          Members of Organization
        </h3>
        <span className="inline-flex items-center rounded-full border border-border/70 bg-muted/70 px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
          {members.length}
        </span>
      </div>

      {members.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[180px] text-center gap-2 text-muted-foreground rounded-xl border border-dashed border-border/70 bg-muted/20 p-6">
          <Users className="size-8 opacity-40" />
          <p className="text-sm sm:text-base font-medium">
            No members yet — add one above
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-border/70 bg-card/90 overflow-hidden shadow-xs">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40 border-border/60">
                <TableHead className="px-4 sm:px-5 h-11 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </TableHead>
                <TableHead className="px-4 sm:px-5 h-11 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Role
                </TableHead>
                <TableHead className="px-4 sm:px-5 h-11 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((m) => (
                <TableRow
                  key={m.id}
                  className="border-border/60 hover:bg-muted/35 transition-colors"
                >
                  <TableCell className="px-4 sm:px-5 py-3.5 font-medium text-foreground">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold uppercase shrink-0 border border-primary/15">
                        {m.email?.charAt(0) || "?"}
                      </div>
                      <span className="truncate text-sm font-medium text-foreground">
                        {m.email}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 sm:px-5 py-3.5">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
                        m.role === "ADMIN"
                          ? "border-amber-500/30 bg-amber-400/15 text-amber-700 dark:text-amber-300"
                          : "border-border/80 bg-muted/70 text-muted-foreground"
                      )}
                    >
                      {m.role}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 sm:px-5 py-3.5 text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-9 px-3.5 rounded-xl font-medium border-border/80 bg-card/90 hover:bg-muted shadow-xs transition-all cursor-pointer"
                    >
                      Update
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default DisplayMember;
