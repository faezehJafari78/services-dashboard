"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { useServerLogs } from "@/features/servers/hooks/useServerLogs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {LogLevel} from "@/features/servers/types/IServerLog";

export default function ServerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading } = useServerLogs({
    serverId: id,
    page,
    limit,
  });

  const totalPages = data ? Math.ceil(data.total / limit) : 1;

  const levelColor : Record<LogLevel, string> = {
    info: "bg-blue-100 text-blue-700",
    warning: "bg-yellow-100 text-yellow-700",
    error: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-xl font-bold">جزئیات سرور #{id}</h1>

      <div className="rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-right">سطح</th>
              <th className="p-3 text-right">پیام</th>
              <th className="p-3 text-right">زمان</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={3} className="p-6 text-center">
                  در حال بارگذاری...
                </td>
              </tr>
            ) : (
              data?.logs.map((log) => (
                <tr key={log.id} className="border-t">
                  <td className="p-3">
                    <Badge className={levelColor[log.level]}>{log.level}</Badge>
                  </td>
                  <td className="p-3">{log.message}</td>
                  <td className="p-3">{new Date(log.timestamp).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <span>
          صفحه {page} از {totalPages}
        </span>

        <div className="space-x-2 space-x-reverse">
          <Button
            size="sm"
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            قبلی
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            بعدی
          </Button>
        </div>
      </div>
    </div>
  );
}
