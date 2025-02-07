"use client";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star, Truck, Clock } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IProduct } from "@/model/Product";
import { useCart } from "../provider/CartProvider";
import { formatPrice } from "@/lib/utils/formatting";

interface ProductInfoProps {
  product: IProduct;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [rentalDays, setRentalDays] = useState("1");
  const [rentalStartDate, setRentalStartDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const { addToCart, cart } = useCart();

  const handleAddToCart = () => {
    addToCart(product.code);
  };

  const consoleCart = () => {
    console.log(cart);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <div className="flex items-center mt-2 space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5"
                fill={i < 4 ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="text-muted-foreground">({3} reviews)</span>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold">
              {formatPrice(product.rentalPrice)}
            </span>
            <span className="text-muted-foreground">per day</span>
          </div>

          <Separator />

          <div className="space-y-2">
            <h3 className="font-semibold">Available Sizes</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 border rounded-md hover:bg-secondary transition-colors">
                {product.size}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Rental Start Date</h3>
              <Input
                type="date"
                value={rentalStartDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setRentalStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Rental Days</h3>
              <Select value={rentalDays} onValueChange={setRentalDays}>
                <SelectTrigger>
                  <SelectValue placeholder="Select days" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3].map((days) => (
                    <SelectItem key={days} value={days.toString()}>
                      {days} {days === 1 ? "day" : "days"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Truck className="w-5 h-5" />
              <span>Free delivery and pickup</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-5 h-5" />
              <span>
                Rent for 1 Day: Includes 2-day delivery and return window
              </span>
            </div>
          </div>

          <button
            className="w-full bg-primary text-primary-foreground py-3 rounded-md hover:opacity-90 transition-opacity"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>
          <button
            className="w-full bg-primary text-primary-foreground py-3 rounded-md hover:opacity-90 transition-opacity"
            onClick={consoleCart}
          >
            console Cart
          </button>
        </div>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Product Description</h2>
        <p className="text-muted-foreground">{product.description}</p>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold">Features</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              {[
                "Premium quality fabric",
                "Elegant embroidery design",
                "Lightweight and comfortable",
                "Adjustable fittings",
                "Available in multiple sizes",
                "Perfect for weddings and special events",
              ].map((feature, index) => (
                <p key={index}>
                  <span className="font-bold">-</span> {feature}
                </p>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Rental Includes</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              {[
                "Garment bag for protection",
                "Dry cleaning before delivery",
                "Free delivery and pickup",
                "24/7 customer support",
                "Size alteration assistance (if needed)",
              ].map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
