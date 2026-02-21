"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { serverMockData } from "../constants/server.mock";
import { Server, ServerStatus } from "../types/IServerTable";

let mockDB = [...serverMockData];

export const useServers = () => {
  const queryClient = useQueryClient();

  const query = useQuery<Server[]>({
    queryKey: ["servers"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      return mockDB;
    },
  });

  const mutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ServerStatus }) => {
      await new Promise((r) => setTimeout(r, 500));

      mockDB = mockDB.map((server) => (server.id === id ? { ...server, status } : server));

      return true;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["servers"] });
    },
  });

  return {
    ...query,
    updateStatus: mutation.mutate,
    isUpdating: mutation.isPending,
  };
};
