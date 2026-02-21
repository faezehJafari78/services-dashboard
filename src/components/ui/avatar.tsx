"use client";

import React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

interface AvatarProps {
  className?: string;
  children: React.ReactNode;
}

export const Avatar = ({ className, children }: AvatarProps) => {
  return (
    <AvatarPrimitive.Root
      className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)}
    >
      {children}
    </AvatarPrimitive.Root>
  );
};

interface AvatarImageProps {
  className?: string;
  src?: string;
  alt?: string;
}

export const AvatarImage = ({ className, src, alt }: AvatarImageProps) => {
  return (
    <AvatarPrimitive.Image
      className={cn("aspect-square h-full w-full", className)}
      src={src}
      alt={alt}
    />
  );
};

interface AvatarFallbackProps {
  className?: string;
  children: React.ReactNode;
}

export const AvatarFallback = ({ className, children }: AvatarFallbackProps) => {
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted",
        className
      )}
    >
      {children}
    </AvatarPrimitive.Fallback>
  );
};
