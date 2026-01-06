import { getSystemOverview } from '@/lib/mock-api';
import { StatCards } from '@/components/dashboard/stat-cards';
import { UsageCharts } from '@/components/dashboard/usage-charts';
import { RecentActivities } from '@/components/dashboard/recent-activities';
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
