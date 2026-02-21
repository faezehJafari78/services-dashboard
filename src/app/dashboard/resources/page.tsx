import { ResourceCards } from "@/features/resources/components/resourceCards";

export default async function ResourcesPage() {

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">مدیریت منابع</h1>
        <p className="text-muted-foreground">منابع سیستم خود را نظارت و مدیریت کنید.</p>
      </div>

      <ResourceCards />
    </div>
  );
}
