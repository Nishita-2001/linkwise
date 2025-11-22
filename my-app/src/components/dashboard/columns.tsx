"use client";

import { ColumnDef } from "@tanstack/react-table";
import {
  ArrowUpDown,
  BarChart,
  Copy,
  ExternalLink,
  MoreHorizontal,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link as LinkType } from "@/lib/types";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteLink } from "@/lib/actions";
import { useState, useTransition } from "react";

const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:9002";
};

export const columns: ColumnDef<LinkType>[] = [
  {
    accessorKey: "shortCode",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Short Link
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const { toast } = useToast();
      const shortUrl = `${getBaseUrl()}/${row.original.shortCode}`;
      
      const copyToClipboard = () => {
        navigator.clipboard.writeText(shortUrl);
        toast({
          title: "Copied to clipboard!",
          description: shortUrl,
        });
      };

      return (
        <div className="flex items-center gap-2">
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            {shortUrl.replace(/^https?:\/\//, '')}
          </a>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={copyToClipboard}>
            <Copy className="h-4 w-4" />
            <span className="sr-only">Copy</span>
          </Button>
        </div>
      );
    },
  },
  {
    accessorKey: "originalUrl",
    header: "Original URL",
    cell: ({ row }) => (
      <a
        href={row.original.originalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex max-w-xs items-center gap-2 truncate hover:underline"
      >
        <span className="truncate">{row.original.originalUrl}</span>
        <ExternalLink className="h-4 w-4 flex-shrink-0" />
      </a>
    ),
  },
  {
    accessorKey: "clicks",
    header: ({ column }) => (
      <div className="text-center">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Clicks
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center font-medium">{row.original.clicks}</div>
    ),
  },
  {
    accessorKey: "lastClicked",
    header: ({ column }) => (
      <div className="text-right">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Last Clicked
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right">{formatDate(row.original.lastClicked)}</div>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const link = row.original;
      const { toast } = useToast();
      const [isPending, startTransition] = useTransition();

      const handleDelete = () => {
        startTransition(async () => {
          const result = await deleteLink(link.id);
          if (result?.message) {
            toast({
              title: "Success",
              description: "Link deleted successfully.",
            });
          } else {
             toast({
              title: "Error",
              description: "Failed to delete link.",
              variant: "destructive",
            });
          }
        });
      };
      
      return (
        <AlertDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/stats/${link.shortCode}`} className="flex items-center gap-2 cursor-pointer">
                  <BarChart className="h-4 w-4" />
                  View Stats
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <AlertDialogTrigger asChild>
                <DropdownMenuItem className="flex items-center gap-2 text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                link and its data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={isPending}
              >
                {isPending ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      );
    },
  },
];
