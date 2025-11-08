import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-headline font-bold text-lg text-primary-foreground", className)}>
      <Camera className="h-6 w-6 text-primary-foreground" />
      <span className="group-data-[collapsible=icon]:hidden">Camera Sentinel</span>
    </div>
  );
}
