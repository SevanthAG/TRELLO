import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { api } from "@/lib/api";
import { toast } from "@/components/ui/toast";


const Dashboard = () => {

  const navigate = useNavigate();


  useEffect(() => {
    if (selectedOrganization === "") {
      return;
    }
    const getBoard = async () => {
      try {
        const response = await api.get(`/board/${selectedOrganization}`);
        setBoard(response.data.boards);
      } catch (err) {
        toast.add({
          title: "Failed to load boards",
          type: "error",
        });
      }
    };
    getBoard();
  }, [selectedOrganization]);

  return (
    <div>
      <div className="m-5 p-4">
        <div className="flex justify-between w-full">

          <div className="flex gap-1.5">


          </div>
        </div>

        <div className="flex justify-center">
          <Select
            value={selectedOrganization}
            onValueChange={(value) => {
              if (value !== null) {
                setSelectedOrganization(value);
              }
            }}
          >
            <SelectTrigger className="w-80 text-2xl">
              <SelectValue placeholder="Select Organization">
                {
                  organization.find((org) => org.id === selectedOrganization)
                    ?.name
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {organization.length === 0 && (
                <p className="text-md p-5 text-center">
                  No organizations — create one above
                </p>
              )}
              <SelectGroup>
                {organization.map((org) => (
                  <SelectItem key={org.id} value={org.id}>
                    {org.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {!selectedOrganization ? (
          <p className="text-center">Select an organization to see boards</p>
        ) : board.length === 0 ? (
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
    </div>
  );
};

export default Dashboard;
