export const servers = [
  { id: "s1", title: "سرور ۱", status: "active", cpuUsage: 45, memoryUsage: 60, storageUsage: 70 ,value: "23"},
  { id: "s2", title: "سرور ۲", status: "inactive", cpuUsage: 30, memoryUsage: 40, storageUsage: 50 ,value: "23"},
  { id: "s3", title: "سرور ۳", status: "active", cpuUsage: 55, memoryUsage: 50, storageUsage: 60,value: "23" },
];

export const resources = {
  cpu: Math.round(servers.reduce((acc, s) => acc + s.cpuUsage, 0) / servers.length),
  memory: Math.round(servers.reduce((acc, s) => acc + s.memoryUsage, 0) / servers.length),
  storage: Math.round(servers.reduce((acc, s) => acc + s.storageUsage, 0) / servers.length),
};

