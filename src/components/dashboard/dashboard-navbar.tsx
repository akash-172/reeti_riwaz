import React from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import Sidebar from "./sidebar";

const DashboardNavbar = () => {
  return (
    <nav className="w-full flex justify-between p-3 border-b-2 md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Menu />
        </SheetTrigger>
        <SheetContent side={"left"}>
          <Sidebar />
        </SheetContent>
      </Sheet>

      <h1 className="text-xl font-semibold">REETI RIWAZ</h1>
    </nav>
  );
};

export default DashboardNavbar;
