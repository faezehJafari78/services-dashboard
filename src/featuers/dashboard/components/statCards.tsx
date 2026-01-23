'use client';

import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Card } from '@/components/ui/new/card';
import { Server, ServerOff, Activity } from 'lucide-react';
import {StatCardsProps} from "@/featuers/dashboard/types/IStatCards";
import {serverStats} from "@/featuers/dashboard/constants/serverStats";

export function StatCards({ initialData }: {initialData:StatCardsProps}) {
  const [stats, setStats] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prevStats) => ({
        active: Math.max(0, prevStats.active + (Math.random() > 0.5 ? 1 : -1)),
        inactive: Math.max(0, prevStats.inactive + (Math.random() > 0.7 ? 1 : -1)),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {serverStats.map((stat)=> (
          <Card key={stat.id} title={stat.title} value={stat.value}/>
      ))}
      {/*<Card>*/}
      {/*  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
      {/*    <CardTitle className="text-sm font-medium">سرورهای فعال</CardTitle>*/}
      {/*    <Server className="h-4 w-4 text-green-500" />*/}
      {/*  </CardHeader>*/}
      {/*  <CardContent>*/}
      {/*    <div className="text-2xl font-bold transition-all">{stats.active}</div>*/}
      {/*    <p className="text-xs text-muted-foreground">تعداد سرورهای در حال اجرا</p>*/}
      {/*  </CardContent>*/}
      {/*</Card>*/}
      {/*<Card>*/}
      {/*  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
      {/*    <CardTitle className="text-sm font-medium">سرورهای غیرفعال</CardTitle>*/}
      {/*    <ServerOff className="h-4 w-4 text-destructive" />*/}
      {/*  </CardHeader>*/}
      {/*  <CardContent>*/}
      {/*    <div className="text-2xl font-bold transition-all">{stats.inactive}</div>*/}
      {/*    <p className="text-xs text-muted-foreground">تعداد سرورهای خاموش</p>*/}
      {/*  </CardContent>*/}
      {/*</Card>*/}
      {/*<Card>*/}
      {/*  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">*/}
      {/*    <CardTitle className="text-sm font-medium">فعالیت کل</CardTitle>*/}
      {/*    <Activity className="h-4 w-4 text-muted-foreground" />*/}
      {/*  </CardHeader>*/}
      {/*  <CardContent>*/}
      {/*    <div className="text-2xl font-bold transition-all">*/}
      {/*      {stats.active + stats.inactive}*/}
      {/*    </div>*/}
      {/*    <p className="text-xs text-muted-foreground">مجموع کل سرورها</p>*/}
      {/*  </CardContent>*/}
      {/*</Card>*/}
    </div>
  );
}
