import { useDashboardStore } from "@/Store/DashboardStore";
import { Card, CardTitle } from "../ui/card";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router";

const ShowBoard = () => {
  const { board } = useDashboardStore();
  const navigate = useNavigate();
  return (
    <div className="h-full">
      {board.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[360px] text-center gap-2 text-muted-foreground">
          <LayoutGrid className="size-8 opacity-40" />
          <p className="text-sm sm:text-base font-medium">
            No boards yet — click Create Board
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {board.map((board) => (
            <Card
              key={board.id}
              onClick={() =>
                navigate(
                  `/organization/${board.organizationId}/board/${board.id}`,
                )
              }
              className="group relative overflow-hidden cursor-pointer border-border/70 bg-card/90 hover:bg-card hover:border-primary/40 hover:shadow-xl transition-all duration-300 rounded-xl p-5 min-h-[120px] flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardTitle className="text-lg font-bold tracking-tight text-foreground">
                {board.title}
              </CardTitle>
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-4">
                <span>Open board</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShowBoard;
