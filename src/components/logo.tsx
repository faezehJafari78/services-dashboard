import { Cloud } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex size-12 items-center justify-center rounded-lg bg-accent text-accent-foreground",
        className
      )}
    >
      <Cloud className="size-6" />
    </div>
  );
}
