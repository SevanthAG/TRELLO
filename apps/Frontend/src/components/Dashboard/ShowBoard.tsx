import { useDashboardStore } from "@/Store/DashboardStore";
import { Card, CardTitle } from "../ui/card";
import { useNavigate } from "react-router";

const ShowBoard = () => {
  const { board } = useDashboardStore();
  const navigate = useNavigate();
  return (
    <div>
      {board.length === 0 ? (
        <p className="text-center">No boards yet — click Create Board</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {board.map((board) => (
            <Card
              key={board.id}
              onClick={() =>
                navigate(
                  `/organization/${board.organizationId}/board/${board.id}`,
                )
              }
              className="cursor-pointer hover:shadow-md p-4"
            >
              <CardTitle>{board.title}</CardTitle>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShowBoard;
