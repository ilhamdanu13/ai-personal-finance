// lib/validation.ts
import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  category: z.string().trim(),
  amount: z.number().min(0.01, { message: "Amount must be greater than 0" }),
  date: z.string(),
  note: z.string().optional(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
