import { Alert, SectorStatus } from './types';

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    timestamp: '2026-03-18T05:45:00Z',
    sector: 'Sector Alpha-4',
    type: 'Intrusion',
    priority: 'High',
    status: 'Active',
    coordinates: { x: 45, y: 78 }
  },
  {
    id: '2',
    timestamp: '2026-03-18T05:50:00Z',
    sector: 'Sector Gamma-9',
    type: 'Vehicle',
    priority: 'Medium',
    status: 'Investigating',
    coordinates: { x: 12, y: 34 }
  },
  {
    id: '3',
    timestamp: '2026-03-18T05:55:00Z',
    sector: 'Sector Beta-2',
    type: 'Animal',
    priority: 'Low',
    status: 'Resolved',
    coordinates: { x: 89, y: 12 }
  }
];

export const MOCK_SECTORS: SectorStatus[] = [
  { id: 'S1', name: 'Alpha-4', riskLevel: 85, activeAlerts: 3, status: 'Critical' },
  { id: 'S2', name: 'Beta-2', riskLevel: 15, activeAlerts: 0, status: 'Secure' },
  { id: 'S3', name: 'Gamma-9', riskLevel: 45, activeAlerts: 1, status: 'Warning' },
  { id: 'S4', name: 'Delta-1', riskLevel: 10, activeAlerts: 0, status: 'Secure' },
  { id: 'S5', name: 'Epsilon-7', riskLevel: 60, activeAlerts: 2, status: 'Warning' },
];
