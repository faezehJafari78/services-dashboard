"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';
import {CLIENT_ROUTS} from "@/constants/clientRouts";

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace(CLIENT_ROUTS.DASHBOARD);
      } else {
        router.replace(CLIENT_ROUTS.LOGIN);
      }
    }
  }, [isAuthenticated, isLoading, router]);

  return (
    <div className="flex flex-col h-screen w-full items-center justify-center">
      {/*<h2>در حال راه اندازی پنل ...</h2>*/}
      <div className="w-full max-w-sm space-y-4 p-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}
