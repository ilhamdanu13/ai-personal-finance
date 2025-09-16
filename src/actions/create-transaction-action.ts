"use server";

import prisma from "@/lib/prisma";
import { decrypt } from "@/lib/session";
import { transactionSchema } from "@/lib/transactionValidation";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default async function createTransaction(
  prevState: unknown,
  formData: FormData
) {
  try {
    const raw = {
      type: formData.get("type"),
      category: formData.get("category"),
      amount: parseFloat(formData.get("amount") as string),
      date: formData.get("date"),
      note: formData.get("note"),
    };
    const parsed = transactionSchema.safeParse(raw);

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.errors[0].message,
      };
    }

    const cookie = (await cookies()).get("session")?.value;
    const session = await decrypt(cookie);

    const { type, category, amount, date, note } = parsed.data;
    console.log(session?.userId);

    const transaction = await prisma.transaction.create({
      data: {
        type,
        category,
        amount,
        date: new Date(date),
        note,
        user: {
          connect: { id: session?.userId as string },
        },
      },
    });

    return {
      success: true,
      message: "Transaction created successfully",
      transaction,
    };
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
