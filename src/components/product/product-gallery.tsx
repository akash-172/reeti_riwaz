"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
}

const ProductGallery = ({ images }: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg">
        <Image
          src={selectedImage}
          alt="product main image"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`relative w-16 h-16 aspect-square overflow-hidden rounded-lg ${
              selectedImage === image ? "ring-2 ring-primary" : ""
            }`}
          >
            <Image
              src={image}
              alt={`Product view ${index + 1}`}
              fill
              className="object-cover hover:opacity-80 transition-opacity"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
