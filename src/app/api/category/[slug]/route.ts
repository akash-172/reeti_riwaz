import dbConnect from "@/lib/dbConnect";
import Product from "@/model/Product";
import { NextResponse } from "next/server";
import { ALLOWED_CATEGORIES } from "@/constants/Categories";
import { capitalizeFirstLetter } from "@/lib/utils/formatting";

interface QueryParams {
  page?: string;
  sort?: string;
  pf?: string; // price from
  pt?: string; // price to
  color?: string;
  occasion?: string;
}

interface Filters {
  category: string;
  rentalPrice?: { $gte?: number; $lte?: number };
  color?: string;
  occasion?: string;
}

interface ProductType {
  _id: string;
  name: string;
  rentalPrice: number;
  color?: string;
  occasion?: string;
}

interface ResponseData {
  products: ProductType[];
  totalProducts: number;
}

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
): Promise<Response> {
  try {
    const slug = params.slug;
    if (!slug || !ALLOWED_CATEGORIES.includes(slug)) {
      return NextResponse.json(
        { error: "Category is required." },
        { status: 400 }
      );
    }

    // Connect to the database
    await dbConnect();

    // Extract slug and query parameters
    const category = capitalizeFirstLetter(slug);
    const url = new URL(req.url);
    const query: QueryParams = {
      page: url.searchParams.get("page") || "1",
      sort: url.searchParams.get("sort") || "",
      pf: url.searchParams.get("pf") || undefined,
      pt: url.searchParams.get("pt") || undefined,
      color: url.searchParams.get("color") || undefined,
      occasion: url.searchParams.get("occasion") || undefined,
    };

    // Define filters
    const filters: Filters = { category };
    if (query.pf) filters.rentalPrice = { $gte: Number(query.pf) };
    if (query.pt)
      filters.rentalPrice = { ...filters.rentalPrice, $lte: Number(query.pt) };
    if (query.color) filters.color = query.color;
    if (query.occasion) filters.occasion = query.occasion;

    // Define sorting logic
    let sortOrder: { rentalPrice: 1 | -1 } | undefined = undefined; // Default to no sorting

    if (query.sort === "price_asc") {
      sortOrder = { rentalPrice: 1 }; // Ascending price
    } else if (query.sort === "price_desc") {
      sortOrder = { rentalPrice: -1 }; // Descending price
    }

    // Pagination logic
    const limit = 12; // Items per page
    const page = Number(query.page);
    const skip = (page - 1) * limit;
    if (page <= 0 || skip < 0) {
      throw new Error("page number cannot be less than 1");
    }

    // Fetch products from the database
    const [products, totalProducts]: [ProductType[], number] =
      await Promise.all([
        Product.find(filters)
          .select("_id name thumbnail rentalPrice")
          .sort(sortOrder)
          .skip(skip)
          .limit(limit),
        Product.countDocuments(filters),
      ]);

    // Respond with data
    // console.log(products);
    const response: ResponseData = {
      products,
      totalProducts,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
