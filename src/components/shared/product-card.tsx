import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils/formatting";
import { IProduct } from "@/model/Product";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Partial<IProduct>;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product._id}`}>
      <Card className="overflow-hidden group h-full">
        <div className="relative aspect-square">
          <Image
            src={product.images?.[0] || "/images/placeholder.png"}
            alt={product.name || "Product"}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            placeholder="blur"
            blurDataURL="/images/placeholder.png"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium">{product.name}</h3>
          <p className="text-muted-foreground mt-1">
            {formatPrice(product.rentalPrice as number)}
          </p>
        </div>
      </Card>
    </Link>
  );
}
