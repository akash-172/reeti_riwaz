import { Footer } from "@/components/home/Footer";
import Navbar from "@/components/navigation/Navbar";
import ProductDetail from "@/components/product/ProductDetail";
import { IProduct } from "@/model/Product";

export const metadata = {
  title: "Product Details",
  description: "Detailed view of the product",
};

export default async function ProductPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product/${id}`
  );
  if (!res.ok) {
    return (
      <>
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-red-500">
            Failed to load product details. Please try again later.
          </p>
        </main>
        <Footer />
      </>
    );
  }
  const result: IProduct = await res.json();

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <ProductDetail product={result} />
      </main>
      <Footer />
    </>
  );
}
