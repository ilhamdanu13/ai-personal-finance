"use server";

import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function getTransactions() {
  try {
    const allTransactions = await prisma.transaction.findMany({
      where: {
        userId: "6ff829f8-69db-4295-84a5-31b11d982169",
      },
      orderBy: {
        date: "desc",
      },
    });

    return { success: true, transactions: allTransactions };
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
