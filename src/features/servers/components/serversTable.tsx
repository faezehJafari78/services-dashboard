"use client";

import { useState, useMemo } from "react";
import { useServers } from "../hooks/useServers";
import { ServerStatus } from "../types/IServerTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import {CLIENT_ROUTS} from "@/constants/clientRouts";

export function ServersTable() {
  const { data: servers = [], updateStatus, isUpdating } = useServers();

  const router = useRouter();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredServers = useMemo(() => {
    return servers.filter((server) => {
      const matchesName = server.name.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === "all" ? true : server.status === statusFilter;

      return matchesName && matchesStatus;
    });
  }, [servers, search, statusFilter]);

  const statusColor: Record<ServerStatus, string> = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-red-100 text-red-700",
    restarting: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <Input
          placeholder="جستجو بر اساس نام سرور..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="md:w-1/3"
        />

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="md:w-48">
            <SelectValue placeholder="فیلتر وضعیت" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه</SelectItem>
            <SelectItem value="active">فعال</SelectItem>
            <SelectItem value="inactive">غیرفعال</SelectItem>
            <SelectItem value="restarting">در حال ریستارت</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-right">نام سرور</th>
              <th className="p-3 text-right">IP</th>
              <th className="p-3 text-right">وضعیت</th>
              <th className="p-3 text-right">CPU</th>
              <th className="p-3 text-right">Memory</th>
              <th className="p-3 text-right">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {filteredServers.map((server) => (
              <tr key={server.id} className="border-t transition hover:bg-muted/30">
                <td className="p-3 font-medium">{server.name}</td>
                <td className="p-3">{server.ip}</td>
                <td className="p-3">
                  <Badge className={statusColor[server.status]}>{server.status}</Badge>
                </td>
                <td className="p-3">{server.cpuUsage}%</td>
                <td className="p-3">{server.memoryUsage}%</td>
                <td className="space-x-2 space-x-reverse p-3">
                  <Button
                    size="sm"
                    disabled={server.status === "active" || isUpdating}
                    onClick={() => updateStatus({ id: server.id, status: "active" })}
                  >
                    شروع
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={server.status === "inactive" || isUpdating}
                    onClick={() => updateStatus({ id: server.id, status: "inactive" })}
                  >
                    توقف
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={isUpdating}
                    onClick={() => updateStatus({ id: server.id, status: "restarting" })}
                  >
                    شروع مجدد
                  </Button>
                  <Button
                      size="sm"
                      variant="outline"
                      onClick={() => router.push(`${CLIENT_ROUTS.SERVERS}/${server.id}`)}
                  >
                    جزئیات
                  </Button>
                </td>
              </tr>
            ))}

            {filteredServers.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-muted-foreground">
                  هیچ سروری یافت نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
