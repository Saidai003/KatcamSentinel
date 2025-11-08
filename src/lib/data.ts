import type { Camera, ActivityLog, Customer } from './types';
import { PlaceHolderImages } from './placeholder-images';

const cameras: Camera[] = [
  { id: 'CAM-001', name: 'Lobby Entrance', location: 'Main Lobby', ipAddress: '192.168.1.101', status: 'online', model: 'AXIS P1375', installationDate: '2023-01-15', thumbnailUrl: PlaceHolderImages[0].imageUrl, imageHint: PlaceHolderImages[0].imageHint },
  { id: 'CAM-002', name: 'Parking Lot A', location: 'East Parking', ipAddress: '192.168.1.102', status: 'offline', model: 'Hikvision DS-2CD2T87G2-L', installationDate: '2023-02-20', thumbnailUrl: PlaceHolderImages[2].imageUrl, imageHint: PlaceHolderImages[2].imageHint },
  { id: 'CAM-003', name: 'Server Room', location: 'Data Center', ipAddress: '192.168.1.103', status: 'online', model: 'Bosch FLEXIDOME 5000i', installationDate: '2023-03-10', thumbnailUrl: PlaceHolderImages[1].imageUrl, imageHint: PlaceHolderImages[1].imageHint },
  { id: 'CAM-004', name: 'Warehouse Bay 1', location: 'Warehouse', ipAddress: '192.168.1.104', status: 'restarting', model: 'Hanwha XNV-6080R', installationDate: '2023-04-05', thumbnailUrl: PlaceHolderImages[6].imageUrl, imageHint: PlaceHolderImages[6].imageHint },
  { id: 'CAM-005', name: 'Rooftop West', location: 'Roof', ipAddress: '192.168.1.105', status: 'online', model: 'Avigilon H5A-PTZ', installationDate: '2023-05-12', thumbnailUrl: PlaceHolderImages[4].imageUrl, imageHint: PlaceHolderImages[4].imageHint },
  { id: 'CAM-006', name: 'Office Corridor', location: 'Floor 2', ipAddress: '192.168.1.106', status: 'offline', model: 'AXIS M4206-V', installationDate: '2023-06-18', thumbnailUrl: PlaceHolderImages[7].imageUrl, imageHint: PlaceHolderImages[7].imageHint },
  { id: 'CAM-007', name: 'Back Entrance', location: 'Rear Exit', ipAddress: '192.168.1.107', status: 'online', model: 'DS-2CD2T87G2-L', installationDate: '2023-07-22', thumbnailUrl: PlaceHolderImages[5].imageUrl, imageHint: PlaceHolderImages[5].imageHint },
  { id: 'CAM-008', name: 'Reception Desk', location: 'Main Lobby', ipAddress: '192.168.1.108', status: 'online', model: 'FLEXIDOME 5000i', installationDate: '2023-08-30', thumbnailUrl: PlaceHolderImages[3].imageUrl, imageHint: PlaceHolderImages[3].imageHint },
];

const activityLogs: ActivityLog[] = [
  { id: 'LOG-001', cameraId: 'CAM-001', timestamp: '2024-07-29T09:00:00Z', event: 'online', details: 'System boot completed.' },
  { id: 'LOG-002', cameraId: 'CAM-002', timestamp: '2024-07-29T08:30:00Z', event: 'offline', details: 'Connection lost. Last seen at 192.168.1.102.' },
  { id: 'LOG-003', cameraId: 'CAM-003', timestamp: '2024-07-29T09:05:00Z', event: 'start', details: 'Recording started.' },
  { id: 'LOG-004', cameraId: 'CAM-004', timestamp: '2024-07-29T09:10:00Z', event: 'restarted', details: 'System reboot initiated by operator.' },
  { id: 'LOG-005', cameraId: 'CAM-002', timestamp: '2024-07-28T17:00:00Z', event: 'stop', details: 'Recording stopped.' },
  { id: 'LOG-006', cameraId: 'CAM-001', timestamp: '2024-07-28T18:00:00Z', event: 'stop', details: 'Recording stopped due to scheduled maintenance.' },
  { id: 'LOG-007', cameraId: 'CAM-005', timestamp: '2024-07-29T09:15:00Z', event: 'online', details: 'System boot completed.' },
  { id: 'LOG-008', cameraId: 'CAM-006', timestamp: '2024-07-29T09:20:00Z', event: 'offline', details: 'Power failure detected.' },
];

const customers: Customer[] = [
    { id: 'CUST-001', name: 'Innovate Corp', billingPlan: 'Premium Tier', agreements: '24/7 monitoring, 1 year data retention.' },
    { id: 'CUST-002', name: 'Secure Logistics', billingPlan: 'Standard Tier', agreements: 'Business hours monitoring, 30 days data retention.' },
    { id: 'CUST-003', name: 'City Retail', billingPlan: 'Basic Tier', agreements: 'Event-based recording, 7 days data retention.' },
];

export async function getCameras(): Promise<Camera[]> {
  // In a real app, you'd fetch this from Firestore
  return new Promise(resolve => setTimeout(() => resolve(cameras), 500));
}

export async function getCameraById(id: string): Promise<Camera | undefined> {
  // In a real app, you'd fetch this from Firestore
  return new Promise(resolve => setTimeout(() => resolve(cameras.find(c => c.id === id)), 300));
}

export async function getActivityLogsForCamera(cameraId: string): Promise<ActivityLog[]> {
  // In a real app, you'd query this from Firestore
  const logs = activityLogs
    .filter(log => log.cameraId === cameraId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  return new Promise(resolve => setTimeout(() => resolve(logs), 400));
}

export async function getCustomers(): Promise<Customer[]> {
    // In a real app, you'd fetch this from Firestore
    return new Promise(resolve => setTimeout(() => resolve(customers), 200));
}

export function getCustomerDetailsAsString(customer: Customer): string {
    return `Customer Name: ${customer.name}\nBilling Plan: ${customer.billingPlan}\nAgreements: ${customer.agreements}`;
}
