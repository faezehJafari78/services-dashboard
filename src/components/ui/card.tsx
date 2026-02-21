import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export const Card = ({ className,title,description, children }: CardProps) => {
  return (
    <div className={cn("rounded-lg border bg-card p-6 text-card-foreground shadow-sm", className)}>
      <div className="text-2xl font-semibold leading-none tracking-tight mb-8">{title}</div>
      {description&& <div className="text-sm text-muted-foreground">{description}</div>}
      {children}
    </div>
  );
};






