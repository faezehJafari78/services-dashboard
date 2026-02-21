import { ServerStatus } from "../types/IServerTable";

export const statusMap: Record<ServerStatus, { label: string; className: string }> = {
  active: { label: "فعال", className: "bg-green-500/20 text-green-500 border-green-500/20" },
  inactive: { label: "غیرفعال", className: "bg-red-500/20 text-red-500 border-red-500/20" },
  restarting: {
    label: "در حال راه‌اندازی",
    className: "bg-yellow-500/20 text-yellow-500 border-yellow-500/20",
  },
};
