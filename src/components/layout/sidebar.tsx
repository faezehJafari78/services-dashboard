'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Separator } from '@/components/ui/separator';
import { LayoutDashboard, Server, HardDrive, LifeBuoy, Settings } from 'lucide-react';
import {CLIENT_ROUTS} from "@/constants/clientRouts";

const menuItems = [
  { href: CLIENT_ROUTS.DASHBOARD, label: 'داشبورد', icon: LayoutDashboard },
  { href: CLIENT_ROUTS.SERVERS, label: 'سرورها', icon: Server },
  { href: CLIENT_ROUTS.RESOURCES, label: 'منابع', icon: HardDrive },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar side="right">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="size-8" />
          <h2 className="font-headline text-lg font-semibold text-sidebar-primary">پنل مدیریت ابر</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: "left" }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
