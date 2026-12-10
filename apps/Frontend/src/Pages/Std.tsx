import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { api } from "@/lib/api";
import { toast } from "@/components/ui/toast";


const Setting = () => {
  const { orgId } = useParams();

  const [member, setMember] = useState<Member[]>([]);


  useEffect(() => {
    const getMembers = async () => {
      try {
        const response = await api.get(`/member/${orgId}`);
        setMember(response.data.membership);
      } catch (err) {
        toast.add({
          title: "Failed to load Members",
          type: "error",
        });
      }
    };
    getMembers();
  }, [orgId]);

  return (
    <div className="p-6 flex flex-col gap-5">
      <h1>Organization Settings</h1>

      <h3>Add Members</h3>

      <div>
        <p>Members Of organization</p>

        {member.length === 0 ? (
          <p>No members yet — add one above</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-25">UserId</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {member.map((m) => (
                <TableRow key={m.id}>
                  <TableCell>{m.id}</TableCell>
                  <TableCell>{m.email}</TableCell>
                  <TableCell>{m.role}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default Setting;
