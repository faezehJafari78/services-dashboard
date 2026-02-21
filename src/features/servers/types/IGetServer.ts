import {ServerStatus} from "../types/IServerTable";

export interface IServer {
    id: string;
    name: string;
    ip: string;
    status: ServerStatus;
    cpuUsage: number;
    memoryUsage: number;
    storageUsage: number;
}