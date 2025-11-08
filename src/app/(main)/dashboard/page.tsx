import { getCameras } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import CameraGrid from "./components/camera-grid";
import { AddCameraDialog } from "./components/add-camera-dialog";

export default async function DashboardPage() {
  const cameras = await getCameras();

  return (
    <>
      <PageHeader
        title="Camera Dashboard"
        description="Monitor the real-time status of all your connected security cameras."
      >
        <AddCameraDialog />
      </PageHeader>
      <CameraGrid cameras={cameras} />
    </>
  );
}
