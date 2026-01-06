import { Server, ServerLog, Resource, SystemOverview, SystemActivity, ServerStatus, ResourceType } from './types';

const MOCK_DELAY_MIN = 300;
const MOCK_DELAY_MAX = 1200;

const servers: Server[] = [
  { id: 'server-01', name: 'سرور اصلی تهران', ip: '192.168.1.1', status: 'active', cpuUsage: 68, memoryUsage: 55, storageUsage: 40 },
  { id: 'server-02', name: 'سرور پشتیبان شیراز', ip: '192.168.1.2', status: 'active', cpuUsage: 45, memoryUsage: 62, storageUsage: 75 },
  { id: 'server-03', name: 'سرور توسعه اصفهان', ip: '192.168.1.3', status: 'inactive', cpuUsage: 10, memoryUsage: 15, storageUsage: 20 },
  { id: 'server-04', name: 'سرور دیتابیس تبریز', ip: '192.168.1.4', status: 'active', cpuUsage: 85, memoryUsage: 70, storageUsage: 60 },
  { id: 'server-05', name: 'سرور کش مشهد', ip: '192.168.1.5', status: 'restarting', cpuUsage: 95, memoryUsage: 90, storageUsage: 50 },
  { id: 'server-06', name: 'سرور وب اهواز', ip: '192.168.1.6', status: 'active', cpuUsage: 30, memoryUsage: 40, storageUsage: 35 },
];

const resources: Resource[] = [
  { id: 'db-main', name: 'پایگاه داده اصلی', type: 'database', usage: 78, capacity: 100, status: 'warning' },
  { id: 'net-primary', name: 'شبکه اصلی', type: 'network', usage: 45, capacity: 1000, status: 'ok' },
  { id: 'storage-main', name: 'ذخیره‌ساز اصلی', type: 'storage', usage: 92, capacity: 2048, status: 'error' },
  { id: 'db-replica', name: 'پایگاه داده پشتیبان', type: 'database', usage: 60, capacity: 100, status: 'ok' },
];

const activities: SystemActivity[] = [
    { id: 'act-1', timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(), user: 'ادمین', action: 'سرور اصلی تهران را ریستارت کرد.' },
    { id: 'act-2', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), user: 'کاربر سیستم', action: 'فضای ذخیره‌سازی جدیدی تخصیص داد.' },
    { id: 'act-3', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), user: 'ادمین', action: 'سرور پشتیبان شیراز را متوقف کرد.' },
    { id: 'act-4', timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), user: 'علی حسینی', action: 'به سیستم وارد شد.' },
];

const serverLogs: Record<string, ServerLog[]> = {
    'server-01': Array.from({ length: 50 }, (_, i) => ({ id: `log-s1-${i}`, timestamp: new Date(Date.now() - i * 2 * 60 * 1000).toISOString(), message: `[INFO] System check passed - Entry ${i + 1}` })),
    'server-02': Array.from({ length: 50 }, (_, i) => ({ id: `log-s2-${i}`, timestamp: new Date(Date.now() - i * 3 * 60 * 1000).toISOString(), message: `[WARN] High memory usage detected - Entry ${i + 1}` })),
    // Add more logs for other servers as needed
};


const simulateApi = <T>(data: T, errorRate = 0.0): Promise<T> => {
    return new Promise((resolve, reject) => {
        const delay = Math.random() * (MOCK_DELAY_MAX - MOCK_DELAY_MIN) + MOCK_DELAY_MIN;
        setTimeout(() => {
            if (Math.random() < errorRate) {
                reject(new Error('خطای شبیه‌سازی شده در شبکه'));
            } else {
                resolve(JSON.parse(JSON.stringify(data)));
            }
        }, delay);
    });
};

export const getSystemOverview = async (): Promise<SystemOverview> => {
    const data: SystemOverview = {
        serverStats: {
            active: servers.filter(s => s.status === 'active').length,
            inactive: servers.filter(s => s.status === 'inactive').length,
        },
        resourceUsage: {
            cpu: Math.round(servers.reduce((acc, s) => acc + s.cpuUsage, 0) / servers.length),
            memory: Math.round(servers.reduce((acc, s) => acc + s.memoryUsage, 0) / servers.length),
            storage: Math.round(servers.reduce((acc, s) => acc + s.storageUsage, 0) / servers.length),
        },
        recentActivities: activities.slice(0, 5),
    };
    return simulateApi(data);
};

export const getServers = async (params: { query?: string; page?: number; limit?: number }): Promise<{ data: Server[], total: number }> => {
    const { query = '', page = 1, limit = 10 } = params;
    let filteredServers = servers.filter(server =>
        server.name.toLowerCase().includes(query.toLowerCase()) ||
        server.ip.includes(query)
    );

    const total = filteredServers.length;
    const paginatedServers = filteredServers.slice((page - 1) * limit, page * limit);

    return simulateApi({ data: paginatedServers, total });
};

export const getServerDetails = async (id: string): Promise<Server | undefined> => {
    const server = servers.find(s => s.id === id);
    return simulateApi(server);
};

export const getServerLogs = async (id: string, page = 1, limit = 10): Promise<{ logs: ServerLog[], total: number }> => {
    const logs = serverLogs[id] || [];
    const total = logs.length;
    const paginatedLogs = logs.slice((page - 1) * limit, page * limit);
    return simulateApi({ logs: paginatedLogs, total });
};


export const updateServerStatus = async (id: string, status: ServerStatus): Promise<Server> => {
    const serverIndex = servers.findIndex(s => s.id === id);
    if (serverIndex === -1) {
        return Promise.reject(new Error('سرور یافت نشد.'));
    }
    
    servers[serverIndex].status = status;
    return simulateApi(servers[serverIndex]);
};

export const getResources = async (): Promise<Resource[]> => {
    return simulateApi(resources);
};

export const updateResourceAllocation = async (id: string, change: number): Promise<Resource> => {
    const resourceIndex = resources.findIndex(r => r.id === id);
    if (resourceIndex === -1) {
        return Promise.reject(new Error('منبع یافت نشد.'));
    }
    
    let newUsage = resources[resourceIndex].usage + change;
    newUsage = Math.max(0, Math.min(newUsage, 100)); // Assuming usage is a percentage for simplicity
    
    resources[resourceIndex].usage = newUsage;
    
    if (newUsage > 90) {
        resources[resourceIndex].status = 'error';
    } else if (newUsage > 75) {
        resources[resourceIndex].status = 'warning';
    } else {
        resources[resourceIndex].status = 'ok';
    }

    return simulateApi(resources[resourceIndex]);
};
