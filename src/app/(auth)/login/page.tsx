"use client";

import Link from "next/link";

import { LoginForm } from "@/components/LoginForm";

export default function Login() {
  return (
    <div className="container mx-auto flex flex-col gap-8 py-16 items-center justify-center p-2">
      <div className="text-center space-y-2">
        <h1 className="text-2xl md:text-3xl font-medium">Welcome Back</h1>
        <h3 className="text-gray-400 font-medium">
          Enter your credentials to access your account
        </h3>
      </div>

      <LoginForm />

      <div className="text-center space-x-2">
        <span className="text-gray-500">Don&apos;t have an account?</span>
        <Link href={"/register"} className="text-green-500 font-medium">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
