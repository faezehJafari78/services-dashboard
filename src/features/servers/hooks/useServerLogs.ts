"use client";

import { useQuery } from "@tanstack/react-query";
import { serverLogsMock, ServerLog } from "../constants/serverLogs.mock";
import {IServerLog} from "@/features/servers/types/IServerLog";

export const useServerLogs = ({ serverId, page, limit }: IServerLog) => {
  return useQuery<{
    logs: ServerLog[];
    total: number;
  }>({
    queryKey: ["serverLogs", serverId, page],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));

      const filtered = serverLogsMock.filter((log) => log.serverId === serverId);

      const start = (page - 1) * limit;
      const end = start + limit;

      return {
        logs: filtered.slice(start, end),
        total: filtered.length,
      };
    },
  });
};
