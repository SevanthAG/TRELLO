
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


const Setting = () => {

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
