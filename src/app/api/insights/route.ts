import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { OpenAI } from "openai";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";

export async function GET() {
  const cookie = (await cookies()).get("session")?.value;
  const session = await decrypt(cookie);

  try {
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = "6ff829f8-69db-4295-84a5-31b11d982169";
    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 20, // ambil 20 terakhir biar nggak overload
    });

    if (transactions.length === 0) {
      return NextResponse.json(
        { error: "No transactions found." },
        { status: 404 }
      );
    }

    const summary = transactions
      .map(
        (t) =>
          `${t.date.toISOString().split("T")[0]}: ${t.category} - Rp.${
            t.amount
          }`
      )
      .join("\n");

    const prompt = `
Saya punya data transaksi berikut:
${summary}

Tolong berikan insight singkat dalam bahasa Indonesia: 
- pola pengeluaran
- kategori dominan
- saran untuk mengelola keuangan lebih baik
`;

    const client = new OpenAI({
      baseURL: "https://router.huggingface.co/v1",
      apiKey: process.env.OPENAI_API_KEY, // jangan lupa isi di .env.local
    });

    const chatCompletion = await client.chat.completions.create({
      model: "meta-llama/Llama-3.1-8B-Instruct:cerebras",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    console.log("summary:", summary);
    console.log("Chat Completion:", chatCompletion);
    return NextResponse.json({
      reply: chatCompletion.choices[0].message,
    });
  } catch (err: unknown) {
    console.error("Insight Error:", err);
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
