import { getServers } from '@/lib/mock-api';
import { ServersTable } from '@/featuers/servers/components/serversTable';

export default async function ServersPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams.query === 'string' ? searchParams.query : '';
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const limit = typeof searchParams.limit === 'string' ? Number(searchParams.limit) : 5;

  const { data: servers, total } = await getServers({ query, page, limit });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">مدیریت سرورها</h1>
        <p className="text-muted-foreground">سرورهای خود را مشاهده و مدیریت کنید.</p>
      </div>
      <ServersTable servers={servers} total={total} page={page} limit={limit} />
    </div>
  );
}
