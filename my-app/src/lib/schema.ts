import { z } from "zod";

export const createLinkSchema = z.object({
  originalUrl: z.string().url({ message: "Please enter a valid URL." }),
  shortCode: z
    .string()
    .min(3, { message: "Custom code must be at least 3 characters long." })
    .regex(/^[a-zA-Z0-9_-]+$/, {
      message: "Custom code can only contain letters, numbers, hyphens, and underscores.",
    })
    .optional()
    .or(z.literal("")),
});

export type CreateLinkSchema = z.infer<typeof createLinkSchema>;
