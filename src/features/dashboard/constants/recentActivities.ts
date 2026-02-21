import { IActivity } from "../types/IRecentActivities";

export const activities: IActivity[] = [
  {
    id: "1",
    user: "Ali",
    action: "سرور پایگاه داده اصلی ریست شد",
    timestamp: new Date().getTime() - 1000 * 60 * 2,
  },
  {
    id: "2",
    user: "Sara",
    action: "CPU سرور شبکه اصلی افزایش پیدا کرد",
    timestamp: new Date().getTime() - 1000 * 60 * 10,
  },
  {
    id: "3",
    user: "Reza",
    action: "ذخیره‌ساز اصلی پر شد",
    timestamp: new Date().getTime() - 1000 * 60 * 30,
  },
  {
    id: "4",
    user: "Neda",
    action: "سرور پایگاه داده پشتیبان استارت شد",
    timestamp: new Date().getTime() - 1000 * 60 * 60,
  },
  {
    id: "5",
    user: "Hamed",
    action: "شبکه اصلی در حالت خطا قرار گرفت",
    timestamp: new Date().getTime() - 1000 * 60 * 120,
  },
  {
    id: "6",
    user: "Maryam",
    action: "CPU سرور پایگاه داده اصلی بهینه شد",
    timestamp: new Date().getTime() - 1000 * 60 * 180,
  },
];
