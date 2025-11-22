import { getLinkByShortCode, updateLink } from "@/lib/data";
import { notFound, redirect } from "next/navigation";

export default async function ShortCodeRedirectPage({
  params,
}: {
  params: { shortCode: string };
}) {
  const { shortCode } = params;
  const link = await getLinkByShortCode(shortCode);

  if (!link) {
    notFound();
  }

  // Fire-and-forget update
  updateLink(shortCode, {
    clicks: link.clicks + 1,
    lastClicked: new Date(),
  });

  redirect(link.originalUrl);
}
