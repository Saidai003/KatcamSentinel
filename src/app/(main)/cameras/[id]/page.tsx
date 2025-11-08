import { getCameraById, getActivityLogsForCamera } from "@/lib/data";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActivityLogTable } from "./components/activity-log-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type CameraStatus = "online" | "offline" | "restarting";

const statusBadgeVariant: Record<CameraStatus, "default" | "destructive" | "secondary"> = {
    online: "default",
    offline: "destructive",
    restarting: "secondary"
}

export default async function CameraDetailPage({ params }: { params: { id: string } }) {
  const camera = await getCameraById(params.id);
  if (!camera) {
    notFound();
  }

  const activityLogs = await getActivityLogsForCamera(params.id);

  return (
    <>
      <div className="flex items-center gap-4 mb-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4" />
            </Link>
        </Button>
        <PageHeader
            title={camera.name}
            description={`Details and activity log for camera ID ${camera.id}.`}
            className="mb-0 flex-1"
        />
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <Image 
                        src={camera.thumbnailUrl}
                        alt={`View of ${camera.name}`}
                        width={600}
                        height={400}
                        className="rounded-lg object-cover aspect-[3/2]"
                        data-ai-hint={camera.imageHint}
                    />
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center mb-4">
                        <CardTitle className="text-lg">Current Status</CardTitle>
                        <Badge variant={statusBadgeVariant[camera.status]} className="capitalize text-sm">{camera.status}</Badge>
                    </div>
                     <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between"><span className="font-medium text-foreground">Location:</span> <span>{camera.location}</span></div>
                        <div className="flex justify-between"><span className="font-medium text-foreground">IP Address:</span> <span className="font-mono">{camera.ipAddress}</span></div>
                        <div className="flex justify-between"><span className="font-medium text-foreground">Model:</span> <span>{camera.model}</span></div>
                        <div className="flex justify-between"><span className="font-medium text-foreground">Installed:</span> <span>{new Date(camera.installationDate).toLocaleDateString()}</span></div>
                     </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Activity Log</CardTitle>
                </CardHeader>
                <CardContent>
                    <ActivityLogTable logs={activityLogs} />
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
