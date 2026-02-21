"use client";

import { useState, FormEvent } from "react";
import { useLogin } from "../hooks/useLogin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export function LoginForm() {
  const { login, isLoading, error } = useLogin();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login({ username, password });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card
        title="پنل مدیریت ابر"
        description="برای ادامه وارد حساب کاربری خود شوید"
        className="w-full max-w-sm"
      >
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label>نام کاربری</Label>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="text-end"
            />
          </div>

          <div className="space-y-2">
            <Label>گذرواژه</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="text-end"
            />
          </div>

          {error && <p className="text-end text-sm text-red-500">{(error as Error).message}</p>}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "در حال ورود..." : "ورود"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
