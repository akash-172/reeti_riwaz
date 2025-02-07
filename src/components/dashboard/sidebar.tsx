"use client";

import React from "react";
import { Home, Package, Users, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";

const Sidebar = () => {
  const pathname = usePathname();
  console.log(pathname);

  return (
    <div className="flex flex-col h-full gap-10">
      <h2 className="font-playfair text-2xl font-semibold">Hi, Maheshwari</h2>
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col gap-5 px-2">
          <Link
            href="/dashboard"
            className={`flex items-center gap-3 p-2 rounded-lg ${
              pathname === "/dashboard"
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <Home size={20} /> Home
          </Link>
          <Link
            href="/dashboard/products"
            className={`flex items-center gap-3 p-2 rounded-lg ${
              pathname === "/dashboard/products"
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <Package size={20} /> Products
          </Link>
          <Link
            href="/dashboard/users"
            className={`flex items-center gap-3 p-2 rounded-lg ${
              pathname === "/dashboard/users"
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <Users size={20} /> Users
          </Link>
          <Link
            href="/dashboard/orders"
            className={`flex items-center gap-3 p-2 rounded-lg ${
              pathname === "/dashboard/orders"
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <ShoppingCart size={20} /> Orders
          </Link>
        </div>

        <Button className="w-full mb-5">Logout</Button>
      </div>
    </div>
  );
};

export default Sidebar;
