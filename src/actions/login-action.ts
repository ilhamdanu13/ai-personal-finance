"use server";

import { z } from "zod";
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";

import { compare } from "bcryptjs";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }).trim(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .trim(),
});

export async function login(prevState: unknown, formData: FormData) {
  const result = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return { status: 401, errors: result.error.errors[0].message };
  }

  const { email, password } = result.data;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || email !== user.email || !password) {
    return { success: false, message: "Invalid username or password" };
  }

  const isMatch = await compare(password, user.password!);

  if (!isMatch) {
    return { success: false, message: "Invalid username or password" };
  }

  await createSession(user.id);
  redirect("/dashboard");

  //   if (!isValid) {
  //     return NextResponse.json(
  //       { message: "Invalid email or password" },
  //       { status: 401 }
  //     );
  //   }
}
