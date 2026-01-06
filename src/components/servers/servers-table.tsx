"use client";

import { useState, useTransition } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Server, ServerStatus } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Play, Square, RefreshCw, Search, Loader2 } from 'lucide-react';
import { updateServerStatus } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { ServerDetailsModal } from './server-details-modal';

type ServersTableProps = {
  servers: Server[];
  total: number;
  page: number;
  limit: number;
};

const statusMap: Record<ServerStatus, { label: string; className: string }> = {
  active: { label: 'فعال', className: 'bg-green-500/20 text-green-500 border-green-500/20' },
  inactive: { label: 'غیرفعال', className: 'bg-red-500/20 text-red-500 border-red-500/20' },
  restarting: { label: 'در حال راه‌اندازی', className: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20' },
};

export function ServersTable({ servers, total, page, limit }: ServersTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleAction = (id: string, status: ServerStatus) => {
    startTransition(async () => {
      const result = await updateServerStatus(id, status);
      toast({
        title: result.success ? 'موفقیت‌آمیز' : 'خطا',
        description: result.message,
        variant: result.success ? 'default' : 'destructive',
      });
    });
  };
  
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="جستجوی سرور..."
            className="ps-10"
            onChange={(e) => handleSearch(e.target.value)}
            defaultValue={searchParams.get('query') || ''}
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>نام سرور</TableHead>
              <TableHead>آدرس IP</TableHead>
              <TableHead>وضعیت</TableHead>
              <TableHead>CPU</TableHead>
              <TableHead>Memory</TableHead>
              <TableHead className="text-left">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {servers.length > 0 ? (
              servers.map((server) => (
                <TableRow key={server.id} onClick={() => setSelectedServer(server)} className="cursor-pointer">
                  <TableCell className="font-medium">{server.name}</TableCell>
                  <TableCell>{server.ip}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusMap[server.status].className}>
                      {statusMap[server.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{server.cpuUsage}%</TableCell>
                  <TableCell>{server.memoryUsage}%</TableCell>
                  <TableCell className="text-left">
                    <DropdownMenu onOpenChange={(open) => { if (!open) setSelectedServer(null); }}>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0" disabled={isPending} onClick={(e) => e.stopPropagation()}>
                           {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreHorizontal className="h-4 w-4" />}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedServer(server)}>مشاهده جزئیات</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction(server.id, 'active')} disabled={server.status === 'active'}>
                          <Play className="ms-2 h-4 w-4" />
                          شروع
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction(server.id, 'inactive')} disabled={server.status === 'inactive'}>
                          <Square className="ms-2 h-4 w-4" />
                          توقف
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction(server.id, 'restarting')}>
                          <RefreshCw className="ms-2 h-4 w-4" />
                          ریستارت
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  هیچ سروری یافت نشد.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          صفحه {page} از {totalPages}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(page - 1)}
            disabled={page <= 1}
          >
            قبلی
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(page + 1)}
            disabled={page >= totalPages}
          >
            بعدی
          </Button>
        </div>
      </div>
      {selectedServer && <ServerDetailsModal server={selectedServer} open={!!selectedServer} onOpenChange={() => setSelectedServer(null)} />}
    </div>
  );
}
