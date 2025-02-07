"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useSession } from "next-auth/react";

interface CartItem {
  code: string;
}

type CartContextProps = {
  cart: CartItem[];
  addToCart: (productCode: string) => void;
  removeFromCart: (productCode: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextProps | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { data: session } = useSession();
  console.log(session);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    if (session) {
      fetch(`/api/cart`)
        .then((res) => res.json())
        .then(setCart);
    }
  }, [session]);

  const addToCart = async (productCode: string) => {
    if (!session) return alert("Please log in first");

    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productCode }),
    });

    const data = await res.json();
    setCart(data);
  };

  const removeFromCart = async (productCode: string) => {
    if (!session) return alert("Please log in first");

    const res = await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productCode }),
    });

    const data = await res.json();
    setCart(data);
  };

  const clearCart = async () => {
    if (!session) return alert("Please log in first");

    await fetch("/api/cart", { method: "DELETE_ALL" });
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
