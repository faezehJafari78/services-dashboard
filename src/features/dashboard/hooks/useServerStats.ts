"use client";

import { useQuery } from "@tanstack/react-query";
import { servers } from "../constants/serverStats";

export interface ServerStats {
    active: number;
    inactive: number;
}

export const useServerStats = () => {
    return useQuery({
        queryKey: ["servers"],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 500));
            return servers;
        },
    });
};