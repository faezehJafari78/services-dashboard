'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';

type UsageData = {
  cpu: number;
  memory: number;
  storage: number;
};

type ChartDataPoint = {
  name: string;
  usage: number;
};

export function UsageCharts({ initialData }: { initialData: UsageData }) {
  const [usage, setUsage] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsage({
        cpu: Math.min(100, Math.max(0, usage.cpu + Math.round(Math.random() * 6 - 3))),
        memory: Math.min(100, Math.max(0, usage.memory + Math.round(Math.random() * 4 - 2))),
        storage: usage.storage, // Storage doesn't change frequently
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [usage]);

  const chartData: ChartDataPoint[] = [
    { name: 'CPU', usage: usage.cpu },
    { name: 'Memory', usage: usage.memory },
    { name: 'Storage', usage: usage.storage },
  ];
  
  const cpuHistory = Array.from({length: 10}, (_, i) => ({
    time: i,
    usage: Math.max(10, usage.cpu - 20 + Math.random() * 40)
  }));


  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>میزان استفاده از منابع</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] w-full">
          <ResponsiveContainer>
            <BarChart data={chartData} layout="vertical" margin={{ right: 30, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} unit="%" />
              <YAxis type="category" dataKey="name" width={60} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                  direction: 'rtl',
                }}
              />
              <Bar dataKey="usage" fill="hsl(var(--primary))" barSize={30} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>تاریخچه بار CPU</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] w-full">
          <ResponsiveContainer>
            <AreaChart data={cpuHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
               <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                  direction: 'rtl',
                }}
              />
              <Area type="monotone" dataKey="usage" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorUsage)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
