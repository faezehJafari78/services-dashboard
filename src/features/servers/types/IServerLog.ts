export type LogLevel = "info" | "warning" | "error";

export interface IServerLog {
    serverId: string;
    page: number;
    limit: number;
}
