import { ShoppingCart, UserCircle2 } from "lucide-react";
import Link from "next/link";
import { auth, signIn, signOut } from "@/auth";
import { Button } from "../ui/button";
import CartCount from "../cart/cart-count";

const NavIcons = async () => {
  const session = await auth();
  const user = session?.user
    ? {
        name: session.user.name || undefined,
        email: session.user.email || undefined,
        image: session.user.image || undefined,
      }
    : undefined;

  return (
    <div className="flex items-center gap-5">
      {!user || (
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <Button type="submit">Logout</Button>
        </form>
      )}

      <div className="relative p-1">
        <Link href="/cart">
          <ShoppingCart />
        </Link>
        <CartCount />
      </div>

      {user ? (
        <Link href="/profile">
          <UserCircle2 />
        </Link>
      ) : (
        <form
          action={async () => {
            "use server";
            await signIn();
            // await signIn("google");
          }}
        >
          <Button type="submit">Sign in</Button>
        </form>
      )}
    </div>
  );
};

export default NavIcons;
