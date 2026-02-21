"use client";

import { useQuery } from "@tanstack/react-query";
import { servers } from "../constants/serverStats";
import {IResourceUsage} from "@/features/dashboard/types/IUsagesCharts";

export const useResourceUsage = () => {
  return useQuery<IResourceUsage>({
    queryKey: ["resourceUsage"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      const cpu = Math.round(servers.reduce((acc, s) => acc + s.cpuUsage, 0) / servers.length);
      const memory = Math.round(
        servers.reduce((acc, s) => acc + s.memoryUsage, 0) / servers.length
      );
      const storage = Math.round(
        servers.reduce((acc, s) => acc + s.storageUsage, 0) / servers.length
      );
      return { cpu, memory, storage };
    },
  });
};
