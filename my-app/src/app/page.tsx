import { getLinks } from "@/lib/data";
import { columns } from "@/components/dashboard/columns";
import { DataTable } from "@/components/dashboard/data-table";
import { Header } from "@/components/header";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q || "";
  const links = await getLinks(query);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="container mx-auto py-10">
          <DataTable columns={columns} data={links} />
        </div>
      </main>
    </div>
  );
}
