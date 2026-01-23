import { getResources } from "@/lib/mock-api";
import { ResourceCards } from "@/featuers/resources/components/resourceCards";

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">مدیریت منابع</h1>
        <p className="text-muted-foreground">منابع سیستم خود را نظارت و مدیریت کنید.</p>
      </div>

      <ResourceCards resources={resources} />
    </div>
  );
}
