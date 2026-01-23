import { getSystemOverview } from '@/lib/mock-api';
import { StatCards } from '@/featuers/dashboard/components/statCards';
import { UsageCharts } from '@/featuers/dashboard/components/usageCharts';
import { RecentActivities } from '@/featuers/dashboard/components/recentActivities';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default async function DashboardPage() {
  const overviewData = await getSystemOverview();

  return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">داشبورد</h1>
          <p className="text-muted-foreground">نمای کلی وضعیت سیستم شما</p>
        </div>

        <StatCards initialData={overviewData.serverStats} />

        <UsageCharts initialData={overviewData.resourceUsage} />

        <Card>
          <CardHeader>
            <CardTitle>فعالیت‌های اخیر</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentActivities initialData={overviewData.recentActivities} />
          </CardContent>
        </Card>
      </div>
  );
}
