import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  return (
    <nav className="border-gray-200 border-b py-4 px-2 md:px-8">
      <div className="w-full flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Image src={Logo} alt="Logo" className="size-12" />
          <span className="text-lg md:text-2xl font-bold hidden md:block">
            FintechAI
          </span>
        </div>
        <div>
          <Link
            href="/"
            className="bg-green-500 text-white text-sm md:text-base px-4 py-2 rounded-lg font-medium hover:bg-[#0B5738] transition border-2 border-[#3ECF8E]"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
