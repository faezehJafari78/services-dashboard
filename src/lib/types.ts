export type ServerStatus = 'active' | 'inactive' | 'restarting';

export interface Server {
  id: string;
  name: string;
  ip: string;
  status: ServerStatus;
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
}

export interface ServerLog {
  id: string;
  timestamp: string;
  message: string;
}

export type ResourceType = 'database' | 'network' | 'storage';

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  usage: number;
  capacity: number;
  status: 'ok' | 'warning' | 'error';
}

export interface SystemActivity {
  id: string;
  timestamp: string;
  user: string;
  action: string;
}

export interface SystemOverview {
  serverStats: {
    active: number;
    inactive: number;
  };
  resourceUsage: {
    cpu: number;
    memory: number;
    storage: number;
  };
  recentActivities: SystemActivity[];
}
