"use client";

import { useMutation } from "@tanstack/react-query";
import { mockUsers } from "../constants/mockUsers";
import { useRouter } from "next/navigation";

interface LoginPayload {
  username: string;
  password: string;
}

interface LoginResult {
  id: string;
  name: string;
}

export const useLogin = () => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async ({ username, password }: LoginPayload) => {
      await new Promise((r) => setTimeout(r, 500));

      const user = mockUsers.find((u) => u.username === username && u.password === password);

      if (!user) {
        throw new Error("نام کاربری یا رمز اشتباه است");
      }

      document.cookie = `auth_token=mock-token-${user.id}; path=/; max-age=3600;`;

      return { id: user.id, name: user.name } as LoginResult;
    },

    onSuccess: () => {
      router.push("/dashboard");
    },
  });

  return {
    login: mutation.mutate,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
};
