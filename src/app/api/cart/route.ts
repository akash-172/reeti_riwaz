import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import User from "@/model/User";

// 📌 GET: Fetch Logged-in User's Cart
export async function GET() {
  await dbConnect();
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const user = await User.findOne({ email: session.user.email }).populate(
    "cart"
  );

  return NextResponse.json(user?.cart || []);
}

// 📌 POST: Add Item to Cart
export async function POST(req: Request) {
  await dbConnect();
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { productId } = await req.json();
  const user = await User.findOne({ email: session.user.email });

  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });

  if (!user?.cart?.includes(productId)) {
    user?.cart?.push(productId);
    await user.save();
  }

  return NextResponse.json(user.cart);
}

// 📌 DELETE: Remove Item from Cart
export async function DELETE(req: Request) {
  await dbConnect();
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { productId } = await req.json();
  const user = await User.findOne({ email: session.user.email });

  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });

  user.cart = user?.cart?.filter((id) => id.toString() !== productId);
  await user.save();

  return NextResponse.json(user.cart);
}

// 📌 DELETE: Clear Entire Cart
export async function DELETE_ALL() {
  await dbConnect();
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const user = await User.findOne({ email: session.user.email });
  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });

  user.cart = [];
  await user.save();

  return NextResponse.json({ message: "Cart cleared" });
}
