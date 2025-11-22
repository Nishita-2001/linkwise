import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Header } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          404 - Not Found
        </h1>
        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
          Oops! The link you are looking for might have been moved, deleted, or
          it never existed.
        </p>
        <Button asChild>
          <Link href="/">Return to Dashboard</Link>
        </Button>
      </main>
    </>
  );
}
