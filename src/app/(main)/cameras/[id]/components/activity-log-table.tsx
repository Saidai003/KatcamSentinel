import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { ActivityLog } from "@/lib/types";

type EventType = "start" | "stop" | "offline" | "online" | "restarted";

const eventBadgeVariant: Record<EventType, "default" | "destructive" | "secondary" | "outline"> = {
  online: "default",
  start: "default",
  offline: "destructive",
  stop: "destructive",
  restarted: "secondary",
};

export function ActivityLogTable({ logs }: { logs: ActivityLog[] }) {
  if (logs.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        No activity logs found for this camera.
      </div>
    );
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[120px]">Event</TableHead>
          <TableHead className="w-[180px]">Timestamp</TableHead>
          <TableHead>Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {logs.map((log) => (
          <TableRow key={log.id}>
            <TableCell>
                <Badge variant={eventBadgeVariant[log.event]} className="capitalize">{log.event}</Badge>
            </TableCell>
            <TableCell>
                {new Date(log.timestamp).toLocaleString()}
            </TableCell>
            <TableCell>{log.details}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
