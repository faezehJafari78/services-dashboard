"use client";

import React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

// DropdownMenuSubTrigger
interface DropdownMenuSubTriggerProps {
  className?: string;
  children: React.ReactNode;
  inset?: boolean;
}

export const DropdownMenuSubTrigger = ({
  className,
  children,
  inset,
}: DropdownMenuSubTriggerProps) => {
  return (
    <DropdownMenuPrimitive.SubTrigger
      className={cn(
        "flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className
      )}
    >
      {children}
      <ChevronRight className="ml-auto" />
    </DropdownMenuPrimitive.SubTrigger>
  );
};

// DropdownMenuSubContent
interface DropdownMenuSubContentProps {
  className?: string;
  children: React.ReactNode;
}

export const DropdownMenuSubContent = ({ className, children }: DropdownMenuSubContentProps) => {
  return (
    <DropdownMenuPrimitive.SubContent
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
    >
      {children}
    </DropdownMenuPrimitive.SubContent>
  );
};

// DropdownMenuContent
interface DropdownMenuContentProps {
  className?: string;
  children: React.ReactNode;
  sideOffset?: number;
}

export const DropdownMenuContent = ({
  className,
  children,
  sideOffset = 4,
}: DropdownMenuContentProps) => {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
};

// DropdownMenuItem - اصلاح شده
interface DropdownMenuItemProps {
  className?: string;
  children: React.ReactNode;
  inset?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>; // تغییر نوع به MouseEventHandler
}

export const DropdownMenuItem = ({
  className,
  children,
  inset,
  disabled,
  onClick,
}: DropdownMenuItemProps) => {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </DropdownMenuPrimitive.Item>
  );
};

// DropdownMenuCheckboxItem
interface DropdownMenuCheckboxItemProps {
  className?: string;
  children: React.ReactNode;
  checked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const DropdownMenuCheckboxItem = ({
  className,
  children,
  checked,
  disabled,
  onCheckedChange,
}: DropdownMenuCheckboxItemProps) => {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      checked={checked}
      disabled={disabled}
      onCheckedChange={onCheckedChange}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Check className="h-4 w-4" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
};

// DropdownMenuRadioItem
interface DropdownMenuRadioItemProps {
  className?: string;
  children: React.ReactNode;
  value: string;
  disabled?: boolean;
}

export const DropdownMenuRadioItem = ({
  className,
  children,
  value,
  disabled,
}: DropdownMenuRadioItemProps) => {
  return (
    <DropdownMenuPrimitive.RadioItem
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      value={value}
      disabled={disabled}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Circle className="h-2 w-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
};

// DropdownMenuLabel
interface DropdownMenuLabelProps {
  className?: string;
  children: React.ReactNode;
  inset?: boolean;
}

export const DropdownMenuLabel = ({ className, children, inset }: DropdownMenuLabelProps) => {
  return (
    <DropdownMenuPrimitive.Label
      className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)}
    >
      {children}
    </DropdownMenuPrimitive.Label>
  );
};

// DropdownMenuSeparator
interface DropdownMenuSeparatorProps {
  className?: string;
}

export const DropdownMenuSeparator = ({ className }: DropdownMenuSeparatorProps) => {
  return <DropdownMenuPrimitive.Separator className={cn("-mx-1 my-1 h-px bg-muted", className)} />;
};

// DropdownMenuShortcut
interface DropdownMenuShortcutProps {
  className?: string;
  children: React.ReactNode;
}

export const DropdownMenuShortcut = ({ className, children }: DropdownMenuShortcutProps) => {
  return (
    <span className={cn("ml-auto text-xs tracking-widest opacity-60", className)}>{children}</span>
  );
};
