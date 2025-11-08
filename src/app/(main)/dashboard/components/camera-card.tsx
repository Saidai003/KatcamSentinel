'use client'

import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Trash2, Eye } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import type { Camera } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type CameraStatus = "online" | "offline" | "restarting";

const statusStyles: Record<CameraStatus, string> = {
  online: "bg-green-500",
  offline: "bg-red-500",
  restarting: "bg-yellow-500 animate-pulse",
};

const statusBadgeVariant: Record<CameraStatus, "default" | "destructive" | "secondary"> = {
    online: "default",
    offline: "destructive",
    restarting: "secondary"
}


function CameraStatusIndicator({ status }: { status: CameraStatus }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "h-3 w-3 rounded-full",
          statusStyles[status]
        )}
      />
      <span className="text-sm capitalize text-muted-foreground">{status}</span>
    </div>
  );
}

export default function CameraCard({ camera }: { camera: Camera }) {
  const { toast } = useToast();

  const handleDelete = () => {
    toast({
      title: "Camera Deleted",
      description: `Camera "${camera.name}" has been removed.`,
    })
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        <div className="relative">
          <Image
            src={camera.thumbnailUrl}
            alt={`View of ${camera.name}`}
            width={600}
            height={400}
            className="rounded-t-lg object-cover aspect-[3/2]"
            data-ai-hint={camera.imageHint}
          />
           <Badge variant={statusBadgeVariant[camera.status]} className="absolute top-2 right-2 capitalize">{camera.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <CardTitle className="text-lg font-headline mb-1">{camera.name}</CardTitle>
        <CardDescription>{camera.location}</CardDescription>
        <p className="text-sm text-muted-foreground mt-2">{camera.ipAddress}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-xs text-muted-foreground">Model: {camera.model}</p>
        
        <AlertDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/cameras/${camera.id}`} className="flex items-center">
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Camera
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the camera
                <span className="font-semibold"> {camera.name} </span>
                and remove its data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
