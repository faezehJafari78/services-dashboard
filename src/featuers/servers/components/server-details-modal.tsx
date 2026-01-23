"use client";

import { useState, useEffect } from 'react';
import { Server, ServerLog } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { getServerLogs } from '@/lib/mock-api';
import { format } from 'date-fns-jalali';

type ServerDetailsModalProps = {
  server: Server;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ServerDetailsModal({ server, open, onOpenChange }: ServerDetailsModalProps) {
  const [logs, setLogs] = useState<ServerLog[]>([]);
  const [logPage, setLogPage] = useState(1);
  const [logTotal, setLogTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const logLimit = 5;

  useEffect(() => {
    if (open) {
      setLoading(true);
      getServerLogs(server.id, logPage, logLimit).then(data => {
        setLogs(data.logs);
        setLogTotal(data.total);
        setLoading(false);
      });
    }
  }, [server.id, open, logPage]);
  
  const totalLogPages = Math.ceil(logTotal / logLimit);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{server.name}</DialogTitle>
          <DialogDescription>{server.ip}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right">CPU</span>
            <div className="col-span-3">
              <Progress value={server.cpuUsage} />
              <span className="text-sm text-muted-foreground">{server.cpuUsage}%</span>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right">Memory</span>
            <div className="col-span-3">
              <Progress value={server.memoryUsage} />
              <span className="text-sm text-muted-foreground">{server.memoryUsage}%</span>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right">Storage</span>
            <div className="col-span-3">
              <Progress value={server.storageUsage} />
              <span className="text-sm text-muted-foreground">{server.storageUsage}%</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-2 font-semibold">لاگ‌های سرور</h3>
          <div className="space-y-2 rounded-md border p-2 h-64 overflow-y-auto">
            {loading ? (
              <div className="space-y-2 p-2">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-6 w-full" />
              </div>
            ) : logs.length > 0 ? (
              logs.map(log => (
                <div key={log.id} className="text-xs font-mono bg-muted p-2 rounded-sm">
                  <span className="text-muted-foreground">[{format(new Date(log.timestamp), 'yyyy/MM/dd HH:mm:ss')}]</span> {log.message}
                </div>
              ))
            ) : (
              <p className="text-center text-sm text-muted-foreground p-4">لاگی برای نمایش وجود ندارد.</p>
            )}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-muted-foreground">صفحه {logPage} از {totalLogPages}</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setLogPage(p => p - 1)} disabled={logPage <= 1}>قبلی</Button>
              <Button variant="outline" size="sm" onClick={() => setLogPage(p => p + 1)} disabled={logPage >= totalLogPages}>بعدی</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
