"use client";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils/formatting";
import { ShoppingBag, Truck, Shield } from "lucide-react";

interface CartSummaryProps {
  subtotal: number;
}

export function CartSummary({ subtotal }: CartSummaryProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <ShoppingBag className="h-5 w-5" />
        Order Summary
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Security Deposit</span>
          <span className="font-medium">{formatPrice(2000)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Delivery</span>
          <span className="text-green-600 font-medium">Free</span>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatPrice(subtotal + 2000)}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          (Including security deposit)
        </p>
      </div>

      <Button className="w-full" size="lg">
        Proceed to Checkout
      </Button>

      <div className="space-y-3 pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Truck className="h-4 w-4" />
          <span>Free delivery within 24 hours</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4" />
          <span>Secure payment & damage protection</span>
        </div>
      </div>
    </div>
  );
}
