export type Camera = {
  id: string;
  name: string;
  location: string;
  ipAddress: string;
  status: 'online' | 'offline' | 'restarting';
  model: string;
  installationDate: string;
  thumbnailUrl: string;
  imageHint: string;
};

export type ActivityLog = {
  id: string;
  cameraId: string;
  timestamp: string;
  event: 'start' | 'stop' | 'offline' | 'online' | 'restarted';
  details: string;
};

export type Customer = {
    id: string;
    name: string;
    billingPlan: string;
    agreements: string;
}
