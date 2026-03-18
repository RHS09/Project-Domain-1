export interface Alert {
  id: string;
  timestamp: string;
  sector: string;
  type: 'Intrusion' | 'Vehicle' | 'Anomaly' | 'Animal';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Investigating' | 'Resolved';
  coordinates: { x: number; y: number };
}

export interface SectorStatus {
  id: string;
  name: string;
  riskLevel: number; // 0 to 100
  activeAlerts: number;
  status: 'Secure' | 'Warning' | 'Critical';
}
