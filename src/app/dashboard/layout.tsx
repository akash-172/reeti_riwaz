import React from "react";
import DashboardNavbar from "@/components/dashboard/dashboard-navbar";
import Sidebar from "@/components/dashboard/sidebar";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  // console.log(session);
  if (!session) {
    redirect("/");
  }
  return (
    <div className="flex">
      <aside className="hidden md:block min-h-screen border-r-2 w-1/3 lg:w-1/5 py-5 px-2">
        <Sidebar />
      </aside>
      <div className="w-full">
        <DashboardNavbar />
        {children}
      </div>
    </div>
  );
}
