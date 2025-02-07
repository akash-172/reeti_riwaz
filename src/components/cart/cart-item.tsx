"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/provider/CartProvider";
import { formatPrice } from "@/lib/utils/formatting";
// import { addDays, format } from 'date-fns';

interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  deliveryDate: string;
  rentingDays: number;
}
interface CartItemProps {
  item: CartItem;
}

export function CartItem(props: CartItemProps) {
  const { removeFromCart } = useCart();
  // const today = new Date();
  // const deliveryDate = addDays(today, 1); // Delivery next day

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex gap-6">
      <div className="relative w-32 h-40">
        <Image
          src={props.item.image}
          alt={props.item.name}
          fill
          className="object-cover rounded-md"
        />
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex justify-between">
          <div>
            <h3 className="font-medium text-lg">{props.item.name}</h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => removeFromCart(props.item.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        {/* <div className="flex items-center gap-6">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Rental Duration</p>
            <select
              value={item.rentingDays}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_DURATION',
                  payload: {
                    productId: item.id,
                    duration: parseInt(e.target.value),
                  },
                })
              }
              className="p-2 border rounded-md text-sm"
            >
              {Array(item.rentingDays).map((duration) => (
                <option key={duration} value={duration}>
                  {duration} days
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Delivery Date</p>
            <div className="flex items-center gap-2 text-sm border rounded-md p-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{format(deliveryDate, 'dd MMM yyyy')}</span>
            </div>
          </div>
        </div> */}

        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-muted-foreground">Price per day</p>
            <p className="font-medium">{formatPrice(props.item.price)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">
              Total for {props.item.rentingDays} days
            </p>
            <p className="font-semibold text-lg">
              {formatPrice(props.item.price * props.item.rentingDays)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
