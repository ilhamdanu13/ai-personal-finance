"use client";

import Link from "next/link";
import React, { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");

  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    if (res.ok) {
      router.push("/login");
    } else {
      const data = await res.json();
      setError(data.message || "Something went wrong");
    }
  };
  return (
    <div className="container mx-auto flex flex-col gap-8 py-16 items-center justify-center p-2">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md flex flex-col gap-6 border-2 p-8 rounded-lg border-gray-200"
      >
        <div className="flex flex-col gap-2">
          <label className="font-medium">Name</label>
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            name="name"
            className="outline-none border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-[#3ECF8E] focus:bg-green-50 transition duration-150 ease-in-out"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium">Email</label>
          <input
            type="text"
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            className="outline-none border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-[#3ECF8E] focus:bg-green-50 transition duration-150 ease-in-out"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Password</label>
          <input
            name="password"
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="outline-none border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-[#3ECF8E] focus:bg-green-50 transition duration-150 ease-in-out"
          />
        </div>

        <div className="text-end">
          <Link href={"#"} className="text-green-500 font-medium">
            Forgot your password?
          </Link>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="bg-green-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-[#0B5738] transition border-2 border-[#3ECF8E] w-full"
        >
          Register
        </button>
      </form>
    </div>
  );
}
