import dbConnect from "@/lib/dbConnect";
import Product from "@/model/Product";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q");

  try {
    await dbConnect();

    const products = await Product.find({
      name: { $regex: query, $options: "i" }, // Case-insensitive search
    });
    // console.log(products);

    return new Response(JSON.stringify(products), { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch products" }), {
      status: 500,
    });
  }
}
