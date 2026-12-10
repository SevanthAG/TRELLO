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

const DisplayMember = () => {

    const {members} = useMemberStore();
    useMember();
  return (
    <div>
      {members.length === 0 ? (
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
            {members.map((m) => (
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
  );
};

export default DisplayMember;
