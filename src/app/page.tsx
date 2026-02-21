"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { CLIENT_ROUTS } from "@/constants/clientRouts";

export default function Home() {
  const { replace } = useRouter();

  useEffect(() => {
    replace(CLIENT_ROUTS.DASHBOARD);
  }, []);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      {/*<h2>در حال راه اندازی پنل ...</h2>*/}
      <div className="w-full max-w-sm space-y-4 p-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}
