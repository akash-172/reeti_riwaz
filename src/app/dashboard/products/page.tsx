"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import AddProductForm from "@/components/dashboard/add-product-form";

const DashboardProducts = () => {
  return (
    <div className="flex flex-col gap-2 p-2">
      <div className="flex justify-between px-2">
        <h1 className="text-2xl font-semibold">Products</h1>

        <Dialog>
          <DialogTrigger className="rounded-lg bg-black text-white hover:bg-slate-800 p-2">
            Add Product
          </DialogTrigger>
          <DialogContent>
            <AddProductForm />
          </DialogContent>
        </Dialog>
      </div>
      <div className="border-2 rounded-xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">BL0012</TableCell>
              <TableCell>Kius culpa delectus dolorem dolorem dolorem</TableCell>
              <TableCell>Indo-Western</TableCell>
              <TableCell className="text-right">$250.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DashboardProducts;
