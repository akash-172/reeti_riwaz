import { Suspense } from "react";

import { IProduct } from "@/model/Product";
import ProductGallery from "./product-gallery";
import { ProductInfo } from "./product-info";

interface ProductDetailProps {
  product: IProduct;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Suspense fallback={<div>Loading gallery...</div>}>
        <ProductGallery images={product.images ?? []} />
      </Suspense>
      <Suspense fallback={<div>Loading product info...</div>}>
        <ProductInfo product={product} />
      </Suspense>
    </div>
  );
};

export default ProductDetail;
