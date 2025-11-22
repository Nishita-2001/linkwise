import { getLinkByShortCode } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BarChart, Calendar, ExternalLink, Hash, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default async function StatsPage({
  params,
}: {
  params: { shortCode: string };
}) {
  const link = await getLinkByShortCode(params.shortCode);

  if (!link) {
    notFound();
  }

  const getBaseUrl = () => {
    if (process.env.VERCEL_URL) {
      return `https://${process.env.VERCEL_URL}`;
    }
    return "http://localhost:9002";
  };
  const shortUrl = `${getBaseUrl()}/${link.shortCode}`;

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="mx-auto grid max-w-5xl flex-1 auto-rows-max gap-4 py-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="h-7 w-7" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
              </Link>
            </Button>
            <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
              Link Statistics
            </h1>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Clicks
                </CardTitle>
                <BarChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{link.clicks}</div>
                <p className="text-xs text-muted-foreground">
                  Total number of clicks on this link.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Last Clicked
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatDate(link.lastClicked)}
                </div>
                <p className="text-xs text-muted-foreground">
                  The last time this link was accessed.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Date Created
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatDate(link.createdAt)}
                </div>
                <p className="text-xs text-muted-foreground">
                  The date this link was created.
                </p>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Link Details</CardTitle>
              <CardDescription>
                Detailed information about your shortened link.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Hash className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-none">
                    Short Code
                  </p>
                  <p className="text-sm text-muted-foreground font-mono">
                    {link.shortCode}
                  </p>
                </div>
              </div>
               <div className="flex items-center gap-4">
                <LinkIcon className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-none">
                    Short URL
                  </p>
                  <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline truncate">{shortUrl}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <ExternalLink className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-none">
                    Original URL
                  </p>
                  <a
                    href={link.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline truncate"
                  >
                    {link.originalUrl}
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
