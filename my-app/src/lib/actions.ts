"use server";

import { revalidatePath } from "next/cache";
import {
  createLink as dbCreateLink,
  deleteLink as dbDeleteLink,
  generateUniqueShortCode,
  isShortCodeTaken,
} from "./data";
import { createLinkSchema } from "./schema";

export type FormState = {
  message: string;
  type: "success" | "error";
} | null;

export async function createLink(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = createLinkSchema.safeParse({
    originalUrl: formData.get("originalUrl"),
    shortCode: formData.get("shortCode"),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.originalUrl?.[0] || validatedFields.error.flatten().fieldErrors.shortCode?.[0] || "Invalid input.",
      type: "error",
    };
  }
  
  const { originalUrl } = validatedFields.data;
  let { shortCode } = validatedFields.data;

  if (shortCode) {
    const taken = await isShortCodeTaken(shortCode);
    if (taken) {
      return {
        message: "This custom short code is already taken.",
        type: "error",
      };
    }
  } else {
    shortCode = await generateUniqueShortCode();
  }

  try {
    await dbCreateLink({ originalUrl, shortCode });
    revalidatePath("/");
    return {
      message: "Link shortened successfully!",
      type: "success",
    };
  } catch (e) {
    return {
      message: "Failed to create link.",
      type: "error",
    };
  }
}

export async function deleteLink(id: string) {
  try {
    await dbDeleteLink(id);
    revalidatePath("/");
    return { message: "Deleted link" };
  } catch (e) {
    return { message: "Failed to delete link" };
  }
}
