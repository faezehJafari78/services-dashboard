"use client";

import { StatCards } from "@/features/dashboard/components/statCards";
import { UsageCharts } from "@/features/dashboard/components/usageCharts";
import { RecentActivities } from "@/features/dashboard/components/recentActivities";
import { Card } from "@/components/ui/card";
import { useResourceUsage } from "@/features/dashboard/hooks/useResourceUsage";
import { useServerStats } from "@/features/dashboard/hooks/useServerStats";
import { useRecentActivities } from "@/features/dashboard/hooks/useRecentActivities";

export default function DashboardPage() {
  const { data: serverStats, isLoading: loadingStats } = useServerStats();
  const { data: resourceUsage, isLoading: loadingResources } = useResourceUsage();
  const { data: recentActivities, isLoading: loadingActivities } = useRecentActivities();

  if (loadingStats || loadingResources || loadingActivities) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">داشبورد</h1>
        <p className="text-muted-foreground">نمای کلی وضعیت سیستم شما</p>
      </div>

      {serverStats && <StatCards initialData={serverStats} />}
      {resourceUsage && <UsageCharts initialData={resourceUsage} />}

      <Card title="فعالیت‌های اخیر">
        {recentActivities && <RecentActivities initialData={recentActivities} />}
      </Card>
    </div>
  );
}
