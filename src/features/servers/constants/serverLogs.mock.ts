export interface ServerLog {
  id: string;
  serverId: string;
  level: "info" | "warning" | "error";
  message: string;
  timestamp: string;
}

export const serverLogsMock: ServerLog[] = Array.from({ length: 57 }).map((_, i) => ({
  id: String(i + 1),
  serverId: "1",
  level: i % 3 === 0 ? "error" : i % 2 === 0 ? "warning" : "info",
  message: `Log message number ${i + 1}`,
  timestamp: new Date().toISOString(),
}));
