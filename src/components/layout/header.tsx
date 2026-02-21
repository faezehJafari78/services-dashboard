"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { LogOut } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { useLogout } from "@/features/auth/hooks/useLogout";

export function AppHeader() {
  const { logout } = useLogout();

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="flex-1" />
        <ThemeSwitcher />
        <div className="cursor-pointer" onClick={logout}>
          <LogOut className="ms-2 h-4 w-4" />
        </div>
      </header>
    </>
  );
}
