export type ResourceType = "database" | "network" | "storage";
export type ResourceStatus = "ok" | "warning" | "error";

export interface Resource {
    id: string;
    name: string;
    type: ResourceType;
    usage: number;
    capacity: number;
    status: ResourceStatus;
}