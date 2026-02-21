"use client";

import { Resource } from "@/features/resources/types/IResources";
import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Minus } from "lucide-react";
import { statusMap } from "@/features/resources/constants/resourceStatusMap";

interface Props {
  resource: Resource;
  onUpdate: (payload: { id: string; change: number }) => void;
  isUpdating?: boolean;
}

export function ResourceCardItem({ resource, onUpdate, isUpdating = false }: Props) {
  const chartData = [
    { name: "Used", value: resource.usage },
    { name: "Free", value: resource.capacity - resource.usage },
  ];

  return (
    <Card title={resource.name}>
      <Badge variant="outline" className={statusMap[resource.status].className}>
        {statusMap[resource.status].label}
      </Badge>

      <div className="mt-4 flex flex-col items-center">
        <div className="h-36 w-36">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                innerRadius="60%"
                outerRadius="80%"
                stroke="none"
              >
                <Cell fill="hsl(var(--primary))" />
                <Cell fill="hsl(var(--muted))" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-2 text-2xl font-bold">{resource.usage}%</p>
        <p className="text-sm text-muted-foreground">استفاده شده</p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <Button
          size="icon"
          variant="outline"
          disabled={isUpdating}
          onClick={() => onUpdate({ id: resource.id, change: -10 })}
        >
          {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Minus />}
        </Button>

        <Button
          size="icon"
          variant="outline"
          disabled={isUpdating}
          onClick={() => onUpdate({ id: resource.id, change: 10 })}
        >
          {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus />}
        </Button>
      </div>
    </Card>
  );
}
