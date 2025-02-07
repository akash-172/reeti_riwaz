import { notFound } from "next/navigation";
import { z } from "zod";
import { Footer } from "@/components/home/Footer";
import Navbar from "@/components/navigation/Navbar";
import { ProductCard } from "@/components/shared/product-card";
import SortAndFilter from "@/components/SortAndFilter";
import { ALLOWED_CATEGORIES } from "@/constants/Categories";
import Pagination from "@/components/Pagination";

const PAGELIMIT = 12;

type URLProps = {
  params: { category: string };
  searchParams: Record<string, string | number | undefined>;
};

type Product = {
  _id: string;
  name: string;
  rentalPrice: number;
  imageUrl: string;
};

interface Result {
  products: Product[];
  totalProducts: number;
}

const searchParamsSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  sort: z.string().optional(),
  pf: z.coerce.number().nonnegative().optional(),
  pt: z.coerce.number().nonnegative().optional(),
  color: z.string().optional(),
  occasion: z.string().optional(),
});

export default async function CategoryPage(props: URLProps) {
  const { params, searchParams } = props;
  const { category } = params;

  // Validate category against allowed categories
  if (!ALLOWED_CATEGORIES.includes(category)) {
    notFound();
  }

  // Parse and validate searchParams
  const validatedParams = searchParamsSchema.safeParse(searchParams);

  if (!validatedParams.success) {
    console.error("Invalid search parameters:", validatedParams.error.format());
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Invalid search parameters.</p>
      </div>
    );
  }

  const { page, sort, pf, pt, color, occasion } = validatedParams.data;

  // Construct the query string
  const query = new URLSearchParams({
    page: page.toString(),
    ...(sort && { sort }),
    ...(pf !== undefined && { pf: pf.toString() }),
    ...(pt !== undefined && { pt: pt.toString() }),
    ...(color && { color }),
    ...(occasion && { occasion }),
  }).toString();

  let products: Product[] = [];
  let totalProducts = 0;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/category/${category}?${query}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Error fetching products");
    }

    const result: Result = await res.json();
    products = result.products;
    totalProducts = result.totalProducts;
  } catch (error) {
    console.error("Internal server error:", error);
  }

  // ✅ Pagination Logic
  const totalPages = Math.ceil(totalProducts / PAGELIMIT);
  const currentPage = page; // Already validated

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold capitalize">{category}</h1>
          <p className="text-muted-foreground mt-2">
            Discover our collection of {category.toLowerCase()} for rent
          </p>
        </div>
        <div className="flex justify-end">
          <SortAndFilter />
        </div>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No results found for &quot;{category}&quot;
            </p>
          </div>
        )}

        {/* ✅ Use Pagination Component */}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          searchParams={searchParams}
        />
      </main>
      <Footer />
    </>
  );
}
