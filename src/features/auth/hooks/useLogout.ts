"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";

export const useLogout = () => {
  const router = useRouter();

  const logout = useCallback(() => {
    document.cookie = "auth_token=; path=/; max-age=0";

    router.push("/login");
  }, [router]);

  return { logout };
};
