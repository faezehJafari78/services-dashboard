import { ServersTable } from "@/features/servers/components/serversTable";

export default async function ServersPage() {


  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">مدیریت سرورها</h1>
        <p className="text-muted-foreground">سرورهای خود را مشاهده و مدیریت کنید.</p>
      </div>
       <ServersTable />
    </div>
  );
}
