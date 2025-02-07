"use client";

import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils/formatting";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Package, Calendar, ArrowRight } from "lucide-react";

const orders = [
  {
    id: "ORD001",
    date: new Date("2024-03-15"),
    status: "Delivered",
    items: [
      {
        id: "1",
        name: "Designer Wedding Sherwani",
        image: "https://picsum.photos/200/300.webp",
        price: 4999,
        rentalDuration: 4,
      },
    ],
    total: 19996,
    deliveryDate: new Date("2024-03-16"),
    returnDate: new Date("2024-03-20"),
  },
  {
    id: "ORD002",
    date: new Date("2024-03-10"),
    status: "Returned",
    items: [
      {
        id: "2",
        name: "Royal Blue Indo-Western",
        image: "https://picsum.photos/200/300.webp",
        price: 3499,
        rentalDuration: 7,
      },
    ],
    total: 24493,
    deliveryDate: new Date("2024-03-11"),
    returnDate: new Date("2024-03-18"),
  },
];

const statusColors: Record<string, string> = {
  Delivered: "bg-green-500/10 text-green-600",
  Returned: "bg-blue-500/10 text-blue-600",
  Pending: "bg-yellow-500/10 text-yellow-600",
};

export function OrderHistory() {
  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <Card key={order.id} className="overflow-hidden">
          <div className="border-b bg-primary/5 px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Package className="h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold">Order #{order.id}</h3>
                  <p className="text-sm text-muted-foreground">
                    Placed on {format(order.date, "dd MMM yyyy")}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className={statusColors[order.status]}>
                {order.status}
              </Badge>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-6">
                <div className="relative aspect-square w-32 rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Link
                    href={`/product/${item.id}`}
                    className="font-medium hover:underline inline-block"
                  >
                    {item.name}
                  </Link>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{item.rentalDuration} days rental</span>
                  </div>
                  <p className="font-medium">{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t">
              <div className="space-y-1">
                <p className="text-sm font-medium">Total Amount</p>
                <p className="text-2xl font-semibold">
                  {formatPrice(order.total)}
                </p>
              </div>
              <Link
                href={`/order/${order.id}`}
                className="group flex items-center gap-2 text-primary hover:underline"
              >
                View Details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
