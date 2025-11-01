"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Products", path: "/products" },
    { name: "Login", path: "/login" },
    { name: "Users", path: "/users(isr)" },
    { name: "Todo", path: "/todo" },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center items-center h-16 w-full">
          <ul className="flex justify-between w-full max-w-4xl">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={`text-white hover:text-yellow-300 transition duration-300 font-medium px-3 py-2 rounded-md ${
                    pathname === link.path
                      ? "bg-white/20 text-yellow-300 font-bold shadow-md"
                      : "hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
