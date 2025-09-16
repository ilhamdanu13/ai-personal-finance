"use client";

import Link from "next/link";
import React, { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login } from "@/actions/login-action";

export function LoginForm() {
  const { pending } = useFormStatus();
  const [state, loginAction, isPending] = useActionState(login, {
    success: false,
    message: "",
  });

  console.log(state);
  return (
    <form
      action={loginAction}
      className="w-full max-w-md flex flex-col gap-6 border-2 p-8 rounded-lg border-gray-200"
    >
      <div className="flex flex-col gap-2">
        <label className="font-medium">Email</label>
        <input
          id="email"
          type="text"
          name="email"
          className="outline-none border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-[#3ECF8E] focus:bg-green-50 transition duration-150 ease-in-out"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="font-medium">Password</label>
        <input
          name="password"
          type="password"
          className="outline-none border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-[#3ECF8E] focus:bg-green-50 transition duration-150 ease-in-out"
        />
      </div>

      <div className="text-end">
        <Link href={"#"} className="text-green-500 font-medium">
          Forgot your password?
        </Link>
      </div>
      {state?.message && <p className="text-red-500">{state?.message}</p>}
      {state?.errors && <p className="text-red-500">{state?.errors}</p>}
      <button
        type="submit"
        disabled={pending}
        className="bg-green-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-[#0B5738] transition border-2 border-[#3ECF8E] w-full"
      >
        {isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
