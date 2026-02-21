"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Resource } from "@/features/resources/types/IResources";

let mockDB: Resource[] = [
  {
    id: "db-main",
    name: "پایگاه داده اصلی",
    type: "database",
    usage: 78,
    capacity: 100,
    status: "warning",
  },
  { id: "net-primary", name: "شبکه اصلی", type: "network", usage: 45, capacity: 100, status: "ok" },
  {
    id: "storage-main",
    name: "ذخیره‌ساز اصلی",
    type: "storage",
    usage: 92,
    capacity: 100,
    status: "error",
  },
  {
    id: "db-replica",
    name: "پایگاه داده پشتیبان",
    type: "database",
    usage: 60,
    capacity: 100,
    status: "ok",
  },
];

export const useResources = () => {
  const queryClient = useQueryClient();

  const query = useQuery<Resource[]>({
    queryKey: ["resources"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      return mockDB;
    },
  });

  const mutation = useMutation({
    mutationFn: async ({ id, change }: { id: string; change: number }) => {
      await new Promise((r) => setTimeout(r, 400));

      mockDB = mockDB.map((resource) => {
        if (resource.id !== id) return resource;

        const newUsage = Math.min(resource.capacity, Math.max(0, resource.usage + change));
        let newStatus: Resource["status"] = "ok";
        if (newUsage > 85) newStatus = "error";
        else if (newUsage > 70) newStatus = "warning";

        return { ...resource, usage: newUsage, status: newStatus };
      });

      return { id };
    },

    onMutate: async ({ id, change }) => {
      await queryClient.cancelQueries({ queryKey: ["resources"] });

      const previous = queryClient.getQueryData<Resource[]>(["resources"]);

      queryClient.setQueryData<Resource[]>(["resources"], (old) =>
        old?.map((item) =>
          item.id === id
            ? {
                ...item,
                usage: Math.min(item.capacity, Math.max(0, item.usage + change)),
                status: (() => {
                  const newUsage = Math.min(item.capacity, Math.max(0, item.usage + change));
                  if (newUsage > 85) return "error";
                  if (newUsage > 70) return "warning";
                  return "ok";
                })(),
              }
            : item
        )
      );

      return { previous };
    },

    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["resources"], context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
    },
  });

  return {
    ...query,
    updateUsage: mutation.mutate,
    updatingId: mutation.variables?.id,
    isUpdating: mutation.isPending,
  };
};
