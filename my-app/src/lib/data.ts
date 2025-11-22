import "server-only";
import { Link } from "./types";
import { unstable_noStore as noStore } from "next/cache";

let links: Link[] = [
  {
    id: "1",
    shortCode: "nextjs",
    originalUrl: "https://nextjs.org",
    clicks: 128,
    lastClicked: new Date("2024-05-20T10:00:00Z"),
    createdAt: new Date("2024-01-15T09:00:00Z"),
  },
  {
    id: "2",
    shortCode: "react",
    originalUrl: "https://react.dev",
    clicks: 72,
    lastClicked: new Date("2024-05-21T11:30:00Z"),
    createdAt: new Date("2024-02-01T14:00:00Z"),
  },
  {
    id: "3",
    shortCode: "tailwind",
    originalUrl: "https://tailwindcss.com",
    clicks: 256,
    lastClicked: new Date("2024-05-22T15:45:00Z"),
    createdAt: new Date("2024-03-10T18:20:00Z"),
  },
];

export async function getLinks(query?: string): Promise<Link[]> {
  noStore();
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (query) {
    return links.filter(
      (link) =>
        link.shortCode.toLowerCase().includes(query.toLowerCase()) ||
        link.originalUrl.toLowerCase().includes(query.toLowerCase())
    );
  }
  return links;
}

export async function getLinkByShortCode(
  shortCode: string
): Promise<Link | undefined> {
  noStore();
  return links.find((link) => link.shortCode === shortCode);
}

export async function createLink(data: {
  originalUrl: string;
  shortCode: string;
}): Promise<Link> {
  const newLink: Link = {
    id: String(Date.now()),
    originalUrl: data.originalUrl,
    shortCode: data.shortCode,
    clicks: 0,
    lastClicked: null,
    createdAt: new Date(),
  };
  links.unshift(newLink);
  return newLink;
}

export async function updateLink(
  shortCode: string,
  data: Partial<Link>
): Promise<Link | undefined> {
  const linkIndex = links.findIndex((link) => link.shortCode === shortCode);
  if (linkIndex !== -1) {
    links[linkIndex] = { ...links[linkIndex], ...data };
    return links[linkIndex];
  }
  return undefined;
}

export async function deleteLink(id: string): Promise<void> {
  links = links.filter((link) => link.id !== id);
}

export async function isShortCodeTaken(shortCode: string): Promise<boolean> {
  return links.some((link) => link.shortCode === shortCode);
}

function generateShortCode(length = 6) {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function generateUniqueShortCode(): Promise<string> {
  let shortCode;
  do {
    shortCode = generateShortCode();
  } while (await isShortCodeTaken(shortCode));
  return shortCode;
}
