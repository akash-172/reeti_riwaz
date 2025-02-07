"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./ui/dialog";
import { Filter } from "lucide-react";

const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest First", value: "newest" },
];

const COLORS = ["Red", "Blue", "Green", "Black", "White"];
const OCCASIONS = ["Casual", "Party", "Wedding", "Formal"];

export default function SortAndFilter() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const [sort, setSort] = useState(searchParams.get("sort") || "");
  const [pf, setPf] = useState(searchParams.get("pf") || "");
  const [pt, setPt] = useState(searchParams.get("pt") || "");
  const [color, setColor] = useState(searchParams.get("color") || "");
  const [occasion, setOccasion] = useState(searchParams.get("occasion") || "");

  const updateFilters = () => {
    const params = new URLSearchParams();
    if (sort) params.set("sort", sort);
    if (pf) params.set("pf", pf);
    if (pt) params.set("pt", pt);
    if (color) params.set("color", color);
    if (occasion) params.set("occasion", occasion);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-4 m-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">
            Sort & Filter <Filter />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <div className="flex flex-col gap-3">
            <div>
              <label className="block text-sm font-medium">Sort By</label>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="price-from" className="block text-sm font-medium">
                Price From
              </label>
              <Input
                id="price-from"
                type="number"
                placeholder="Price From"
                value={pf}
                onChange={(e) => setPf(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="price-to" className="block text-sm font-medium">
                Price To
              </label>
              <Input
                id="price-to"
                type="number"
                placeholder="Price To"
                value={pt}
                onChange={(e) => setPt(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Color</label>
              <Select value={color} onValueChange={setColor}>
                <SelectTrigger>
                  <SelectValue placeholder="Color" />
                </SelectTrigger>
                <SelectContent>
                  {COLORS.map((c) => (
                    <SelectItem key={c} value={c.toLowerCase()}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium">Occasion</label>
              <Select value={occasion} onValueChange={setOccasion}>
                <SelectTrigger>
                  <SelectValue placeholder="Occasion" />
                </SelectTrigger>
                <SelectContent>
                  {OCCASIONS.map((o) => (
                    <SelectItem key={o} value={o.toLowerCase()}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <DialogClose asChild>
              <Button onClick={updateFilters}>Apply Filters</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
