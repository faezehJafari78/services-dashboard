"use client";

import { StatCardsProps } from "@/features/dashboard/types/IStatCards";
import { Server } from "lucide-react";
import { Card } from "@/components/ui/card";

export function StatCards({ initialData }: { initialData: StatCardsProps[] }) {

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {initialData?.map((stat) => (
        <Card key={stat.id} className="py-0">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="text-sm font-medium leading-none tracking-tight">{stat.title}</div>
            <Server className="h-4 w-4 text-green-500" />
          </div>
          <div className="flex items-center p-6 pt-0">
            <div className="text-2xl font-bold transition-all">{stat.value}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
