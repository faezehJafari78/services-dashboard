"use client";

import { ResourceCardItem } from "./ResourceCardItem";
import { useResources } from "@/features/resources/hooks/useResources";

export function ResourceCards() {
  const { data, updateUsage, updatingId, isUpdating } = useResources();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {data?.map((resource) => (
        <ResourceCardItem
          key={resource.id}
          resource={resource}
          onUpdate={updateUsage}
          isUpdating={isUpdating && updatingId === resource.id}
        />
      ))}
    </div>
  );
}
