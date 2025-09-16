"use client";
import Image from "next/image";
import React from "react";
import Logo from "../assets/Logo.png";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/logout-action";

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen border-r-2 border-gray-200 p-4 flex flex-col">
      <div className="flex items-center gap-4 mb-8 md:mb-12">
        <Image src={Logo} alt="Logo" className="size-12" />
        <span className="text-lg md:text-2xl font-bold hidden md:block">
          FintechAI
        </span>
      </div>

      <div className="flex-1 space-y-2">
        <Link
          href={"/dashboard"}
          className={`${
            pathname.includes("dashboard") ? "bg-green-300" : ""
          } flex items-center gap-4 hover:bg-green-300 p-4 rounded-lg transition duration-150 ease-in-out font-medium`}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link
          href={"/transactions"}
          className={`${
            pathname.includes("transactions") ? "bg-green-300" : ""
          } flex items-center gap-4 hover:bg-green-300 p-4 rounded-lg transition duration-150 ease-in-out font-medium`}
        >
          <ArrowLeftRight size={20} />
          <span>Transaction</span>
        </Link>
      </div>

      <div>
        <div>
          <Link
            href={"#"}
            className={`${
              pathname.includes("settings") ? "bg-green-300" : ""
            } flex items-center gap-4 hover:bg-green-300 p-4 rounded-lg transition duration-150 ease-in-out font-medium`}
          >
            <Settings size={20} />
            <span>Settings</span>
          </Link>

          <button
            type="submit"
            onClick={() => logout()}
            className="flex items-center gap-4 hover:bg-green-300 p-4 rounded-lg transition duration-150 ease-in-out font-medium cursor-pointer "
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
