"use client";

import { useQuery } from "@tanstack/react-query";
import { activities as mockActivities } from "../constants/recentActivities";
import {IActivity} from "@/features/dashboard/types/IRecentActivities";


export const useRecentActivities = () => {
  return useQuery<IActivity[]>({
    queryKey: ["recentActivities"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      return mockActivities.slice(0, 5);
    },
  });
};
