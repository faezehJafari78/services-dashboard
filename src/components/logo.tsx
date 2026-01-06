import { Cloud } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center bg-primary text-primary-foreground size-12 rounded-lg", className)}>
      <Cloud className="size-6" />
    </div>
  );
}
