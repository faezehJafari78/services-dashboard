"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface Props {
    search: string;
    onSearch: (value: string) => void;
}

export function ServersToolbar({ search, onSearch }: Props) {
    return (
        <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="جستجوی سرور..."
                className="ps-10"
            />
        </div>
    );
}