
export type ServerStatus = "active" | "inactive" | "restarting";

export interface Server {
  id: string;
  name: string;
  ip: string;
  status: ServerStatus;
  cpuUsage: number;
  memoryUsage: number;
}
export interface ServersTableProps {
  servers?: Server[];
  total: number;
  page: number;
  limit: number;
}
