'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, User, Settings, Languages } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { TranslatorDialog } from '@/components/translator/translator-dialog';
import { useState } from 'react';

export function AppHeader() {
  const { user, logout } = useAuth();
  const [isTranslatorOpen, setIsTranslatorOpen] = useState(false);

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="flex-1" />
        <ThemeSwitcher />
        <Button variant="ghost" size="icon" onClick={() => setIsTranslatorOpen(true)}>
            <Languages className="h-[1.2rem] w-[1.2rem]" />
            <span className="sr-only">مترجم متن</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`https://picsum.photos/seed/${user?.name}/100/100`} alt={user?.name} />
                <AvatarFallback>{userInitial}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.name.toLowerCase().replace(' ', '.')}@cloud.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="ms-2 h-4 w-4" />
              <span>پروفایل</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="ms-2 h-4 w-4" />
              <span>تنظیمات</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              <LogOut className="ms-2 h-4 w-4" />
              <span>خروج</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <TranslatorDialog open={isTranslatorOpen} onOpenChange={setIsTranslatorOpen} />
    </>
  );
}
