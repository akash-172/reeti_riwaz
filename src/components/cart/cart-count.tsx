"use client";

import { useCart } from "../provider/CartProvider";

const CartCount = () => {
  const { cart } = useCart();
  return (
    <span className="absolute top-0 right-0 bg-gray-800 text-white text-xs rounded-full px-1 font-semibold">
      {cart.length}
    </span>
  );
};

export default CartCount;
