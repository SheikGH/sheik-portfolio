import { z } from "zod";

/** Safe external URL (http/https only). Used before rendering outbound links. */
export const httpUrlSchema = z
  .string()
  .url()
  .refine((value) => /^https?:\/\//i.test(value), {
    message: "URL must use http or https",
  });

export function isSafeHttpUrl(value: string): boolean {
  return httpUrlSchema.safeParse(value).success;
}
