import Link from "next/link";
import { SearchBar } from "./search-bar";
import NavIcons from "./nav-icons";

export default async function Navbar() {
  return (
    <div className="border-b sticky top-0 bg-background z-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between px-4 h-16 gap-8">
          <Link href="/" className="font-bold text-2xl whitespace-nowrap">
            REETI RIWAZ
          </Link>

          <div className="hidden w-full justify-center md:flex">
            <SearchBar />
          </div>
          <NavIcons />
        </div>

        <div className="md:hidden">
          <div className="px-4 pb-4">
            <SearchBar />
          </div>
        </div>
      </div>
    </div>
  );
}
