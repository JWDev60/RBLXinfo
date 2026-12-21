import { z } from "zod";

export const CliArgsSchema = z.object({
  type: z.enum(["group"]), // Expand as needed: ['group', 'user', ...]
  id: z.string().min(1),
});

export type CliArgsSchema = z.infer<typeof CliArgsSchema>;