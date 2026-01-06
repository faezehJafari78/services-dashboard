"use client";

import { useTransition } from 'react';
import { Resource } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, MinusCircle, Loader2 } from 'lucide-react';
import { updateResourceAllocation } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

const statusMap = {
  ok: { label: 'عادی', className: 'bg-green-500/20 text-green-500 border-green-500/20' },
  warning: { label: 'هشدار', className: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20' },
  error: { label: 'بحرانی', className: 'bg-red-500/20 text-red-500 border-red-500/20' },
};

export function ResourceCards({ resources }: { resources: Resource[] }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  const handleAllocation = (id: string, change: number) => {
    startTransition(async () => {
      const result = await updateResourceAllocation(id, change);
      toast({
        title: result.success ? 'موفقیت‌آمیز' : 'خطا',
        description: result.message,
        variant: result.success ? 'default' : 'destructive',
      });
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {resources.map((resource) => {
        const data = [
          { name: 'Used', value: resource.usage },
          { name: 'Free', value: 100 - resource.usage },
        ];
        const colors = ['hsl(var(--primary))', 'hsl(var(--muted))'];
        return (
          <Card key={resource.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium font-headline">{resource.name}</CardTitle>
              <Badge variant="outline" className={statusMap[resource.status].className}>
                {statusMap[resource.status].label}
              </Badge>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="h-40 w-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data} dataKey="value" innerRadius="60%" outerRadius="80%" stroke="none">
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--background))',
                          borderColor: 'hsl(var(--border))',
                          direction: 'rtl',
                        }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-2xl font-bold">{resource.usage}%</p>
              <p className="text-sm text-muted-foreground">استفاده شده</p>
            </CardContent>
            <CardFooter>
              <div className="flex w-full justify-center gap-2">
                <Button variant="outline" size="sm" onClick={() => handleAllocation(resource.id, 10)} disabled={isPending}>
                  {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusCircle className="ms-2 h-4 w-4" />}
                  تخصیص
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleAllocation(resource.id, -10)} disabled={isPending}>
                   {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MinusCircle className="ms-2 h-4 w-4" />}
                  آزادسازی
                </Button>
              </div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
