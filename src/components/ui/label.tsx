"use client";

import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);

interface LabelProps extends VariantProps<typeof labelVariants> {
  className?: string;
  children: React.ReactNode;
  htmlFor?: string;
}

export const Label = ({ className, children, htmlFor }: LabelProps) => {
  return (
    <LabelPrimitive.Root className={cn(labelVariants(), className)} htmlFor={htmlFor}>
      {children}
    </LabelPrimitive.Root>
  );
};
