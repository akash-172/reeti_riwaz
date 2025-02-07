"use client";

import { useCart } from "@/components/provider/CartProvider";
import { CartItem } from "@/components/cart/cart-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface CartItem {
  code: string;
  name: string;
  image: string;
  price: number;
  deliveryDate: string;
  rentingDays: number;
}

export function CartContent() {
  const { cart } = useCart();
  console.log("_________________");
  console.log(cart);
  console.log("_________________");

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8">
          Looks like you have not added any items to your cart yet
        </p>
        <Button asChild>
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        {/* {cart.map((item: CartItem, index) => (
          <CartItem key={index} item={item} />
        ))} */}
      </div>

      <div className="lg:col-span-1">
        <CartSummary subtotal={cart.length} />
      </div>
    </div>
  );
}
