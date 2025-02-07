import { CartContent } from "@/components/cart/CartContent";

export default function CartPage() {
  return (
    <main className="min-h-screen max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <CartContent />
    </main>
  );
}
