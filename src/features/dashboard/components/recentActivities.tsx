"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns-jalali";
import {IActivity} from "@/features/dashboard/types/IRecentActivities";

export function RecentActivities({ initialData }: { initialData: IActivity[] }) {
  return (
    <div className="space-y-4">
      {initialData.map((activity) => (
        <div key={activity.id} className="flex items-center gap-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={`https://picsum.photos/seed/${activity.user}/100/100`} />
            <AvatarFallback>{activity.user.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <p className="text-sm font-medium leading-none">{activity.action}</p>
            <p className="text-sm text-muted-foreground">توسط {activity.user}</p>
          </div>
          <div className="ms-auto text-sm font-medium text-muted-foreground">
            {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
          </div>
        </div>
      ))}
    </div>
  );
}
