import {Server} from "@/lib/types";

export interface ServersTableProps {
    servers: Server[];
    total: number;
    page: number;
    limit: number;
};
